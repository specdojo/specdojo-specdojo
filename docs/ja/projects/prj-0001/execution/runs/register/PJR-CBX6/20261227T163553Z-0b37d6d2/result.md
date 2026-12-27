---
specdojo:
  id: prj-0001:xer-pjr-cbx6-20261227t163553z-0b37d6d2
  type: exec-result
  task_id: PJR-CBX6
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CBX6/20261227T163553Z-0b37d6d2/plan.md
  started_at: "2026-12-27T16:36:22.979Z"
  completed_at: "2026-12-27T16:50:08.976Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 親の検証の子プロセスへ列の環境変数 `SPECDOJO_EXEC_QUEUE_ID` を渡さないようにし、テストを起動環境に左右されない形にした。テストと型検査は親の検証で確かめる（executor では未実行）。CHANGELOG の文案は個票の対応結果に記載した。

## 2. 変更ファイル

- `cli:src/exec/parent-validation.ts`: 変更
- `cli:tests/setup/git-environment.ts`: 変更
- `cli:tests/src/exec/parent-validation-output.integration.test.ts`: 変更
- `cli:tests/src/exec/run/lock-command.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（区分: 修正）: `exec queue run` の段として流した `exec run` で、列の ID の環境変数が親の検証へ伝わり、正しい変更でもテストが失敗することがある問題を直しました（PJR-CBX6）。
- 範囲外の残課題: routine の環境変数 `SPECDOJO_ROUTINE_EXEC` も親の検証へ伝わる形だが変えていない。必要なら別項目で扱う。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script がない（npm が Missing script を返した））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CBX6` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                               | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ----------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CBX6` | `cli`      | `feature/next-0230` | `feature/queue-env-leaks-into-validation` | merged    | not applicable | `d2601edcaf1b95598fa6be9b1c3100e327ef6d43` | 2026-12-27T16:50:40.086Z |
| `prj-0001:PJR-CBX6` | `vscode`   | `develop`           | `feature/queue-env-leaks-into-validation` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T16:50:40.086Z |

<!-- markdownlint-enable MD013 -->
