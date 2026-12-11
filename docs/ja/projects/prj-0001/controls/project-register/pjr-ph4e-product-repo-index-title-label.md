---
specdojo:
  id: prj-0001:pjr-ph4e-product-repo-index-title-label
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  owner: DEV
  registered_at: "2026-12-11T12:58:30Z"
  derived_from:
    - PJR-2TQS
  commit_type: fix
  commit_scope: docs-site
---

# PJR-PH4E 取り込んだ製品の入口のページの見出しをサイドバーの区画の名前に揃える

## 1. 概要

docs.specdojo.org の LP の入口のページの見出しが「プロダクト: specdojo-lp」で、サイドバーの区画「プロダクト: lp」と揃っていない。SPECDOJO_DOCS_PRODUCT_REPOS の label を見出しにも使う

## 2. 入力

- 2026-12-11 の /next/ で確かめた: /next/ja/product/specdojo-lp/ の H1 は「プロダクト: specdojo-lp」、サイドバーは「プロダクト: lp」（label は deploy.yml の `SPECDOJO_DOCS_PRODUCT_REPOS` で lp）
- label を設定しないときは今までどおりリポジトリ名を使う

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
