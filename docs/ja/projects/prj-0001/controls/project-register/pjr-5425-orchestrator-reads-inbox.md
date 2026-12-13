---
specdojo:
  id: prj-0001:pjr-5425-orchestrator-reads-inbox
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-13T10:44:39Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-9C2B
---

# PJR-5425 オーケストレーターがセッションの始めと作業の区切りに受信箱を読む

## 1. 概要

よその project から来た項目に、仕分けの routine を起こさずに気づけるよう、doctor が受信箱の件数を出し、オーケストレーターがセッションの始めと作業の区切りに受信箱を読む

## 2. 入力

- 利用者の判断（2026-12-13、indie）: 仕分けの routine は要らない。オーケストレーターが動くときに受信箱を読めばよい。仕分けで許すのは question・handoff の起票と優先度の案だけで、実行の判断はセッションで行うため
- H9JD で作った register triage・orchestrator inbox-triage・routine の雛形 rtn-orchestrator-inbox-triage は消さずに残し、人がしばらく開かない project 向けの任意のものとして位置づける
- 長いセッション（何日も続くもの）で途中に届いた項目を見落とさないよう、作業の区切り（項目の close、run の終わりなど）にも受信箱の件数を見る。ERGC と同じく 0.18.0 に入れる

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
