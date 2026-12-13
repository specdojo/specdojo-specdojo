---
specdojo:
  id: prj-0001:pjr-zqb8-contract-based-testing-kata
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: epic
  track: kata-contract-testing
  item_status: open
  priority: high
  owner: BA
  registered_at: "2026-12-13T10:26:58Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-878A
---

# PJR-ZQB8 試験の型を Contract-Based Testing で組み直す

## 1. 概要

PJR-878A の決定に沿って、工程別の 13 種類の試験の型を、テスト方針・契約一覧・契約の整合性の確認・smoke・テストの実装の 5 種類ほどの型へ組み直す

## 2. 入力

- PJR-878A の決定（2026-12-13、indie 承認）: Contract-Based Testing を全体の名前にし、契約は Beugnard の 4 階層、受入はシナリオの契約のテスト、非機能はサービスの品質の契約、V 字モデルの対応表は作らず用語の対応だけ書く

## 3. 範囲（track と domain）

_TODO_: Frontmatter の `track` が担う範囲と対象 domain、対象外の境界を記載する。

## 4. 完了の判断の基準

- テスト方針・契約一覧・契約の整合性の確認・smoke・テストの実装の 5 種類の型について、rulebook・sample・recipe・template がそろっている。
- 型そのもの（rulebook と sample の組）を grade し、pass している。
- 参照元（成果物カタログ・track・型の一覧）が新しい型に合っている。
- 今の工程別の試験の型 13 種類が deprecated になっている。

## 5. 子項目

子 todo は `register add --type todo --from <epic-id>` で起票する。現在の一覧と状態は `register build` が生成する epic 別ビューで確認する。

## 6. 対応結果

_TODO_: 完了を判断した根拠と残課題を記載する。未完了の場合は `-` とする。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を文書 ID で記載する。
