---
specdojo:
  id: prj-0001:pjr-zprw-i18n-docs-pages
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-21T13:10:57Z"
  block_reason: "executor rate limit reached; rate limit fallback: opus-executor -> sonnet-executor at 2026-12-21T15:37:52.369Z"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
