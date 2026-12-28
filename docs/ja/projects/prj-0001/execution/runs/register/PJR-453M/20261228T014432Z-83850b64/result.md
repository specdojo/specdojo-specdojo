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
  completed_at: "2026-12-28T02:22:08.952Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- `specdojo register show --id &lt;PJR-ID&gt;` を cli に追加した。1 つの登録項目の最新の個票、`Refs:` で項目を指す commit（未統合のブランチのものを含む）、変更ファイルの要約をまとめて表示する、読み取り専用のコマンドで、agent の環境でも使える。
- 個票は、登録簿の同期が有効なら専用ブランチ（手元とリモート追跡の新しい方）、無効なら作業ツリーから読み、どちらを読んだかを示す。章の指定（`--section`）、差分の全文（`--diff`）、JSON 出力（`--json`）に対応する。無い ID では近い ID と探し方を示して止まる。
- 日本語版と英語版の文書に使い方を足し、統合テストを追加し、個票を更新した。executor の報告では統合テストは 15 件。
- 親の検証では `cli` の `npm run test:unit` が失敗している。出力の抜粋では、`tests/src/commands/agent-role-guard.test.ts` の一覧の比較で `register show` に差が出ている。`lint:ts`（警告のみ）、`typecheck`、`test:integration`、`test:docs`、`validate:schema` は成功した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 登録簿運用ガイドの英語版に `register show` の使い方を足した。
- `cli:docs/en/specdojo/references/command-reference-register.md`: `register` のコマンドリファレンスの英語版に `register show` の使い方を足した。
- `cli:docs/en/specdojo/references/command-reference.md`: コマンドリファレンスの英語版を `register show` の追加に合わせて更新した。
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 登録簿運用ガイドに `register show` の使い方を足した。
- `cli:docs/ja/specdojo/references/command-reference-register.md`: `register` のコマンドリファレンスに `register show` の使い方を足した。
- `cli:docs/ja/specdojo/references/command-reference.md`: コマンドリファレンスを `register show` の追加に合わせて更新した。
- `cli:src/register/log-command.ts`: `register show` の追加に伴う変更。このファイルの変更内容の詳細は executor の報告に無い。
- `cli:src/register/log.ts`: `register show` の追加に伴う変更。このファイルの変更内容の詳細は executor の報告に無い。
- `cli:src/register/ref-snapshot.ts`: `register show` の追加に伴う変更。このファイルの変更内容の詳細は executor の報告に無い。
- `cli:src/register/register.ts`: `register show` の追加に伴う変更。このファイルの変更内容の詳細は executor の報告に無い。
- `cli:src/register/section.ts`: `register show` の追加に伴う変更。このファイルの変更内容の詳細は executor の報告に無い。
- `cli:src/shared/agent-role.ts`: 読み取り専用の `register show` を agent の環境でも使えるようにする変更。
- `cli:src/shared/command-stability.ts`: `register show` の安定度を `experimental` として扱う変更。
- `cli:tests/src/commands/agent-role-guard.test.ts`: agent の環境で使えるコマンドのテストを `register show` の追加に合わせて変更した。親の検証の `test:unit` では、このテストの失敗が出力されている。
- `cli:tests/src/shared/command-shape.snapshot.json`: コマンド構成のスナップショットを `register show` の追加に合わせて更新した。
- `cli:src/register/show-command.ts`: 新規ファイル。`register show` コマンドの追加に伴う実装。
- `cli:src/register/show.ts`: 新規ファイル。`register show` の追加に伴う実装（個票と対応する commit の表示）。
- `cli:tests/src/register/show.integration.test.ts`: 新規ファイル。`register show` の統合テスト。

## 3. 申し送り

- 親の検証の `cli` の `npm run test:unit` が失敗しているため、`register show` の一覧の差（`tests/src/commands/agent-role-guard.test.ts`）を確かめて直す必要がある。詳細は `parent-validation-attempt-1-cli_test-unit.log` を参照する。
- 実物の登録簿（2,000 件超）と cli の履歴では動かしていない。agent の Git の入口が隣のリポジトリの読み取りを断ったため。統合の後、オーケストレーターが `register show --id PJR-453M` を実物で流し、出力と時間を確かめる。
- 確かめた後、オーケストレーターが今使っているスクリプトを `register show` に置き換える。
- ID は案の位置引数ではなく `--id` にした。`register` のほかのコマンドがどれも `--id` で項目を指すため。
- `repos` に加えてプロジェクトのリポジトリの commit も出す。登録簿と実行記録だけの commit と、取り込んだだけの merge は件数だけを出す。安定度は `experimental` にした。
- CHANGELOG に書く事項（区分: 追加）の文案は、個票の対応結果に書いた。`CHANGELOG.md` は変えていない。
- 実演に使った一時ファイルが `cli:tmp/` の `demo.integration.test.ts`・`demo.config.ts`・`demo.out` と、project の `tmp/edit1.py`（空）に残っている。削除のコマンドが許可されなかったため。`tmp/` は commit の対象外。使い捨てのリポジトリも `/tmp/show-demo-*` に残っている。
- 適用外の検証: `npm run validate:history-links`（プロジェクトのリポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

個票の目的に沿い、最新の個票の章と製品側の commit・差分を 1 回で確かめられる読み取り専用のコマンド `register show` を追加した。項目の指定は、`register` のほかのコマンドとそろえて `--id` にした。commit との対応は `Refs:` の行だけで決め、題名やパスからは推測しない。リモート追跡ブランチを変えないよう `git fetch` は行わない。
