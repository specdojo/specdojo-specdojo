---
specdojo:
  id: prj-0001:pjr-7mzc-nfr-verify-cbt
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: BA
  registered_at: "2026-12-13T23:06:39Z"
  derived_from:
    - PJR-KV9V
---

# PJR-7MZC nfr の rulebook と sample の検証先を、総合テスト（stc）から Contract-Based Testing の型へ切り替えるかを決めて直す

## 1. 概要

nfr の 8 種類の rulebook と sample が検証先として deprecated の stc-* を指している。サービスの品質の契約として cbt-contracts の行へ切り替える案を出し、決めて直す

## 2. 入力

- PJR-KV9V の残課題（2026-12-14）。PJR-878A で非機能はサービスの品質の契約と決めた

## 3. 完了条件

- 方針は PJR-878A の決定（非機能はサービスの品質の契約）に従う。nfr の 8 種類の rulebook と sample（`nfr-index` を含む、cli の `docs/ja/specdojo/rulebooks/nfr-*.md`・`docs/ja/specdojo/samples/nfr-*.md`）で、検証先として deprecated の総合テスト（`stc`・`stc-index`）を指す記述を、cbt-contracts の契約一覧の「サービスの品質」の行と、その行を確かめるテスト（cbt-test-code）へ切り替えている。
- sample の検証先の例が、cbt-contracts の sample の「サービスの品質」の節の行と矛盾しない。新しい契約の ID を作るときは、cbt-contracts の rulebook の ID の書き方に従う。
- 切り替えの後、nfr の rulebook・sample に deprecated の試験の型（`stc`・`stc-index`・`atc`・`itc`・`utc`・`etc`・`tsp-index` とその index）への参照が残っていない（`grep` の結果を対応結果に書く）。
- nfr の rulebook の判断の基準（何を非機能の要求として書くか）は変えない。検証先の記述の切り替えに限る。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。
- 型の grade は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
