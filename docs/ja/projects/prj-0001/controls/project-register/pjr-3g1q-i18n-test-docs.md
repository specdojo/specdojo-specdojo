---
specdojo:
  id: prj-0001:pjr-3g1q-i18n-test-docs
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-21T21:39:30Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T22:08:31Z"
  conclusion: test-docs が作るレポート・文書と画面の診断を、設定の output_locale で英語でも作れるようにした。
  derived_from:
    - PJR-C0HH
---

# PJR-3G1Q 要求とテストの対応表と CBT の記録を英語でも作れるようにする

## 1. 概要

test-docs が作る文書と表示の固定の文を言語ごとの表へ分け、設定で英語を選べるようにする

## 2. 入力

- 言語の設定の名前は PJR-E83H で確認中。決まるまでは今の `output_locale` を使う
- 英語版の第 1 段（PJR-C0HH）の子項目。PJR-W0V1・PJR-91DS・PJR-ZPRW と同じ進め方とする

## 3. 完了条件

- `cli:src/test-docs/`（要求とテストの対応表、CBT の契約と実行の記録など）の、利用者に見える日本語の固定の文を、土台の項目（PJR-W0V1）で作った表へ移し、英語の表を作る。
- 英語の設定で、`cli:src/test-docs/` が文書や表示を作るコマンドを流し、できた文書と画面の表示・エラーに日本語の固定の文が残らない（要求やテストのデータの日本語は残ってよい）。
- 移し終えた `cli:src/test-docs/` を、日本語の固定の文の検査の対象に入れる。
- 日本語での出力は、変える前と 1 文字も変わらない。既定の言語は日本語のままとし、言語を設定していない利用者の動きを変えない。
- 英語は、用語集の `englishName` とすでにある英語の文書（`cli:docs/en`）の訳語にそろえる。ID・設定のキー・コマンド名・機械が読む目印は訳さない。
- 生成した文書を CLI が読み戻す所（見出しや表の列の名前で探す所）は、どちらの言語でも読める。片方の言語で作った文書を、もう片方の設定で読んでも壊れない。
- 作業の対象は統合ブランチ `feature/v0.20.0-i18n` とする。範囲の外のファイルの整理や、英語化に要らない書き換えはしない（`develop` の 0.19.x の直しとの衝突を避けるため）。
- 関係する説明の文書を直す。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                                                         | 担当 | 状態 | メモ                                                                                                |
| --- | ------------------------------------------------------------ | ---- | ---- | --------------------------------------------------------------------------------------------------- |
| 1   | 変える前の実装で、日本語の出力の期待値を作る                 | DEV  | done | `cli:tests/src/test-docs/test-docs-locale.test.ts`、`cli:tests/fixtures/test-docs-locale/ja-*.snap` |
| 2   | `cli:src/test-docs/` の固定の文を表へ移し、英語の表を作る    | DEV  | done | `cli:src/test-docs/messages/`                                                                       |
| 3   | 設定の `output_locale` を `test-docs generate` に渡す        | DEV  | done | `cli:src/test-docs/command.ts`                                                                      |
| 4   | 人が書く表と前の版の文書を、どちらの言語でも読めるようにする | DEV  | done | `cli:src/test-docs/cbt/table.ts`・`cli:src/test-docs/cbt/stage.ts`・`cli:src/test-docs/render.ts`   |
| 5   | JSON の schema に、英語の契約一覧の値を足す                  | DEV  | done | `cli:docs/specdojo/schemas/v1/cbt-report.schema.yaml`                                               |
| 6   | `cli:src/test-docs/` を日本語の固定の文の検査の対象に入れる  | DEV  | done | `cli:tools/check-japanese-literals.mjs`                                                             |
| 7   | 設定とコマンドの説明を直す                                   | DEV  | done | 設定リファレンス、コマンドリファレンス（成果物と計画）                                              |

## 5. 対応結果

- 設定の `output_locale` を `en` にすると、`test-docs generate` が作る派生レポート（`cbt-report.md`）と、旧形式の設定で作る対象別の文書・トレースの表、画面の診断とエラーの固定の文が英語になる。`test-docs collect`・`test-docs stamp` の表示は、もともとどの設定でも英語のため変えていない。
- 日本語の出力は、変える前の実装で作った期待値（派生レポート 3 通り、CBT の誤り 27 通り、旧形式の文書 3 通りと誤り 1 通り）と 1 文字も変わらないことをテストで確かめた。英語の出力は、データを ASCII だけにして日本語が 1 文字も残らないことを同じ入力で確かめた。
- 読み戻し: 契約一覧・道筋の表・母集団の表・旧形式の対象の表・自動化しないケースの表は、設定によらず日本語と英語のどちらの名前でも読む。日本語の名前を先に探すため、今までの文書の読み方は変わらない。日本語の文書を英語の設定で、英語の文書を日本語の設定で読んだレポートが、設定と同じ言語の文書から作ったものと一致するテストを付けた。
- 旧形式の文書は、片方の言語で作った後にもう片方の言語で作り直せる。手で書いた章と表は訳さず、そのまま引き継ぐ。

### 5.1. 申し送り

- 言語の設定の名前は PJR-E83H の確認が終わるまで `output_locale` のままとした。
- `test-docs generate` は、言語を選ぶために `.specdojo/specdojo.config.json` を読むようになった。ファイルが無ければ今までどおり日本語で動く。ファイルの内容が不正なときはエラーで止まる（終了コードは旧形式の設定で 1、`kind: cbt-report` で 2）。
- `cbt-report.json` の `side`・`layer`・`stage` は、契約一覧と設定ファイルに書いたとおりの言語の値を残す。英語の契約一覧では英語の値が入るため、schema の `side`・`layer` の値を足した。日本語の契約一覧から作る JSON の値は変わらない。
- `Smoke tests` と `Scenario contract tests` は、日本語の設定でも決まった段の名前として読む。この英語の名前を、自由に決めた段の名前として使っていた場合は扱いが変わる。
- 要求文書の要約の列は、今までどおり日本語の列の名前（`条件`・`内容` など）で探す。英語の表では、項目 ID でない最初のセルを要約にする。英語の列の名前を足すと、言語を設定していない利用者の出力が変わりうるため足していない。
- 生成した旧形式の文書は、どちらの言語でも同じ ID の rulebook を指す。rulebook と CBT の文書の型の英語版はこの項目の範囲の外。

### 5.2. CHANGELOG に書く事項

- 区分: 追加
- 文案: 設定の `output_locale` を `en` にすると、`specdojo test-docs generate` が作るレポート・文書と、画面の診断・エラーも英語で書きます。契約一覧と導通テストの道筋の表は、設定によらず英語の節・列・値の名前でも書けます。`cbt-report.json` の `side` と `layer` は、英語の契約一覧では英語の値になります。設定していない場合の出力は変わりません（PJR-3G1Q）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c0hh-i18n-cli-messages|PJR-C0HH]]（epic）
- [[prj-0001:pjr-w0v1-i18n-message-catalog-dashboard|PJR-W0V1]]（文の表と言語の選び方の土台）
- [[prj-0001:pjr-91ds-i18n-trace|PJR-91DS]]（同じ進め方の先行項目）
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]（`output_locale` の説明）
- [[specdojo:command-reference-deliverables|CLIコマンドリファレンス（成果物と計画）]]（`test-docs` の説明）
