---
specdojo:
  id: prj-0001:xer-pjr-1qez-20261228t032252z-c4ce2367
  type: exec-result
  task_id: PJR-1QEZ
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1QEZ/20261228T032252Z-c4ce2367/plan.md
  started_at: "2026-12-28T03:23:02.957Z"
  completed_at: "2026-12-28T03:55:35.767Z"
  agent: sol-executor
  block_reason: "parent validation failed: cli:test-integration, cli:test-unit"
---

# Edit Result

## 1. 実施内容

- CLIに章や作業行の一括更新と、close時の作業行一括完了を追加しました。置き換えと追記の混在、複数行の指定、書き込み前の入力検証に対応しています。
- 親runnerの検証では、CLIの統合テストと単体テストが失敗しました。統合テストは一括更新時に終了コード1を検出し、単体テストはコマンド形状の期待値不一致を検出しています。ほかのrunner検証は記録どおりです。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-register.md`: register updateとcloseの一括操作を説明する英語リファレンスを更新しました。
- `cli:docs/ja/specdojo/references/command-reference-register.md`: register updateとcloseの一括操作を説明する日本語リファレンスを更新しました。
- `cli:src/register/section.ts`: 章単位の一括更新処理を追加しました。
- `cli:src/register/ticket-edit.ts`: 個票の編集を一括更新に対応させました。
- `cli:src/register/transition-commands.ts`: close時に作業行をまとめて完了できる処理を追加しました。
- `cli:src/register/update-command.ts`: 置き換えと追記の混在、および複数の作業行指定を扱う更新コマンドを変更しました。
- `cli:tests/fixtures/register-locale/en-screens.snap`: 英語ヘルプ表示の期待値を更新しました。
- `cli:tests/fixtures/register-locale/ja-screens.snap`: 日本語ヘルプ表示の期待値を更新しました。
- `cli:tests/src/register/batch.integration.test.ts`: 一括更新とcloseの統合テストを追加・更新しました。
- `cli:tests/src/register/work-rows.test.ts`: 作業行の一括更新に関する単体テストを追加・更新しました。

## 3. 申し送り

- 前回のカタログ検査は終了コード0だったが、製品文書の参照先と一部sampleのrulebook宣言に関する警告が出た。個票に記載済みであり、resultにも検証上の制約として残す。
- 変更ファイル: cli:src/register/section.ts、cli:src/register/update-command.ts、cli:src/register/ticket-edit.ts、cli:src/register/transition-commands.ts、cli:tests/src/register/work-rows.test.ts、cli:tests/src/register/batch.integration.test.ts、日英ヘルプのスナップショット、日英registerコマンドリファレンス、および対象個票。
- 適用外の検証: `npm run validate:history-links`（個票を変更したprojectリポジトリのpackage.jsonに該当scriptがない。）

## 4. 進め方

前提の実装範囲、リファレンス、テストおよびスナップショットを変更し、記録された検査結果を確認しました。
