---
specdojo:
  id: prj-0001:xer-pjr-3azs-20261218t133930z-a6d17366
  type: exec-result
  task_id: PJR-3AZS
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3AZS/20261218T133930Z-a6d17366/plan.md
  started_at: "2026-12-18T13:41:10.305Z"
  completed_at: "2026-12-18T13:47:47.630Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- grade run now reruns a document once when the agent output cannot be parsed (bare `$analysis` issue). Rubric mistakes, agent failures, time-outs, rate limits and aborts are not rerun. Each retry and the first line of the first parse error go to the log, to `retries` in `run.json` and to `executor-output.attempt-1.txt`. If the rerun is unreadable too, it counts as one failure. Works with --worktree, --in-place and --parallel. Added tests, updated the command reference and filled in the ticket.

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/grade/apply.ts`: 変更
- `cli:src/grade/run.ts`: 変更
- `cli:tests/src/grade/run-parallel.test.ts`: 変更
- `cli:tests/src/grade/run.test.ts`: 変更

## 3. 申し送り

- Retry limit is fixed at 1 and is not configurable (constant `GRADE_PARSE_RETRY_LIMIT` in cli:src/grade/run.ts); rationale recorded in the ticket.
- CHANGELOG draft (CHANGELOG.md not edited): `grade run` で agent の出力が読み取れなかった（`$analysis` の marker の誤りなど）とき、その文書だけを 1 回やり直すようにした。やり直したことと最初の崩れの 1 行はログと `run.json` の `retries` に残る。観点の誤りや agent の失敗・rate limit はやり直さない。
- Human check left open in the ticket work table (row 5): confirm with a real agent that an unreadable output triggers one rerun; this needs a real agent CLI and usage quota.
- 適用外の検証: `npm run validate:history-links`（The project repository package.json has no validate:history-links script）
- 人の確認が必要: `real agent grade run with an unreadable first output`（Run grade run with a real agent and confirm the retry log line and `retries` in run.json; needs an agent CLI and usage quota）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-3AZS` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                   | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-3AZS` | `cli`      | `feature/prj-0001/grade-parse-retry` | `exec/prj-0001-PJR-3AZS` | merged    | not applicable | `38998947d60c905b7a187b1775a289e7df5deaeb` | 2026-12-18T13:56:13.508Z |
| `prj-0001:PJR-3AZS` | `vscode`   | `develop`                            | `exec/prj-0001-PJR-3AZS` | unchanged | not applicable | not applicable (no changes)                | 2026-12-18T13:56:13.508Z |

<!-- markdownlint-enable MD013 -->
