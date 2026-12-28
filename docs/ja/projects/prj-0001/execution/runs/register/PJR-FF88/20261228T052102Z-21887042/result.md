---
specdojo:
  id: prj-0001:xer-pjr-ff88-20261228t052102z-21887042
  type: exec-result
  task_id: PJR-FF88
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-FF88/20261228T052102Z-21887042/plan.md
  started_at: "2026-12-28T05:29:16.762Z"
  completed_at: "2026-12-28T07:36:15.192Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- schedule のタスクの統合を登録簿の項目の実行と同じ処理に切り替え、成功した 1 回の実行で統合先に入る成果の commit を 1 件にした。イベントの commit の題名にタスクの名前と起きたことを入れた。成功時の commit は、専用ブランチを使う設定で 4 件から 3 件、使わない設定で 3 件から 2 件になった。日英のガイド・リファレンスと個票を更新した。追加・更新したテストと lint・型検査は executor では実行していない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/schedule-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-critical-flows.md`: 変更
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/schedule-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 変更
- `cli:src/exec/events.ts`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:src/exec/repo-trace.ts`: 変更
- `cli:src/exec/run/schedule-integrate.ts`: 変更
- `cli:src/exec/run/schedule-task.ts`: 変更
- `cli:src/exec/run/trailing-records.ts`: 変更
- `cli:src/exec/trailing-records.ts`: 変更
- `cli:src/exec/worktree-backup.ts`: 変更
- `cli:src/exec/worktree-ops-lifecycle.ts`: 変更
- `cli:src/register/commit-message.ts`: 変更
- `cli:tests/src/exec/pipeline-e2e-fixture.ts`: 変更
- `cli:tests/src/exec/pipeline-e2e-resume-integrate.integration.test.ts`: 変更
- `cli:tests/src/exec/pipeline-e2e-resume-restart.integration.test.ts`: 変更
- `cli:tests/src/exec/pipeline-e2e.integration.test.ts`: 変更
- `cli:tests/src/exec/repo-trace.test.ts`: 変更
- `cli:tests/src/exec/trailing-records.integration.test.ts`: 変更
- `cli:tests/src/exec/worktree-linear-integration.integration.test.ts`: 変更
- `cli:tests/src/register/register-branch.integration.test.ts`: 変更
- `cli:src/exec/commit-message.ts`: 追加
- `cli:tests/src/exec/commit-message.test.ts`: 追加

## 3. 申し送り

- 専用ブランチを使わない設定で失敗の後に再開すると、run の記録が競合して merge commit に戻る（前と同じ 4 件）。登録簿の項目の実行と同じ例外である。
- job の実行、手動の `exec worktree merge`、プロダクトリポジトリの統合の commit の文は変えていない。
- `register history` は影響しないことをコードで確かめただけで、実行しての比較はしていない。
- 前後の比較は、`node` の直接の起動が許可されなかったため使い捨ての vitest ファイルから流した。`rm` も許可されず、置き場の `cli/tmp/ff88` が残っている（Git の管理外）。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-FF88` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                  | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | -------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-FF88` | `cli`      | `feature/next-0230` | `feature/schedule-single-integration-commit` | merged    | not applicable | `2f7ee59da34559a90a2c84663566f78bf0ce0094` | 2026-12-28T07:36:39.405Z |
| `prj-0001:PJR-FF88` | `vscode`   | `develop`           | `feature/schedule-single-integration-commit` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T07:36:39.405Z |

<!-- markdownlint-enable MD013 -->
