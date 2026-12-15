---
specdojo:
  id: prj-0001:pjr-b4bp-release-v0-18-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-15T11:48:40Z"
  due_on: "2026-12-15"
---

# PJR-B4BP 0.18.0 をリリースする

## 1. 概要

統括オーケストレーター・orchestrator attach（experimental）・Contract-Based Testing の型を含む 0.18.0 を、skill prj-0001-release の手順で公開する

## 2. 入力

- 2026-12-15、indie の判断: それなりに安定していれば新しい版をリリースし、試しながら使う。K-01・K-02 は待たずに出す（結果として K-03〜K-09 も含む）

## 3. 完了条件

- skill `prj-0001-release` の手順で 0.18.0 を準備している: CHANGELOG の 0.18.0 の節（0.17.1 の後に close した 53 件の「CHANGELOG に書く事項」と Unreleased の行を取り込み）、版の更新、`npm run check:release` と `npm audit --omit=dev --audit-level=high` の通過、`npm pack` の tarball での導入の確認、develop への取り込みと push、PR の本文ファイル。
- 利用者が `node tools/release/publish.mjs --version 0.18.0 --body <PR本文ファイル>` で PR・merge・タグ・公開の workflow を流し、npm stage を 2FA で承認する。
- 公開の後、npm から入れた 0.18.0 で `doctor`・`orchestrator attach`・`register changes` を確かめ、結果を対応結果に書く。WSL の導入確認は利用者が行えるときに行い、行わなければその旨を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
