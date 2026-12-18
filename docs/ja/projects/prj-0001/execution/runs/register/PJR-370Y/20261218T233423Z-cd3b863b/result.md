---
specdojo:
  id: prj-0001:xer-pjr-370y-20261218t233423z-cd3b863b
  type: exec-result
  task_id: PJR-370Y
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-370Y/20261218T233423Z-cd3b863b/plan.md
  started_at: "2026-12-18T23:34:33.811Z"
  completed_at: "2026-12-18T23:57:17.273Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: node --check packages/update/src/*.js"
---

# Edit Result

## 1. 実施内容

- cli リポジトリに `@specdojo/update` を `packages/update` として新規実装した。上げる先の版のお知らせから移行の計画を作り、古い版の段、設定の書き換え、新しい版の導入、新しい版の段の順に流す。
- お知らせのスキーマを拡張した。`run`、`edit_config`、`manual` の段を追加し、文字列の段は `manual` として読む。`register-sync-removal-0-19` のお知らせを新しい形式に書き直した。
- 単体テストを `tests/packages/update` に、お知らせの段の文言のテストを `tests/src/notice` に追加した。個票も更新した。
- 親の検証は、型検査、lint、`test:docs`、`test:unit`、`test:integration`、`validate:schema` がすべて通った。executor は sandbox の制約で node のスクリプトを起動できず、`node --check` は未実行だった。

## 2. 変更ファイル

- `cli:docs/specdojo/schemas/v1/notice.schema.yaml`: お知らせのスキーマに `run`、`edit_config`、`manual` の段を追加した。文字列の段は `manual` として読む。
- `cli:src/notice/notice.ts`: 新しい段の形式から表示用の文言を作る `noticeStepText` を追加した。
- `cli:templates/notices/register-sync-removal-0-19.yaml`: 新しい段の形式でお知らせを書き直した。
- `cli:tests/src/notice/notice.test.ts`: 段の新形式と `noticeStepText` のテストを追加した。
- `cli:packages/update/README.md`: 更新の道具の使い方を説明する README を新規に追加した。
- `cli:packages/update/bin/specdojo-update.js`: 道具の実行入口を新規に追加した。実行権限は付けていない。
- `cli:packages/update/src/cli.js`: 引数を解釈して実行へ渡す処理を新規に追加した。
- `cli:packages/update/src/distributed-files.d.ts`: 配った写しの扱いの型定義を新規に追加した。
- `cli:packages/update/src/distributed-files.js`: 配った写しの扱いを新規に実装した。
- `cli:packages/update/src/edit-config.d.ts`: 設定の書き換えの型定義を新規に追加した。
- `cli:packages/update/src/edit-config.js`: 設定ファイルを書き換える処理を新規に実装した。2 つの空白の字下げの JSON で書き直す。
- `cli:packages/update/src/notices.d.ts`: お知らせの読み込みの型定義を新規に追加した。
- `cli:packages/update/src/notices.js`: お知らせの読み込みを新規に実装した。
- `cli:packages/update/src/package-manager.d.ts`: パッケージマネージャーの呼び出しの型定義を新規に追加した。
- `cli:packages/update/src/package-manager.js`: パッケージマネージャーを呼び出す処理を新規に実装した。
- `cli:packages/update/src/plan.d.ts`: 移行の計画の型定義を新規に追加した。
- `cli:packages/update/src/plan.js`: お知らせから移行の計画を組み立てる処理を新規に実装した。
- `cli:packages/update/src/run.d.ts`: 計画の実行の型定義を新規に追加した。
- `cli:packages/update/src/run.js`: 計画の段を順に流す処理を新規に実装した。
- `cli:packages/update/src/system.js`: システムの呼び出しをまとめるモジュールを新規に追加した。
- `cli:packages/update/src/version.d.ts`: 版の比較の型定義を新規に追加した。
- `cli:packages/update/src/version.js`: 版の比較を行う処理を新規に実装した。
- `cli:tests/packages/update/distributed-files.test.ts`: 配った写しの扱いの単体テストを新規に追加した。
- `cli:tests/packages/update/edit-config.test.ts`: 設定の書き換えの単体テストを新規に追加した。
- `cli:tests/packages/update/notices.test.ts`: お知らせの読み込みの単体テストを新規に追加した。
- `cli:tests/packages/update/plan.test.ts`: 計画の組み立ての単体テストを新規に追加した。
- `cli:tests/packages/update/run.test.ts`: 計画の実行の単体テストを新規に追加した。
- `cli:packages/update/node_modules/`: 1 件（追加 1 件）
- `cli:packages/update/node_modules/.bin/`: 1 件（追加 1 件）
- `cli:packages/update/node_modules/argparse/`: 3 件（追加 3 件）
- `cli:packages/update/node_modules/argparse/lib/`: 6 件（追加 6 件）
- `cli:packages/update/node_modules/js-yaml/`: 3 件（追加 3 件）
- `cli:packages/update/node_modules/js-yaml/bin/`: 1 件（追加 1 件）
- `cli:packages/update/node_modules/js-yaml/dist/`: 5 件（追加 5 件）
- `cli:packages/update/node_modules/js-yaml/dist/browser/`: 4 件（追加 4 件）

