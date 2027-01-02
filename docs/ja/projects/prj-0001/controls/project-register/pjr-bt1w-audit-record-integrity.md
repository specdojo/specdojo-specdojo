---
specdojo:
  id: prj-0001:pjr-bt1w-audit-record-integrity
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T02:26:42Z"
  derived_from:
    - PJR-R1YT
---

# PJR-BT1W 記録を通さない書き換えと、記録の欠落を見つける検査を足す

## 1. 概要

前回のリリースなどの基準の commit と今の内容を Git で比べ、個票と event の書き換え・削除、記録の無い変更を示す。SAC-INT-07 と SAC-INT-08 を判定できるようにする

## 2. 入力

- 要件: nfr-integrity の nfr-int-007・nfr-int-008 と、受入条件 SAC-INT-07・SAC-INT-08（A〜F の 6 ケース）
- 決定: PJR-R1YT の「回答・結論」。個票は Git の履歴、タスクは run の段の記録と result と照合する
- 改ざんに数えないもの: CLI が行う記録の移行、ID の付け替え、同期での event の並べ直し（nfr-int-008）
- nfr と sac の文の直しは別の項目が行う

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
