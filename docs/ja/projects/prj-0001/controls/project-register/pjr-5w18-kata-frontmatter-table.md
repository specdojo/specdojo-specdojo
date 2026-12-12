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

# PJR-5W18 rulebook の章の形と名前をそろえる（Frontmatter の表・禁止事項の表・章の名前）

## 1. 概要

rulebook ごとにまちまちな推奨 Frontmatter 項目の章（型に固有の項目だけの表へ）・禁止事項の章（禁止事項・理由の表へ）・章の名前（本文要件・位置づけへ）を、1 件の rulebook につき一度の書き換えでそろえる

## 2. 入力

- 2026-12-12 の集計: rulebook 115 件のうち推奨 Frontmatter 項目は箇条書き 68・表 13・文だけ 23・章なし 11、章の名前は 5 種類
- 2026-12-12 の集計: 禁止事項は表 79・箇条書き 32 で、表の 1 列目の見出しが 5 種類。本文構成（標準テンプレ）が 20 件、位置づけ（他ドキュメントとの関係）が 7 件
- indie の判断（2026-12-12）: Frontmatter は型に固有の項目だけの表とし、禁止事項と章の名前も同じ epic で直す。独立 YAML の型は固有の必須キーを表に入れる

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
