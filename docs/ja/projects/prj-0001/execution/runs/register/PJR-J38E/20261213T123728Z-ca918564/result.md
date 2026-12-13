---
specdojo:
  id: prj-0001:xer-pjr-j38e-20261213t123728z-ca918564
  type: exec-result
  task_id: PJR-J38E
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-J38E/20261213T123728Z-ca918564/plan.md
  started_at: "2026-12-13T12:37:43.446Z"
  completed_at: "2026-12-13T12:44:57.153Z"
  agent: sonnet-executor
  block_reason: "parent validation failed: cli:lint-ts"
---

# Edit Result

## 1. 実施内容

- coordinator dashboard サブコマンドを追加し、`coordinator collect` の結果を project ごとに集計して表示する機能を実装しました。
- 単体テスト 5 件および `tsc` による型チェックが通過していることを確認しました。
- 関連するドキュメントおよび個票を更新しました。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: coordinator dashboard に関する説明を追加しました。
- `cli:docs/ja/specdojo/references/command-reference.md`: coordinator dashboard コマンドの参照情報を追加しました。
- `cli:src/commands/coordinator.ts`: coordinator dashboard コマンドの登録処理を追加しました。
- `cli:src/coordinator/dashboard.ts`: dashboard 表示のロジックを実装しました。
- `cli:tests/src/coordinator/dashboard.test.ts`: dashboard 機能の単体テストを追加しました。

## 3. 申し送り

- CHANGELOG 案: 区分は `Added`。行の文案は「`coordinator dashboard` を追加。`coordinator collect` の結果から、管理する project ごとの状態の件数・期限切れ・依存停止・autopilot・受信箱の件数を表にする。」
- 方式の判断: `dashboard build` は広げず、refs から読む `collect` の上に別のビュー（`coordinator dashboard`）を置いた。
- 期限切れの基準日は集計日（UTC）。
- cli の変更は `--integration-branch cli=feature/coordinator` で統合する。親の検証（`npm test` を含む）は親 runner が実行する。
- CHANGELOG 案: 区分は Added。行の文案は「`coordinator dashboard` を追加。`coordinator collect` の結果から、管理する project ごとの状態の件数・期限切れ・依存停止・autopilot・受信箱の件数を表にする。」
- cli の変更は --integration-branch cli=feature/coordinator で統合する。親の検証（`npm test` を含む）は親 runner が実行する。

## 4. 進め方

既存の `coordinator collect` の仕組みを活用し、その結果を集計してプロジェクトごとの進捗状況（期限切れ、依存停止、autopilot、受信箱の件数など）を一覧表示する `coordinator dashboard` コマンドを実装しました。
