---
specdojo:
  id: prj-0001:xer-pjr-6hdc-20261218t230108z-f71e9137
  type: exec-result
  task_id: PJR-6HDC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-6HDC/20261218T230108Z-f71e9137/plan.md
  started_at: "2026-12-18T23:01:24.283Z"
  completed_at: "2026-12-18T23:47:33.029Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Integration commits now stop as waiting when commit-target files are missing from the commit (including an empty commit), with every missing path in `block_reason;` runs whose commit-targets are empty still succeed. Added --stage to the orchestrator-sync generator, a plan note about generated copies, and docs and tests. No tests were run in the sandbox (vitest, tsc and the git check script were denied); parent validations are the first real run. The lefthook.yml change and the real exec run check are left to the orchestrator.

## 2. 変更ファイル

- `cli:docs/ja/specdojo/exec-templates/xep-common-conventions-template.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:src/exec/repo-integration.ts`: 変更
- `cli:src/exec/run/register-finalize.ts`: 変更
- `cli:src/exec/worktree-ops-commit.ts`: 変更
- `cli:src/exec/worktree-ops.ts`: 変更
- `cli:tests/tools/validate-orchestrator-sync.test.ts`: 変更
- `cli:tools/generate-orchestrator-wrappers.mjs`: 変更
- `cli:tests/src/exec/commit-targets-missing.test.ts`: 追加

## 3. 申し送り

- Protected-config proposal (cli lefthook.yml, needs indie approval; orchestrator applies): change pre-commit `orchestrator-sync` run to `npm run orchestrator:sync -- --stage` (keep glob and `stage_fixed: true`). After applying, edit only the canonical .agents/skills file, commit, and confirm the regenerated templates/agent-skills copy lands in the same commit.
- Risk after applying the lefthook change: pre-commit runs with `parallel: true`, so the generator's `git add` may race the format/markdown `stage_fixed` adds on index.lock. Watch the first commits after the change.
- Unverified premise: the empty-commit unit tests assume git still creates an empty commit when a pre-commit hook reverts every pathspec change. This rests on the PJR-FDW3 empty commits (cli 80a9c00/08c9fba) and a reading of git's `prepare_to_commit` order. It was not executed in the sandbox. If git refuses the commit instead, those tests fail with a commit-failed error.
- Orchestrator check: after integration, run one real `specdojo exec run --register` with product changes and confirm it still reaches review (no false CommitTargetsMissingError). The stop side is covered by the new unit tests, which run in the parent validation.
- Recovery note: when this check stops a run, the exec branch keeps the commit that lacks the change. An integration-only resume would merge it, because the worktree no longer differs. Resume from the executor with `--resume-note` telling it to fix the canonical source, or use `--force-restart`.
- The schedule-path integration error (RepoIntegrationError wrap in schedule-integrate.ts) was not changed. Its block reason length limit was not checked.
- Decision recorded: executor notification uses a plan note (edit common conventions essentials) rather than a pre-run check, because generated copies depend on each repository's hooks and cannot be identified by a general pre-run rule.
- CHANGELOG draft is in the ticket's response section (5.3). CHANGELOG.md was not modified.
- Scratch file tmp/pjr-6hdc-hook-check.sh remains in the project worktree (deletion needed approval). It is under tmp/ and excluded from commits.
- 適用外の検証: `npm run validate:history-links`（The project repository package.json has no validate:history-links script (npm reports Missing script)）
- 人の確認が必要: `specdojo exec run --register (real run after integration)`（Orchestrator runs one real register run after integration to confirm a run with real changes still reaches review）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-6HDC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-6HDC` | `cli`      | `feature/prj-0001/runner-empty-commit` | `exec/prj-0001-PJR-6HDC` | merged    | not applicable | `bef5fde7f132a0ee52ef4ef6ef8b1639731d039b` | 2026-12-18T23:56:27.878Z |
| `prj-0001:PJR-6HDC` | `vscode`   | `develop`                              | `exec/prj-0001-PJR-6HDC` | unchanged | not applicable | not applicable (no changes)                | 2026-12-18T23:56:27.878Z |

<!-- markdownlint-enable MD013 -->
