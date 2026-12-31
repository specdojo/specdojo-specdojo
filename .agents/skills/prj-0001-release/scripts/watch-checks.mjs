#!/usr/bin/env node
// GitHub の検査の終わりを待ち、macOS のジョブだけが失敗・取り消しのときは、最大 3 回まで流し直す。
//
// 使い方: node watch-checks.mjs --branch <ブランチ> [--sha <commit>] [--repo specdojo/specdojo-cli]
// 終了コード: 0 = すべて成功、1 = 失敗が残った（理由を表示する）、2 = 使い方の誤りか gh の失敗。
import { spawnSync } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
import { parseArgs } from "node:util";

const MAX_RETRIES = 3;
const POLL_MS = Number(process.env.WATCH_CHECKS_POLL_MS ?? 60_000);
const MACOS = /macos/iu;
const PASSED = new Set(["success", "skipped", "neutral"]);

function gh(args) {
  // 一時的な通信の失敗で待ち合わせを止めないよう、3 回まで試す。
  for (let attempt = 1; ; attempt += 1) {
    const result = spawnSync("gh", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
    if (result.status === 0) return result.stdout;
    if (attempt === 3) {
      console.error(`gh ${args.join(" ")}: ${result.stderr || result.error?.message}`);
      process.exit(2);
    }
  }
}
const api = (path) => JSON.parse(gh(["api", path]));

const { values } = parseArgs({
  options: {
    branch: { type: "string" },
    sha: { type: "string" },
    repo: { type: "string", default: "specdojo/specdojo-cli" },
  },
});
if (!values.branch) {
  console.error("--branch を指定してください");
  process.exit(2);
}
const { repo } = values;
const sha = values.sha ?? api(`repos/${repo}/commits/${encodeURIComponent(values.branch)}`).sha;
const listRuns = () =>
  api(
    `repos/${repo}/actions/runs?branch=${encodeURIComponent(values.branch)}&head_sha=${sha}&event=push&per_page=100`,
  ).workflow_runs;

/** 失敗したジョブの理由。環境を割り当てられなかったときも、annotation に理由が入る。 */
function reasonOf(job) {
  const steps = (job.steps ?? []).filter((step) => step.conclusion === "failure");
  const notes = api(`repos/${repo}/check-runs/${job.id}/annotations`).map((note) => note.message);
  return [...steps.map((step) => `段: ${step.name}`), ...notes].join(" / ") || "理由の記録なし";
}

let failed = false;
const settled = new Set();
const retries = new Map();
console.log(`${repo} ${values.branch} ${sha.slice(0, 8)} の検査を待ちます`);
for (let empty = 0; ;) {
  const runs = listRuns();
  if (runs.length === 0 && (empty += 1) > 10) {
    console.error("この commit の検査が見つかりません");
    process.exit(2);
  }
  for (const run of runs) {
    if (settled.has(run.id) || run.status !== "completed") continue;
    if (PASSED.has(run.conclusion)) {
      console.log(`成功: ${run.name}（${run.run_attempt} 回目）`);
      settled.add(run.id);
      continue;
    }
    // 流し直しを頼んだ直後は、前の回の結果がまだ見えることがある。
    if ((retries.get(run.id) ?? 0) >= run.run_attempt) continue;
    const jobs = api(
      `repos/${repo}/actions/runs/${run.id}/jobs?filter=latest&per_page=100`,
    ).jobs.filter((job) => !PASSED.has(job.conclusion));
    for (const job of jobs) {
      console.log(
        `${job.conclusion}: ${run.name} / ${job.name}（${run.run_attempt} 回目）: ${reasonOf(job)}`,
      );
    }
    const onlyMacos = jobs.length > 0 && jobs.every((job) => MACOS.test(job.name));
    // run_attempt は 1 から数える。手で流し直した回も、この 3 回に含める。
    if (onlyMacos && run.run_attempt <= MAX_RETRIES) {
      console.log(`流し直し ${run.run_attempt}/${MAX_RETRIES}: ${run.name} の macOS のジョブ`);
      gh(["run", "rerun", String(run.id), "--failed", "--repo", repo]);
      retries.set(run.id, run.run_attempt);
      continue;
    }
    console.log(
      onlyMacos
        ? `失敗: ${run.name}（macOS を ${MAX_RETRIES} 回流し直しても通らない）`
        : `失敗: ${run.name}（macOS のほかの失敗があるため、流し直さない）`,
    );
    failed = true;
    settled.add(run.id);
  }
  if (runs.length > 0 && runs.every((run) => settled.has(run.id))) break;
  await sleep(POLL_MS);
}
process.exit(failed ? 1 : 0);
