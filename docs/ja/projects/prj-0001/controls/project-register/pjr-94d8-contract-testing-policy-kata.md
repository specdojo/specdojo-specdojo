---
specdojo:
  id: prj-0001:pjr-94d8-contract-testing-policy-kata
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: BA
  registered_at: "2026-12-13T10:29:03Z"
  due_on: "2026-12-16"
  derived_from:
    - PJR-ZQB8
---

# PJR-94D8 Contract-Based Testing のテスト方針の型（rulebook・sample）を作る

## 1. 概要

PJR-878A の決定に沿って、試験の型の土台になるテスト方針の rulebook と sample を作り、Contract-Based Testing の定義・既存の用語と出典・契約の 4 階層・段の順を固める

## 2. 入力

- PJR-878A の決定（2026-12-13、indie 承認）に従う: Contract-Based Testing を全体の名前にする（確立した 1 つの方法論ではないことを書く）。契約は Beugnard ほかの 4 階層（構文・振る舞い・同期・サービスの品質）。受入はシナリオの契約のテスト（ATDD・BDD、Specification by Example）で、契約そのものの妥当性は人が確かめる。非機能はサービスの品質の契約。探索的テストは契約の書き足しにつなげる。V 字モデルの対応表は作らず用語の対応だけ書く
- 利用者の方針（2026-12-13、indie）: 独自の概念は極力作らない。下位の用語は新しく作らず、既存の用語に出典を付ける。自動テスト（vitest）を前提に、コンパクトで分かりやすくする
- 作る場所: cli リポジトリの feature/kata。今の工程別の 13 種類の型は、この項目では変えない（deprecated にするのは PJR-ZQB8 の後の段）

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
