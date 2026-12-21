---
specdojo:
  id: prj-0001:pjr-zprw-i18n-docs-pages
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-21T13:10:57Z"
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

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