## 3. 申し送り

- `packages/update/node_modules/` 配下のファイルが、変更一覧に未追跡として含まれている。これは依存の導入で生じたもので、コミット対象かどうかは統合の前に確認が要る。
- The sandbox could not run node scripts (node --check and running packages/update/bin needed approval). Unit tests, typecheck and lint are unverified locally and depend on the parent validations (cli:test-unit, cli:typecheck, cli:lint-ts). Prettier parsed and formatted every changed JS/TS/YAML/MD file without error.
- Integration test (ticket work row 6, still open): after integration, the orchestrator should update a 0.18.0 test repository that still has `register_sync` with `npx @specdojo/update` (or `node packages/update/bin/specdojo-update.js --to &lt;tarball&gt;`), and confirm that running `register branch-merge` twice is harmless.
- Protected config: the comment in `.github/workflows/publish-update.yml` says the bin runs via tsx, which does not match the build-free JavaScript implementation. The orchestrator should fix it.
- `packages/update/bin/specdojo-update.js` was not made executable (chmod was not permitted). npm sets the bit on install; for parity with docs-lint, run `git update-index --chmod=+x packages/update/bin/specdojo-update.js` after integration.
- 0.18.0's `specdojo update` cannot render the 0.19.0 notice step objects. It stops before installing with 'Cannot evaluate the migrations' (safe, no install). The release notes must tell 0.18.0 users to run `npx @specdojo/update@latest` (CHANGELOG draft is in the ticket's 対応結果).
- Follow-up todo (making `specdojo update` call the tool): keep `specdojo update --files-only` implemented in the main CLI, because @specdojo/update calls it after installing; otherwise the two would call each other.
- Re-running starts the plan from the first step, so `run` steps must be safe to repeat. If the tool stops at an `after_install` manual step and the notice no longer applies on re-run, the remaining steps drop out of the plan; the stop message lists them so they can be done by hand.
- `edit_config` writes `.specdojo/specdojo.config.json` back with 2-space JSON indentation; a file with different indentation gets a wider diff.
- CHANGELOG.md was not changed; the draft entries are in the ticket's 対応結果 under 'CHANGELOG に書く事項'.
- 適用外の検証: `npm run validate:history-links`（The script is not defined in the project repository's package.json (npm: Missing script)）

## 4. 進め方

個票と PJR-14Z3 の決定に沿って、build 不要の JavaScript で `packages/update` を実装した。お知らせのスキーマと本体の `src/notice` を拡張し、0.19.0 の移行のお知らせを新形式に直した。単体テストを追加し、個票を更新した。検証は親の runner の検査結果を正とした。
