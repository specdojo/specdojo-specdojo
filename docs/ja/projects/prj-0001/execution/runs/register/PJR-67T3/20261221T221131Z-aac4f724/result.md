---
specdojo:
  id: prj-0001:xer-pjr-67t3-20261221t221131z-aac4f724
  type: exec-result
  task_id: PJR-67T3
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-67T3/20261221T221131Z-aac4f724/plan.md
  started_at: "2026-12-21T22:11:55.030Z"
  completed_at: "2026-12-21T22:35:49.342Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: 全件のテスト"
---

# Edit Result

## 1. 実施内容

- `output_locale` を `en` にすると、catalog と register が作る文書・画面の表示・エラーが英語になるようにした。既定は日本語のまま。
- 日本語の出力は、変更前の実装で書き出した期待値と一致する。ただし、1 プロセスに 1 回だけ出る設定の警告の行は、出方がテストの順番で変わるため比較から除いた。
- 個票の章と作業内容の表は、日本語と英語のどちらの名前でも読める。
- catalog と register の両フォルダを日本語の固定の文の検査の対象に入れ、リファレンス 4 件と個票を更新した。
- 親 runner の検証では、cli の `typecheck`、`lint:ts`（エラー 0 件、警告 52 件）、全件の `test:unit` と `test:integration`、`test:docs`、`validate:schema` が成功した。適用対象の文書の lint も成功した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/templates/pjr-index-template.md`: 英語版の登録簿一覧の template を、英語表示への対応に合わせて更新した。
- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`: `catalog` の出力言語についての説明を反映した。
- `cli:docs/ja/specdojo/references/command-reference-register.md`: `register` の出力言語についての説明を反映した。
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 登録簿の template の言語についての説明を反映した。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: `output_locale` が効く範囲の説明を反映した。
- `cli:src/catalog/build-references.ts`: catalog の出力を `output_locale` で切り替える対応の一部として変更した。
- `cli:src/catalog/build-render.ts`: catalog の文書の描画を言語切り替えに対応させる変更。
- `cli:src/catalog/build.ts`: catalog の build 処理を言語切り替えに対応させる変更。
- `cli:src/catalog/catalog.ts`: catalog のコマンド処理を言語切り替えに対応させる変更。
- `cli:src/catalog/generate.ts`: catalog の生成処理を言語切り替えに対応させる変更。
- `cli:src/catalog/plan-generate.ts`: catalog の plan 生成処理を言語切り替えに対応させる変更。
- `cli:src/catalog/plan.ts`: catalog の plan 処理を言語切り替えに対応させる変更。
- `cli:src/catalog/scaffold.ts`: catalog の scaffold 処理を言語切り替えに対応させる変更。
- `cli:src/deliverable/deliverable.ts`: 成果物の処理を、今回の言語切り替えに合わせて変更した。
- `cli:src/exec/run/register-post-review.ts`: 登録簿の post-review 処理を、今回の言語切り替えに合わせて変更した。
- `cli:src/init/init.ts`: 初期化処理を、今回の言語切り替えに合わせて変更した。
- `cli:src/register/branch-commands.ts`: register の branch 系コマンドを言語切り替えに対応させる変更。
- `cli:src/register/branch-push.ts`: register の branch push 処理を言語切り替えに対応させる変更。
- `cli:src/register/command-types.ts`: register のコマンド型定義を、言語切り替えの対応に合わせて変更した。
- `cli:src/register/core.ts`: register の中核処理を言語切り替えに対応させる変更。
- `cli:src/register/deliverable-target.ts`: register の成果物対象の処理を言語切り替えに対応させる変更。
- `cli:src/register/inbox.ts`: register の inbox 処理を言語切り替えに対応させる変更。
- `cli:src/register/input.ts`: register の入力処理を言語切り替えに対応させる変更。
- `cli:src/register/push-check.ts`: register の push 検査を言語切り替えに対応させる変更。
- `cli:src/register/section.ts`: 個票の章の処理を言語切り替えに対応させる変更。章はどちらの言語の名前でも読める。
- `cli:src/register/ticket-edit.ts`: 個票の編集処理を言語切り替えに対応させる変更。
- `cli:src/register/ticket-headings.ts`: 個票の見出しの扱いを、日本語と英語の名前に対応させる変更。
- `cli:src/register/transition-commands.ts`: register の状態遷移コマンドを言語切り替えに対応させる変更。
- `cli:src/register/update-command.ts`: register の update コマンドを言語切り替えに対応させる変更。
- `cli:src/register/update.ts`: register の更新処理を言語切り替えに対応させる変更。
- `cli:src/register/views.ts`: 登録簿の一覧・派生ビューの表示を `output_locale` に従わせる変更。
- `cli:src/register/work-table.ts`: 作業内容の表を、どちらの言語の名前でも読めるようにする変更。
- `cli:tests/src/register/section.test.ts`: 個票の章の単体テストを今回の対応に合わせて更新した。
- `cli:tests/src/register/work-table.test.ts`: 作業内容の表の単体テストを今回の対応に合わせて更新した。
- `cli:tools/check-japanese-literals.mjs`: 日本語の固定の文の検査の対象に catalog と register のフォルダを加えた。
- `cli:docs/en/specdojo/templates/dct-index-template.md`: 英語版の `dct-index` の枠を `status: draft` で追加した。
- `cli:docs/en/specdojo/templates/pjr-inbox-template.md`: 英語版の `pjr-inbox` の枠を `status: draft` で追加した。
- `cli:docs/en/specdojo/templates/pm-change-request-log-template.md`: 英語版の `pm-change-request-log` の枠を `status: draft` で追加した。
- `cli:docs/en/specdojo/templates/pm-decision-log-template.md`: 英語版の `pm-decision-log` の枠を `status: draft` で追加した。
- `cli:docs/en/specdojo/templates/pm-issue-log-template.md`: 英語版の `pm-issue-log` の枠を `status: draft` で追加した。
- `cli:docs/en/specdojo/templates/pm-risk-register-template.md`: 英語版の `pm-risk-register` の枠を `status: draft` で追加した。
- `cli:src/catalog/messages/en.ts`: catalog の固定の文の英語の表を追加した。
- `cli:src/catalog/messages/index.ts`: catalog の言語ごとの表をまとめるモジュールを追加した。
- `cli:src/catalog/messages/ja.ts`: catalog の固定の文の日本語の表を追加した。
- `cli:src/register/messages/en.ts`: register の固定の文の英語の表を追加した。
- `cli:src/register/messages/index.ts`: register の言語ごとの表をまとめるモジュールを追加した。
- `cli:src/register/messages/ja.ts`: register の固定の文の日本語の表を追加した。
- `cli:tests/fixtures/catalog-locale/en-documents.snap`: catalog の文書の英語出力の期待値を追加した。
- `cli:tests/fixtures/catalog-locale/en-plan-errors.snap`: catalog の plan のエラーの英語出力の期待値を追加した。
- `cli:tests/fixtures/catalog-locale/en-plan-skeleton.snap`: catalog の plan の骨組みの英語出力の期待値を追加した。
- `cli:tests/fixtures/catalog-locale/en-scaffold.snap`: catalog の scaffold の英語出力の期待値を追加した。
- `cli:tests/fixtures/catalog-locale/en-validate.snap`: catalog の validate の英語出力の期待値を追加した。
- `cli:tests/fixtures/catalog-locale/ja-documents.snap`: catalog の文書の日本語出力の期待値を追加した。
- `cli:tests/fixtures/catalog-locale/ja-plan-errors.snap`: catalog の plan のエラーの日本語出力の期待値を追加した。
- `cli:tests/fixtures/catalog-locale/ja-plan-skeleton.snap`: catalog の plan の骨組みの日本語出力の期待値を追加した。
- `cli:tests/fixtures/catalog-locale/ja-scaffold.snap`: catalog の scaffold の日本語出力の期待値を追加した。
- `cli:tests/fixtures/catalog-locale/ja-validate.snap`: catalog の validate の日本語出力の期待値を追加した。
- `cli:tests/fixtures/register-locale/en-empty.snap`: register の空の場合の英語出力の期待値を追加した。
- `cli:tests/fixtures/register-locale/en-screens.snap`: register の画面表示の英語出力の期待値を追加した。
- `cli:tests/fixtures/register-locale/en-views.snap`: register のビューの英語出力の期待値を追加した。
- `cli:tests/fixtures/register-locale/ja-empty.snap`: register の空の場合の日本語出力の期待値を追加した。
- `cli:tests/fixtures/register-locale/ja-screens.snap`: register の画面表示の日本語出力の期待値を追加した。
- `cli:tests/fixtures/register-locale/ja-views.snap`: register のビューの日本語出力の期待値を追加した。
- `cli:tests/src/catalog/catalog-locale.test.ts`: catalog の日本語と英語の出力を確かめるテストを追加した。
- `cli:tests/src/register/register-locale.test.ts`: register の日本語と英語の出力を確かめるテストを追加した。

## 3. 申し送り

- 判断の確認: 完了条件は雛形の言語を変えないことと、一覧の見出しを英語にすることの両方を求めている。個票の雛形は変えず、一覧・派生ビュー・カタログの索引の枠だけを `output_locale` に従わせた。
- 英語の枠 6 件（dct-index・pjr-inbox・pm-risk-register・pm-issue-log・pm-change-request-log・pm-decision-log の template）を status: draft で足した。PJR-CYHR で訳語を見直すときの対象になる。
- agent への指示（`cli:src/catalog/plan-prompt.ts` など）と個票の雛形は日本語のまま残した。一覧は個票の対応結果にある。
- 文書サイトのサイドバーの固定の名前（プロジェクト登録簿・台帳ビューなど）は範囲の外のため日本語のまま。
- CHANGELOG.md は変えていない。文案は個票の「CHANGELOG に書く事項」にある。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

catalog と register の固定の文を言語ごとの表へ分け、言語の設定には今の `output_locale` を使って切り替える方式にした。既定は日本語のままとし、日本語と英語の出力を期待値のテストで確かめた。
