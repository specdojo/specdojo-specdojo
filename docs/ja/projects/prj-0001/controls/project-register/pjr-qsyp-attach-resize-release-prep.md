---
specdojo:
  id: prj-0001:pjr-qsyp-attach-resize-release-prep
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-15T10:27:24Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-DAD0
---

# PJR-QSYP orchestrator attach で端末の大きさの変更を Windows でも受け、リリースの準備をする

## 1. 概要

attach が標準出力の resize でも大きさの変更を受けるようにし、消してから通知までの 34 秒の原因を確かめ、attach を experimental にして CHANGELOG に足す

## 2. 入力

- 2026-12-15、indie の依頼。Windows では SIGWINCH が限られた場面でしか届かず、TUI の表示の幅が追従しないおそれがある（オーケストレーターの調べ）
- indie の考え: それなりに安定していれば新しい版をリリースし、試しながら使う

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
