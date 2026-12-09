---
specdojo:
  id: prj-0001:xer-pjr-30w3-20261209t113440z-2f9d8c0e
  type: exec-result
  task_id: PJR-30W3
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-30W3/20261209T113440Z-2f9d8c0e/plan.md
  started_at: "2026-12-09T11:35:19.331Z"
  completed_at: "2026-12-09T11:39:53.863Z"
  agent: sonnet-executor
  block_reason: "parent validation failed: cli:test-integration"
---

# Edit Result

## 1. 実施内容

- 移行の入口となる 4 つのスクリプト（`migrate-record-layout.ts`, `migrate-records.ts`, `migrate-run-records.ts`, `migrate-trial-records.ts`）における、実行中判定のロジックを `isMainModule` を用いた実体パス比較に集約・修正した。
- symlink 経由での起動（`npm link` 等）時でも正しく実行が開始されるよう、`cli:src/shared/is-main-module.ts` を新設して判定ロジックを共通化した。
- symlink 経由の起動を検証するための統合テスト `cli:tests/src/migrations/migration-entry-symlink.integration.test.ts` を追加した。
- 検証結果として、`npm run test:integration` において、追加したテストに関連する一部のテストが失敗（`AssertionError`）していることが確認された。これは入口のパス表記の正規化に関する問題である可能性があるため、統合後の検証が必要である。

## 2. 変更ファイル

- `cli:src/migrations/migrate-record-layout.ts`: 入口の判定ロジックを `isMainModule` を用いた実体パス比較に変更した。
- `cli:src/migrations/migrate-records.ts`: 入口の判定ロジックを `isMainModule` を用いた実体パス比較に変更した。
- `cli:src/migrations/migrate-run-records.ts`: 入口の判定ロジックを `isMainModule` を用いた実体パス比較に変更した。
- `cli:src/migrations/migrate-trial-records.ts`: 入口の判定ロジックを `isMainModule` を用いた実体パス比較に変更した。
- `cli:src/shared/is-main-module.ts`: symlink を考慮して実行中のモジュールを判定するための共通関数を実装した。
- `cli:tests/src/migrations/migration-entry-symlink.integration.test.ts`: symlink 経由での起動が正しく動作するかを確認するための統合テストを追加した。

## 3. 申し送り

- 作業 4: 統合後にオーケストレーターが `dist` を作り直し、`specdojo-specdojo` で `node node_modules/specdojo/dist/migrations/migrate-records.js --project prj-0001 --dry-run` が JSON の報告を出すことを確かめる。
- 新規の統合テスト `migration-entry-symlink.integration.test.ts` と実装は executor の手元で未実行。親の検証（型検査・`lint`・単体・統合）で確認が必要。失敗した場合は、入口のパス表記の正規化（`&lt;ENTRY&gt;` 置換）を見直す。
- 作業 4: 統合後にオーケストレーターが dist を作り直し、specdojo-specdojo で `node node_modules/specdojo/dist/migrations/migrate-records.js --project prj-0001 --dry-run` が JSON の報告を出すことを確かめる。
- 新規の統合テスト migration-entry-symlink.integration.test.ts と実装は executor の手元で未実行。親の検証（型検査・lint・単体・統合）で確認が必要。失敗した場合は、入口のパス表記の正規化（&lt;ENTRY&gt; 置換）を見直す。
- CHANGELOG に書く事項（Fixed）は個票の対応結果 5.2 に記載済み。

## 4. 進め方

移行の入口となる各スクリプトの判定ロジックを、`import.meta.url` と `process.argv[1]` の直接比較から、`isMainModule` を用いた実体パス（`realpath`）の比較へと変更することで、`npm link` 等による symlink 経由の起動に対応した。また、この変更を検証するための統合テストを導入した。
