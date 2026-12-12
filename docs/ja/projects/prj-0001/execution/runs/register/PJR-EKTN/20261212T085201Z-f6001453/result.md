---
specdojo:
  id: prj-0001:xer-pjr-ektn-20261212t085201z-f6001453
  type: exec-result
  task_id: PJR-EKTN
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-EKTN/20261212T085201Z-f6001453/plan.md
  started_at: "2026-12-12T08:52:12.610Z"
  completed_at: "2026-12-12T09:16:49.069Z"
  agent: sol-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- lease の選択機能、報告ブランチとの分離、実行記録のローカル保存、および日次報告コマンドを実装しました。
- あわせて回帰テストの更新、関連設計書・ガイドへの反映、および個票の更新を行いました。

## 2. 変更ファイル

- `cli:docs/ja/product/040-system-design/sysd-job-execution.md`: Job 実行設計を更新し、手元の Run・review 記録の扱いについて記述しました。
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 登録簿運用ガイドを更新し、`register branch-merge` の動作と移行手順を追記しました。
- `cli:docs/ja/specdojo/guides/routine-operation-guide.md`: routine 運用ガイドを更新し、Job review、`lease` と日次公開について記述しました。
- `cli:docs/ja/specdojo/references/command-reference.md`: コマンドリファレンスに `routine` および `register branch-merge` の詳細を追記しました。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 設定リファレンスに `sync` のブランチと同期範囲に関する記述を追加しました。
- `cli:docs/specdojo/schemas/v1/routine.schema.yaml`: routine 定義のスキーマを更新し、`lease` フィールド（`true`/`false`）を追加しました。
- `cli:src/exec/run/job.ts`: Job 実行時の記録保存処理を修正しました。
- `cli:src/exec/worktree-ops-commit.ts`: 作業ツリーの commit 処理を修正しました。
- `cli:src/register/push-check.ts`: push 前のチェック処理を修正しました。
- `cli:src/routine/definition.ts`: routine 定義の読み込み処理に `lease` の判定を追加しました。
- `cli:src/routine/failure.ts`: routine 失敗時の記録処理を修正しました。
- `cli:src/routine/routine.ts`: routine のメインロジックを修正し、`lease` の有無による挙動の切り替えを実装しました。
- `cli:src/routine/sync.ts`: 同期処理を修正し、報告ブランチとの分離および日次公開コマンドを実装しました。
- `cli:src/shared/register-branch.ts`: 登録簿ブランチ操作の共通処理を修正しました。
- `cli:src/shared/register-merge.ts`: 登録簿ブランチの統合処理を修正しました。
- `cli:src/shared/specdojo-config.ts`: 設定ファイルの読み込み処理を修正しました。
- `cli:src/shared/specdojo-gitignore.ts`: `.gitignore` の自動生成ロジックに実行記録パスの除外設定を追加しました。
- `cli:tests/src/exec/job-worktree.integration.test.ts`: Job 実行時の作業ツリー操作に関する結合テストを更新しました。
- `cli:tests/src/exec/worktree-ops.test.ts`: 作業ツリー操作の単体テストを更新しました。
- `cli:tests/src/register/register-routine-migration.integration.test.ts`: routine 移行に関する結合テストを更新しました。
- `cli:tests/src/register/sync-branches.integration.test.ts`: ブランチ同期の結合テストを更新しました。
- `cli:tests/src/routine/routine-sync.integration.test.ts`: routine 同期の結合テストを更新しました。
- `cli:tests/src/routine/storage.test.ts`: 記録の保存先に関する単体テストを更新しました。
- `cli:tests/src/routine/sync.test.ts`: 同期処理の単体テストを更新しました。
- `cli:tests/src/shared/specdojo-gitignore.test.ts`: `.gitignore` 生成の単体テストを更新しました。
- `cli:src/shared/local-execution-records.ts`: 追加

## 3. 申し送り

- 個票の反映案に従い、オーケストレーターが利用者の承認を得て、prj-0001 の `rtn-dashboard-refresh.yaml` と `rtn-exec-watch-scan.yaml` の `policy` に `lease: false` を追加してください。本 executor は両定義を変更していません。
- specdojo-specdojo の `.gitignore` に `docs/**/execution/watch/`、`docs/**/execution/runs/job/`、`docs/**/execution/routines/failures/` を追加し、追跡済みの該当記録は手元のファイルを保持して index から外す変更を承認後に反映してください。履歴を書き換えず、`lease` の保存先は一律に ignore しません。
- 全実行 clone の CLI を更新し、公開担当の clone で夜間処理の最後に `npx specdojo routine publish --project prj-0001` を日次実行してください。UTC 同日の公開後に増えた報告は翌日へ回します。旧 routine ブランチの未統合報告は報告ファイルだけを写して公開し、旧ブランチ全体を merge しません。
- CHANGELOG 本体は変更していません。個票の「CHANGELOG に書く事項」に Changed の文案と移行の注意を記載しました。
- catalog 検証は成功しましたが、既存設定の product パスをこの worktree から参照できない警告がありました。親検証の結果を result に反映してください。
- 個票の反映案に従い、オーケストレーターが利用者の承認を得て、prj-0001 の rtn-dashboard-refresh.yaml と rtn-exec-watch-scan.yaml の policy に lease: false を追加してください。本 executor は両定義を変更していません。
- specdojo-specdojo の .gitignore に `docs/**/execution/watch/`、`docs/**/execution/runs/job/`、`docs/**/execution/routines/failures/` を追加し、追跡済みの該当記録は手元のファイルを保持して index から外す変更を承認後に反映してください。履歴を書き換えず、lease の保存先は一律に ignore しません。
- 全実行 clone の CLI を更新し、公開担当の clone で夜間処理の最後に npx specdojo routine publish --project prj-0001 を日次実行してください。UTC 同日の公開後に増えた報告は翌日へ回します。旧 routine ブランチの未統合報告は報告ファイルだけを写して公開し、旧ブランチ全体を merge しません。
- result は pipeline の指示に従い未編集です。実装・検証内容と設定反映案は個票の対応結果へ記載済みです。catalog 検証は成功しましたが、既存設定の product パスをこの worktree から参照できない警告がありました。親検証の結果を result に反映してください。
- 適用外の検証: `npm run validate:history-links`（project の package.json に該当 script がないため。）
- 適用外の検証: `npm --prefix ../cli run validate:history-links`（cli では個票や既存の plan・result を変更していないため。）
- 適用外の検証: `npm --prefix ../cli run validate:catalog`（cli の変更は docs/ja/projects/ 配下に及ばないため。project 側のカタログ検証は別途実施済み。）

## 4. 進め方

利用者の決定に基づき、`routine` 定義に `lease` の有無を選択できる設定を追加し、`lease: false` の場合は実行記録をローカルに保存して commit/push しない構成としました。また、日次でまとめて報告を公開する `routine publish` コマンドを実装し、報告ブランチへの commit 回数を最小化しました。これらに伴い、CLI の内部実装、テストコード、および運用ガイド等のドキュメントを整合させました。
