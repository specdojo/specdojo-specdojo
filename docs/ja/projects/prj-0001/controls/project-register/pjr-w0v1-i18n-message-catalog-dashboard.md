---
specdojo:
  id: prj-0001:pjr-w0v1-i18n-message-catalog-dashboard
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-21T13:09:10Z"
  completed_at: "2026-12-21T15:04:26Z"
  conclusion: 言語ごとの文の表と、設定 output_locale で選ぶ仕組みを作り、dashboard を英語で作れるようにした。設定の名前は question で indie が決める。
  derived_from:
    - PJR-C0HH
---

# PJR-W0V1 CLI が作る文と文書の言語を選ぶ仕組みを作り、dashboard を英語にする

## 1. 概要

言語ごとの文の表と言語の選び方を決め、dashboard で試す。日本語の固定の文が戻らない検査も作る

## 2. 入力

- indie の依頼（2026-12-21）: v0.20.0 の多言語化はまず CLI とする。specdojo-cli に統合ブランチ `feature/v0.20.0-i18n` を切り、0.19.x の直し（`develop`）と並行して進める
- 数えた結果（2026-12-21、`cli:src/`、コメントを除く）: 日本語の文字列は約 1,670 か所・118 ファイル。多くは CLI が作る文書と agent への指示の文。エラーの文は英語が約 1,430 か所、日本語が数か所。群ごとでは exec 376・test-docs 344・docs 222・schedule 121・grade 113・dashboard 110・trace 101

## 3. 完了条件

- CLI が作る文と文書の言語を選ぶ仕組みを作る。言語ごとの文の表（日本語と英語）を持ち、鍵の抜けと差し込む値の違いを型検査かテストで見つける。外部の i18n のライブラリーを足すかは、足さない案と比べて理由を書く。
- 言語の選び方（設定のキー・環境変数・オプションの要否、`kata_locale` との関係、設定が無いときの既定）を案を比べて決める。利用者が長く使う名前になるため、比べた案と勧める理由を対応結果に表で書く（確かめのときに indie が見る）。`kata_locale` の意味は変えない。
- 日付・数・一覧の区切りなど、文の表だけで済まないものの扱いを決める。
- 試しに `cli:src/dashboard/` の日本語の文字列をすべて表へ移し、英語の表を作る。英語の設定で `dashboard build` を流し、できた文書に日本語の固定の文が残らない（project のデータの日本語は残ってよい）。
- 表へ移していない日本語の文字列を数える検査を作る。対象のフォルダを少しずつ増やせる形にし、移し終えたフォルダに日本語の固定の文が戻ったら落ちる。agent への指示の文は対象から外せる（PJR-BRCG の決定）。
- 次の人が `docs`・`trace` を移すときの手順（鍵の付け方、文の組み立て方、読み戻しの扱い）を、開発者向けの短い文書か対応結果に書く。
- 日本語での出力は、変える前と 1 文字も変わらない。既定の言語は日本語のままとし、言語を設定していない利用者の動きを変えない。
- 英語は、用語集の `englishName` とすでにある英語の文書（`cli:docs/en`）の訳語にそろえる。ID・設定のキー・コマンド名・機械が読む目印は訳さない。
- 生成した文書を CLI が読み戻す所（見出しや表の列の名前で探す所）は、どちらの言語でも読める。片方の言語で作った文書を、もう片方の設定で読んでも壊れない。
- 作業の対象は統合ブランチ `feature/v0.20.0-i18n` とする。範囲の外のファイルの整理や、英語化に要らない書き換えはしない（`develop` の 0.19.x の直しとの衝突を避けるため）。
- 関係する説明の文書を直す。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                                                            | 担当 | 状態 | メモ                                                                                                                               |
| --- | --------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 変える前の実装で、日本語の出力の期待値を作る                    | DEV  | done | `cli:tests/fixtures/dashboard-locale/ja-*.snap`、`cli:tests/helpers/dashboard-locale-fixture.ts`                                   |
| 2   | 言語の選び方（`output_locale`）を決め、設定と schema に足す     | DEV  | done | `cli:src/shared/output-locale.ts`、`cli:src/shared/specdojo-config.ts`、`cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml` |
| 3   | 言語ごとの文の表の仕組みを作る                                  | DEV  | done | `cli:src/shared/messages.ts`、`cli:tests/src/shared/message-catalogs.test.ts`                                                      |
| 4   | `cli:src/dashboard/` の日本語の文字列を表へ移し、英語の表を作る | DEV  | done | `cli:src/dashboard/messages/`                                                                                                      |
| 5   | 表へ移していない日本語の文字列を数え、戻ったら落ちる検査を作る  | DEV  | done | `cli:tools/check-japanese-literals.mjs`、`cli:tests/tools/check-japanese-literals.test.ts`                                         |
| 6   | 次の人の手順と、設定・コマンドの説明を書く                      | DEV  | done | `cli:CONTRIBUTING.md`、設定リファレンス、コマンドリファレンス                                                                      |

## 5. 対応結果

- 設定の最上位に `output_locale`（`ja`・`en`、既定は `ja`）を足した。`en` にすると、`dashboard build` が作る `dashboard.md`・`exec-records.md`・`catalog-scaffold.md` の固定の文が英語になる。
- 日本語の出力は、変える前の実装で作った期待値（項目のある project とない project の 3 文書ずつ）と 1 文字も変わらないことをテストで確かめた。英語の出力は、データを ASCII だけにした project で日本語が 1 文字も残らないことを確かめた。
- `dashboard` の内部の判別に使っていた日本語の値（昨日・本日・予定・未実行）は、文書に出ないため表に置かず、英語の識別子（`yesterday`・`today`・`scheduled`・`not-run`）に替えた。
- 読み戻し: `dashboard` が作る 3 つの文書の見出しや列の名前を読む所は、`cli:src/`・`cli:packages/docs-site/`・`vscode:src/` を検索した範囲ではなかった。英語で作った後に日本語で作り直しても、日本語の期待値と一致する。
- 次の人の手順（鍵の付け方、文の組み立て方、日付・数・一覧の区切り、読み戻しの扱い）は、`cli:CONTRIBUTING.md` の「CLI が作る文を言語ごとの表へ移す」に書いた。

