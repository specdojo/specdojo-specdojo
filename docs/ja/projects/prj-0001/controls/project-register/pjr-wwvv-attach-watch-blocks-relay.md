---
specdojo:
  id: prj-0001:pjr-wwvv-attach-watch-blocks-relay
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
  registered_at: "2026-12-16T11:32:05Z"
  due_on: null
  derived_from:
    - PJR-DAD0
  commit_type: fix
  commit_scope: orchestrator
---

# PJR-WWVV orchestrator attach の監視が、登録簿の大きい project で入力と画面の中継を止める不具合を直す

## 1. 概要

attach が 30 秒ごとの register の確認を中継と同じ流れで行うため、登録簿の大きい prj-0001 では確認のたびに約 35 秒、入力とスクロールが止まる。確認を別に動かし、変わった記録だけを読む

## 2. 入力

- 2026-12-16 に利用者が、prj-0001 の orch:opus:attach で文字入力とスクロールが非常に遅く、prj-0002 ではそれほどでもないと報告した
- オーケストレーターの実測（0.18.0、未読の変化 117 件）: 1 回の確認が prj-0001 で 35〜37 秒、prj-0002 で約 0.3 秒。間隔は 30 秒で、確認は同期の処理のため、その間は中継が止まる。既読にすると約 33 ミリ秒になった
- prj-0001 の登録簿は個票 1,669 件・event のファイル 1,669 件で、ref が 3 つあり、うち 2 つは同じ commit を指す。今の作りは、ref の commit が 1 つでも変わると、全 ref の全部を読み直す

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
