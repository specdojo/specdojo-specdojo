---
specdojo:
  id: prj-0000:pjr-btam-prj-0001-prj-0002
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0000:pjr-index
  item_type: epic
  track: coordination
  item_status: open
  priority: high
  owner: PM
  registered_at: "2026-12-19T01:31:35Z"
  start_on: "2026-12-19"
  due_on: "2026-12-24"
  derived_from:
    - PJR-NMVA
---

# PJR-BTAM prj-0001 と prj-0002 の作業を、マイルストンに沿って計画して付与する

## 1. 概要

統括として、管理する project の open な項目を毎朝読んで実行計画の案を作り、承認された計画に autopilot を付与する。

## 2. 入力

- 設計の正本は cli の coordinator-orchestrator-guide。マイルストンは schedule/sch-milestones.yaml。

## 3. 範囲（track と domain）

`coordination` track。管理する project（prj-0001・prj-0002）の open な項目を読み、実行計画の案・承認の記録・autopilot の付与までを扱う。各 project の中の作業の実行と close は対象外。

## 4. 完了の判断の基準

- `schedule/sch-milestones.yaml` のマイルストンが完了し、計画の案と付与の routine が運用されていること。

## 5. 子項目

子 todo は `register add --type todo --from <epic-id>` で起票する。現在の一覧と状態は `register build` が生成する epic 別ビューで確認する。

## 6. 対応結果

-

## 7. 関連ドキュメント

- [[prj-0000:pjr-nmva-coordinator-setup]]