### 5.1. 言語の選び方の比較（indie の確かめが要る）

| 論点                 | 案                                               | 判断     | 理由                                                                                                                       |
| -------------------- | ------------------------------------------------ | -------- | -------------------------------------------------------------------------------------------------------------------------- |
| 設定のキー           | `output_locale`（最上位）                        | **勧め** | `kata_locale` と対になり、kata の言語ではなく CLI が書き出すものの言語だと名前で分かる                                     |
| 設定のキー           | `locale`                                         | 不採用   | `kata_locale` も含めて全部を切り替えるように読める                                                                         |
| 設定のキー           | `cli_locale`                                     | 不採用   | 画面の表示だけに読め、project に残る文書の言語も変わることが伝わりにくい                                                   |
| 設定のキー           | `kata_locale` を兼用                             | 不採用   | kata だけを英語にしている今の利用者の出力が変わり、`kata_locale` の意味も変わる                                            |
| 置き場               | 最上位（リポジトリ全体）                         | **勧め** | `kata_locale` と同じ範囲で覚えやすい。project ごとの上書きは、要る人が出たときに互換を保って足せる                         |
| 置き場               | project ごと                                     | 今は不要 | 1 つのリポジトリで言語を分ける需要がまだない                                                                               |
| 環境変数・オプション | どちらも足さない                                 | **勧め** | 生成物は人・cron・agent が同じ場所へ作り直すため、起動した環境で言語が変わると文書の言語が混ざる。後から足すのは互換を保つ |
| 環境変数・オプション | `SPECDOJO_OUTPUT_LOCALE`・`--locale`             | 今は不要 | 一時的に試すときは便利だが、公開すると外せない                                                                             |
| 設定が無いとき       | `ja`                                             | **勧め** | 設定していない利用者の動きを変えない                                                                                       |
| 設定が無いとき       | `LANG` から推測、または `kata_locale` に合わせる | 不採用   | 今の利用者の出力が、更新しただけで英語に変わりうる                                                                         |

### 5.2. 外部の i18n のライブラリーの比較

| 案                          | 判断     | 理由                                                                                                                                                                   |
| --------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 足さない（TypeScript の表） | **採用** | 要るのは 2 言語の表・値の差し込み・単数と複数だけで、`cli:src/shared/messages.ts` の小さな関数と標準の `Intl.PluralRules` で足りる。鍵と値の誤りを型検査で見つけられる |
| i18next など                | 不採用   | 言語の自動判別・遅延読み込みなど使わない機能が多く、配布の依存が増える。鍵と値の型検査には別の設定か生成が要る                                                         |
| ICU MessageFormat           | 不採用   | 複雑な複数形や性の一致に強いが、日本語と英語では要らず、文の書き方が読みにくくなる                                                                                     |

### 5.3. 検査の範囲

- 鍵の抜けと余り、呼び出しで渡す値の抜けは型検査で見つける。訳文に差し込む値の違いは `cli:tests/src/shared/message-catalogs.test.ts` が、`messages/ja.ts` を持つすべての機能について見つける。
- 日本語の文字列の検査は、文字列・テンプレート・正規表現を数え、コメントと `messages/ja.ts` を除く。`MIGRATED_PATHS` に足したパスだけが失敗の対象で、今は `src/dashboard`。`npm run test:unit` の中で動く。agent への指示の文は、`EXEMPT_PATHS` か `i18n-exempt: <理由>` のコメントで外せる。

### 5.4. 申し送り

- indie が見る点: 「言語の選び方の比較」のキーの名前と、環境変数・オプションを足さない判断。
- `node tools/check-japanese-literals.mjs` を直接動かしてフォルダごとの件数を見ることは、executor の実行権限では確かめられなかった（数える関数は単体テストで確かめた）。確かめのときに cli のルートで流す。
- `init` は `output_locale` を質問も書き込みもしない。英語になる範囲がまだ `dashboard` だけのため、`docs`・`trace` などを移した後に決める。
- 文書サイトのサイドバーの表示名（`cli:packages/docs-site/` の「実行記録一覧」など）と、統括の dashboard（`cli:src/coordinator/dashboard.ts`）は、対象のフォルダの外のため日本語のまま残した。

### 5.5. CHANGELOG に書く事項

- 区分: 追加
- 文案: 設定の最上位に `output_locale`（experimental、`ja` か `en`、既定は `ja`）を足しました。`en` にすると、`specdojo build --only dashboard` が作るダッシュボード・実行記録一覧・未作成カタログの一覧の見出し・表の列・説明の文を英語で書きます。ほかの文は今は日本語のままです。`kata_locale` の意味と、設定していない場合の出力は変わりません（PJR-W0V1）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c0hh-i18n-cli-messages|PJR-C0HH]]（epic）
- [[prj-0001:pjr-brcg-english-edition-approach|PJR-BRCG]]（agent への指示の文を対象から外す根拠）
- [[prj-0001:pjr-91ds-i18n-trace|PJR-91DS]]・[[prj-0001:pjr-zprw-i18n-docs-pages|PJR-ZPRW]]（この仕組みを使う次の項目）
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]（`output_locale` の説明）
