---
specdojo:
  id: prj-0001:pjr-zprw-i18n-docs-pages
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
  registered_at: "2026-12-21T13:10:57Z"
  completed_at: "2026-12-21T21:38:38Z"
  conclusion: YAML の成果物の表示ページを、設定の output_locale で英語でも作れるようにした。
  derived_from:
    - PJR-C0HH
  depends_on:
    - PJR-W0V1
---

# PJR-ZPRW YAML の成果物の表示のページを英語でも作れるようにする

## 1. 概要

src/docs の固定の文を言語ごとの表へ移し、英語の設定で日本語の固定の文が残らないようにする

## 2. 入力

- indie の依頼（2026-12-21）: v0.20.0 の多言語化はまず CLI とする。specdojo-cli に統合ブランチ `feature/v0.20.0-i18n` を切り、0.19.x の直し（`develop`）と並行して進める
- 数えた結果（2026-12-21、`cli:src/`、コメントを除く）: 日本語の文字列は約 1,670 か所・118 ファイル。多くは CLI が作る文書と agent への指示の文。エラーの文は英語が約 1,430 か所、日本語が数か所。群ごとでは exec 376・test-docs 344・docs 222・schedule 121・grade 113・dashboard 110・trace 101

## 3. 完了条件

- `cli:src/docs/`（YAML の成果物から作る表示のページなど）の、利用者に見える日本語の固定の文を、土台の項目で作った表へ移し、英語の表を作る。
- 英語の設定で `yaml-pages build` を流し、できたページの見出し・表の列・説明に日本語の固定の文が残らない（成果物のデータの日本語は残ってよい）。日本語と英語の両方で、文書サイトの組み立てとリンクの解決が通る。
- 移し終えた `cli:src/docs/` を、日本語の固定の文の検査の対象に入れる。
- 日本語での出力は、変える前と 1 文字も変わらない。既定の言語は日本語のままとし、言語を設定していない利用者の動きを変えない。
- 英語は、用語集の `englishName` とすでにある英語の文書（`cli:docs/en`）の訳語にそろえる。ID・設定のキー・コマンド名・機械が読む目印は訳さない。
- 生成した文書を CLI が読み戻す所（見出しや表の列の名前で探す所）は、どちらの言語でも読める。片方の言語で作った文書を、もう片方の設定で読んでも壊れない。
- 作業の対象は統合ブランチ `feature/v0.20.0-i18n` とする。範囲の外のファイルの整理や、英語化に要らない書き換えはしない（`develop` の 0.19.x の直しとの衝突を避けるため）。
- 関係する説明の文書を直す。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業                                                                             | 担当 | 状態 | メモ                                                                                                   |
| --- | -------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------ |
| 1   | 変える前の実装で、日本語の出力の期待値を作る                                     | DEV  | done | `cli:tests/src/docs/yaml-pages-locale.test.ts`、`cli:tests/fixtures/yaml-pages-locale/ja.snap`         |
| 2   | `cli:src/docs/` の固定の文を表へ移し、英語の表を作る                             | DEV  | done | `cli:src/docs/messages/`                                                                               |
| 3   | 設定の `output_locale` を `yaml-pages build` に渡す                              | DEV  | done | `cli:src/docs/yaml-pages-command.ts`                                                                   |
| 4   | 生成したページと成果物リファレンスの読み戻しを、どちらの言語でも読めるようにする | DEV  | done | `cli:packages/docs-site/.vitepress/yaml-viewer-page.ts`、`cli:src/docs/deliverables-reference-kata.ts` |
| 5   | `cli:src/docs/` を日本語の固定の文の検査の対象に入れる                           | DEV  | done | `cli:tools/check-japanese-literals.mjs`                                                                |
| 6   | 設定とコマンドの説明を直す                                                       | DEV  | done | 設定リファレンス、コマンドリファレンス（成果物と計画）                                                 |
| 7   | 確かめに使った一時ファイルを消す                                                 | DEV  | done | オーケストレーターが消し、executor が残っていないことを確かめた                                        |

## 5. 対応結果

- 設定の `output_locale` を `en` にすると、`build --only yaml-pages` が作る表示ページの見出し・表の列・注記が英語になる。設定していない場合は日本語のままで、`kata_locale` には影響されない。
- 日本語の出力は、変える前の実装の出力と 1 文字も変わらない。`cli` と project のリポジトリの `docs/` と cli のテスト用の YAML で、表示ページと成果物カタログの表示を比べて確かめた。
- 英語の出力は、データを ASCII だけにした 15 種類の YAML で、日本語が 1 文字も残らないことをテストで確かめた。
- 文書サイトは、同梱の型と YAML 20 件を載せた小さな構成で日英それぞれ組み立て、成功した。ページへの wikilink と、連携の一覧のページ内リンクが両方の言語で解決した。
- 読み戻し: 文書サイトは表示ページを日本語の注記の文で見分けていたため、どの言語でも同じ生成の目印で見分ける形に替えた。成果物リファレンスの型の列は、文書の見出しに書かれた言語で読み書きする。

### 5.1. 申し送り

- 英語のページで成果物カタログの分割ファイルをサイドバーから外すには、この変更を含む `@specdojo/docs-site` の公開も要る。
- `catalog build` が作る成果物カタログの表示は `cli:src/catalog/` にあり、この項目の範囲の外のため日本語のまま残した。表の文は `cli:src/docs/messages/` にあり、`cli:src/catalog/build-render.ts` で言語を渡せば英語になる。
- `cli` のリポジトリ全体の文書サイトの組み立ては流していない。

### 5.2. CHANGELOG に書く事項

- 区分: 追加
- 文案: 設定の `output_locale` を `en` にすると、`specdojo build --only yaml-pages` が作る YAML の表示ページの見出し・表の列・注記も英語で書きます。設定していない場合の出力は変わりません（PJR-ZPRW）。
- 区分: 修正（`@specdojo/docs-site`）
- 文案: 成果物カタログの分割ファイルの表示ページを、ページの言語によらずサイドバーの一覧から外します（PJR-ZPRW）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c0hh-i18n-cli-messages|PJR-C0HH]]（epic）
- [[prj-0001:pjr-w0v1-i18n-message-catalog-dashboard|PJR-W0V1]]（文の表と言語の選び方の土台）
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]（`output_locale` の説明）
- [[specdojo:command-reference-deliverables|CLIコマンドリファレンス（成果物と計画）]]（`build` の説明）
