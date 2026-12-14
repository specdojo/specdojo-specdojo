---
specdojo:
  id: prj-0001:pjr-dad0-attach-e2e-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-14T17:15:21Z"
  derived_from:
    - PJR-S7N9
  depends_on:
    - PJR-JXH1
---

# PJR-DAD0 orchestrator attach の register の変化の通知を実地で通して確かめる

## 1. 概要

attach で起動したオーケストレーターに、別の端末の起票・遷移・受信箱が 1 回の通知で届き、入力中・処理中・承認の確認の途中には入らないことを、claude・codex・opencode で確かめる

## 2. 入力

- PJR-9SCM の設計の「実装の分け方の案」の 4 段目。実機の TUI を人が見ながら行うため、オーケストレーターと利用者が一緒に行う（executor では流さない）
- PJR-481X・PJR-JXH1 で、画面の型は実機の録り（claude 2.1.341・codex 0.177.4・opencode 1.19.6）で確かめ済み。承認の確認と opencode の応答後は仮の型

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
