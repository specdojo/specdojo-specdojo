---
specdojo:
  id: prj-0001:xer-pjr-453m-20261228t014432z-83850b64
  type: exec-result
  task_id: PJR-453M
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-453M/20261228T014432Z-83850b64/plan.md
  started_at: "2026-12-28T01:47:06.232Z"
  completed_at: "2026-12-28T02:52:08.853Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- `register show` を追加し、最新の個票、対応する commit と変更ファイルをまとめて確認できるようにした。章の選択、差分全文、JSON 出力にも対応した。
- 再開指示に沿って、読み取り専用コマンドとしての agent 権限一覧と日英リファレンスをそろえ、翻訳元ハッシュを更新した。指定された agent role guard テストは68件成功。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/register-operation-guide.md`: `register show` の使い方を英語の登録操作ガイドに追加した。
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: オーケストレーター向け英語コマンドリファレンスに `register show` を反映した。
- `cli:docs/en/specdojo/references/command-reference-register.md`: 英語の register コマンドリファレンスに `register show` の仕様を追加した。
- `cli:docs/en/specdojo/references/command-reference.md`: 英語の総合コマンドリファレンスに `register show` を追加した。
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: `register show` の使い方を日本語の登録操作ガイドに追加した。
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: オーケストレーター向け日本語コマンドリファレンスに `register show` を反映した。
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 日本語の register コマンドリファレンスに `register show` の仕様を追加した。
- `cli:docs/ja/specdojo/references/command-reference.md`: 日本語の総合コマンドリファレンスに `register show` を追加した。
- `cli:src/register/log-command.ts`: register のログ関連コマンドを新しい表示機能に対応させた。
- `cli:src/register/log.ts`: register のログ処理を新しい表示機能に対応させた。
- `cli:src/register/ref-snapshot.ts`: 表示に使う参照情報のスナップショット処理を更新した。
- `cli:src/register/register.ts`: register コマンド群に `register show` を組み込んだ。
- `cli:src/register/section.ts`: 個票の章を選択する表示処理を追加・更新した。
- `cli:src/shared/agent-role.ts`: 読み取り専用の `register show` を agent の利用可能コマンド一覧に加えた。
- `cli:src/shared/command-stability.ts`: コマンド安定性情報を `register show` に対応させた。
- `cli:tests/src/commands/agent-role-guard.test.ts`: `register show` の agent 権限一覧での扱いを検証するテストを更新した。
- `cli:tests/src/shared/command-shape.snapshot.json`: `register show` を含むコマンド形状のスナップショットを更新した。
- `cli:src/register/show-command.ts`: `register show` の CLI 引数とコマンド登録を実装した。
- `cli:src/register/show.ts`: 個票、関連 commit、変更ファイルをまとめて表示する処理を実装した。
- `cli:tests/src/register/show.integration.test.ts`: `register show` の統合テストを追加した。

## 3. 申し送り

- 実物の登録簿と製品履歴での出力と所要時間を、統合後にオーケストレーターが確認する。
- 確認後、従来の確認スクリプトを register show に置き換える。
- CHANGELOG に書く事項の区分と文案は個票の対応結果に記載した。
- 適用外の検証: `npm run validate:history-links`（プロジェクトの package.json に当該 script がない。）

## 4. 進め方

既存の register コマンド構成と日英ドキュメントに合わせて `register show` を実装し、agent 権限一覧、コマンドリファレンス、翻訳元ハッシュを整合させた。指定された agent role guard テスト、翻訳鮮度確認、catalog 検証、runner 実行の lint・schema・typecheck・docs・integration 検査は成功した。runner の unit test は `tests/src/exec/register-plan-escape.test.ts` で失敗しており、詳細ログは evidence の parent validation log に記録されている。
