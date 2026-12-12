---
specdojo:
  id: prj-0001:pjr-5w18-kata-frontmatter-table
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: epic
  track: kata-frontmatter-table
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-12T14:59:58Z"
---

# PJR-5W18 rulebook の推奨 Frontmatter 項目を、型に固有の項目だけの表にそろえる

## 1. 概要

rulebook ごとに箇条書き・表・文・章なしとまちまちな推奨 Frontmatter 項目の章を、項目・値・必須・説明の列で型に固有の項目だけを載せる表にそろえる。共通の項目は標準への参照にする

## 2. 入力

- 2026-12-12 の集計: rulebook 115 件のうち箇条書き 68・表 13・文だけ 23・章なし 11。章の名前も 5 種類ある
- indie の判断（2026-12-12）: 案 3（型に固有の項目だけの表）とし、epic と子の todo で流す。独立 YAML の型は固有の必須キーを表に入れる今の形を残す

## 3. 範囲（track と domain）

_TODO_: Frontmatter の `track` が担う範囲と対象 domain、対象外の境界を記載する。

## 4. 完了の判断の基準

- _TODO_: 子項目と schedule を確認して、人が完了を判断できる基準を記載する。

## 5. 子項目

子 todo は `register add --type todo --from <epic-id>` で起票する。現在の一覧と状態は `register build` が生成する epic 別ビューで確認する。

## 6. 対応結果

_TODO_: 完了を判断した根拠と残課題を記載する。未完了の場合は `-` とする。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を文書 ID で記載する。
