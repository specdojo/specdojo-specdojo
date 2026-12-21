---
specdojo:
  id: prj-0001:pjr-91ds-i18n-trace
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
  registered_at: "2026-12-21T13:12:50Z"
  completed_at: "2026-12-21T21:00:13Z"
  conclusion: trace specs の対応表と trace stale の朝報告を、設定の output_locale で英語でも作れるようにした。
  derived_from:
    - PJR-C0HH
  depends_on:
    - PJR-W0V1
---

# PJR-91DS trace の対応表と表示を英語でも作れるようにする

## 1. 概要

src/trace の固定の文を言語ごとの表へ移し、英語の設定で日本語の固定の文が残らないようにする

## 2. 入力

- indie の依頼（2026-12-21）: v0.20.0 の多言語化はまず CLI とする。specdojo-cli に統合ブランチ `feature/v0.20.0-i18n` を切り、0.19.x の直し（`develop`）と並行して進める
- 数えた結果（2026-12-21、`cli:src/`、コメントを除く）: 日本語の文字列は約 1,670 か所・118 ファイル。多くは CLI が作る文書と agent への指示の文。エラーの文は英語が約 1,430 か所、日本語が数か所。群ごとでは exec 376・test-docs 344・docs 222・schedule 121・grade 113・dashboard 110・trace 101

## 3. 完了条件

- `cli:src/trace/` の、利用者に見える日本語の固定の文を、土台の項目で作った表へ移し、英語の表を作る。
- 英語の設定で `trace specs` と、対応表を作るほかの `trace` のコマンドを流し、できた文書と画面の表示に日本語の固定の文が残らない（要求のデータの日本語は残ってよい）。
- 移し終えた `cli:src/trace/` を、日本語の固定の文の検査の対象に入れる。
- 日本語での出力は、変える前と 1 文字も変わらない。既定の言語は日本語のままとし、言語を設定していない利用者の動きを変えない。
- 英語は、用語集の `englishName` とすでにある英語の文書（`cli:docs/en`）の訳語にそろえる。ID・設定のキー・コマンド名・機械が読む目印は訳さない。
- 生成した文書を CLI が読み戻す所（見出しや表の列の名前で探す所）は、どちらの言語でも読める。片方の言語で作った文書を、もう片方の設定で読んでも壊れない。
- 作業の対象は統合ブランチ `feature/v0.20.0-i18n` とする。範囲の外のファイルの整理や、英語化に要らない書き換えはしない（`develop` の 0.19.x の直しとの衝突を避けるため）。
- 関係する説明の文書を直す。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                                                                     | 担当 | 状態 | メモ                                                                                    |
| --- | ------------------------------------------------------------------------ | ---- | ---- | --------------------------------------------------------------------------------------- |
| 1   | 変える前の実装で、日本語の出力の期待値を作る                             | DEV  | done | `cli:tests/src/trace/trace-locale.test.ts`、`cli:tests/fixtures/trace-locale/ja-*.snap` |
| 2   | `cli:src/trace/` の固定の文を表へ移し、英語の表を作る                    | DEV  | done | `cli:src/trace/messages/`                                                               |
| 3   | 設定の `output_locale` を `trace specs` と `trace stale --report` に渡す | DEV  | done | `cli:src/trace/command.ts`                                                              |
| 4   | 前の版の読み戻しを、どちらの言語でも読めるようにする                     | DEV  | done | `cli:src/trace/specs-handwritten.ts`                                                    |
| 5   | `cli:src/trace/` を日本語の固定の文の検査の対象に入れる                  | DEV  | done | `cli:tools/check-japanese-literals.mjs`                                                 |
| 6   | 設定とコマンドの説明を直す                                               | DEV  | done | 設定リファレンス、コマンドリファレンス（成果物と計画）                                  |

## 5. 対応結果

- 設定の `output_locale` を `en` にすると、`trace specs` が作る対応表と検査の表示、`trace stale --report` が書く朝報告の固定の文が英語になる。`trace stale`・`trace touched`・`trace confirm` の画面の表示は、もともとどの設定でも英語のため変えていない。
- 日本語の出力は、変える前の実装で作った期待値（対応表 3 通り、手書きの章の案内、朝報告 2 通り）と 1 文字も変わらないことをテストで確かめた。英語の出力は、データを ASCII だけにして日本語が 1 文字も残らないことを確かめた。
- 充足状況の内部の値は英語の識別子（`not-started`・`partial`・`satisfied`）に替え、文書に書く名前だけを表に置いた。日本語の文書に出る値は変わらない。
- 読み戻し: `trace specs` は、出力先の前の版に手書きの章が残っていないかを、設定の言語ではなく両方の言語の見出しと定型の文で確かめる。日本語で作った対応表を英語で、英語で作った対応表を日本語で作り直すテストを付けた。

### 5.1. 申し送り

- 以前の版が日本語だけで書いた章の見出しと表は、読み戻しの目印のため訳さず、`i18n-exempt` のコメントで検査から外した。英語の設定でも、手書きの章が残っているときの案内には、利用者が前の文書で探せるよう、書かれているとおりの日本語の見出しが引用符の中に出る。
- `trace specs` は、言語を選ぶために `.specdojo/specdojo.config.json` を読むようになった。ファイルが無ければ今までどおり日本語で動く。ファイルの内容が不正なときは、ほかのコマンドと同じくエラーで止まる。
- 生成した対応表は、どちらの言語でも日本語の `trc-requirements-to-specs-rulebook` を指す。rulebook の英語版はこの項目の範囲の外。
- 要求→テストの対応表（`cli:src/test-docs/`）は対象のフォルダの外のため、日本語のまま残した。

### 5.2. CHANGELOG に書く事項

- 区分: 追加
- 文案: 設定の `output_locale` を `en` にすると、`specdojo trace specs` が作る要求→仕様の対応表と検査の表示、`specdojo trace stale --report` が書く朝報告も英語で書きます。設定していない場合の出力は変わりません（PJR-91DS）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c0hh-i18n-cli-messages|PJR-C0HH]]（epic）
- [[prj-0001:pjr-w0v1-i18n-message-catalog-dashboard|PJR-W0V1]]（文の表と言語の選び方の土台）
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]（`output_locale` の説明）
- [[specdojo:command-reference-deliverables|CLIコマンドリファレンス（成果物と計画）]]（`trace` の説明）
