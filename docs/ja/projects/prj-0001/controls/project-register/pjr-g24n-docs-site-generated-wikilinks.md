---
specdojo:
  id: prj-0001:pjr-g24n-docs-site-generated-wikilinks
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-09T22:27:50Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-S3PZ
---

# PJR-G24N 文書サイトのビルドで project の生成物への wikilink を解決する

## 1. 概要

specdojo-cli の deploy.yml は specdojo-specdojo を clone するだけで生成物を作らないため、git の管理外の generated の文書（pjr-index・pm-decision-log・pm-risk-register・pm-roles など）と成果物カタログの YAML の表示のページへの wikilink 32 件が解決されずに公開される。clone の中で生成物を作ってからサイトを組み立てる

## 2. 入力

- 2026-12-10 の deploy（cli の run 48417994004、deploy.yml の直し 1bbacf2 の後）で、prj-0001 への unresolved wikilink は stable・next とも 170・184 件から 32 件に減った。残りは generated の生成物 20 件（pm-decision-log 6・pjr-index 6・pm-risk-register 4・pm-roles 2・pm-issue-log 2 など）と `dct-*.yaml` の 12 件（dct-operations・dct-non-functional-requirements・dct-business-model-bps・dct-architecture など）
- 原因: `docs/**/generated/*` は specdojo-specdojo の .gitignore で除外され、clone には無い
- 直し方の案: deploy.yml で specdojo-specdojo の clone に依存を入れ（npm ci）、specdojo build などで生成物を作ってから stable・next を組み立てる。deploy の時間が数分延びることは利用者が了承した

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
