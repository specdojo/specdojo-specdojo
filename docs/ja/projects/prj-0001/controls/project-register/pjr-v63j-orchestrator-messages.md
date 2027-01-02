---
specdojo:
  id: prj-0001:pjr-v63j-orchestrator-messages
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: epic
  track: orchestrator-messages
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2027-01-02T04:24:12Z"
  derived_from:
    - PJR-69MN
---

# PJR-V63J 統括と個別のオーケストレーターの伝言の仕組みを作る

## 1. 概要

CLI を問わず、統括と個別が手元の受信箱で問いと答えをやり取りできるようにする。0.25.0 の試験的な機能で、既定は切る

## 2. 範囲（track と domain）

_TODO_: Frontmatter の `track` が担う範囲と対象 domain、対象外の境界を記載する。

## 3. 完了の判断の基準

- _TODO_: 子項目と schedule を確認して、人が完了を判断できる基準を記載する。

## 4. 子項目

子 todo は `register add --type todo --from <epic-id>` で起票する。現在の一覧と状態は `register build` が生成する epic 別ビューで確認する。

## 5. 対応結果

_TODO_: 完了を判断した根拠と残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を文書 ID で記載する。
