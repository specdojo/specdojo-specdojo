---
specdojo:
  id: prj-0001:pjr-pfc7-coordinator-orchestrator-design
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
  registered_at: "2026-12-13T11:44:32Z"
  due_on: "2026-12-16"
  derived_from:
    - PJR-FRTY
---

# PJR-PFC7 統括オーケストレーターの設計を決める

## 1. 概要

PJR-M9H2 の決定に沿って、統括オーケストレーターのコマンド・実行計画と承認の記録・承認つきの autopilot の付与・統括の project の設定・新しいリポジトリへの移し方を設計の文書にまとめ、子の todo の分け方を決める

## 2. 入力

- PJR-M9H2 の決定（2026-12-13、indie 承認）: ① 計画の一括承認。許す操作は読む・計画の案・承認された項目への autopilot（承認の記録への参照が必須）・起票・催促。close・reject・defer・承認の無い autopilot・成果物と src の変更・push・リリースは許さない。上限は 1 日 10 件・project ごとに同時 2 件。予約名 coordinator-orchestrator。置き場は specdojo-specdojo の prj-0000 で、新しいリポジトリへ移せる設計
- 9C2B の決定: 統括の管理の置き場は登録簿に新しい種類を足さず、統括用の project の epic・schedule（sch-milestones.yaml）・project をまたぐ todo で組む。既存の種類で表せないものが出たら、種類を足す decision を起票する
- 使える既存の仕組み: `external_projects` と project をまたぐ起票（`origin_project`・`origin_repository`）、受信箱と doctor の受信箱の行（5425）、autopilot と夜間の routine rtn-night-approved-register、epic の子の一覧 pjr-epic-items.md、dashboard、project move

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
