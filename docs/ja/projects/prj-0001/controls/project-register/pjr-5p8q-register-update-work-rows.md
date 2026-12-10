---
specdojo:
  id: prj-0001:pjr-5p8q-register-update-work-rows
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-10T21:59:21Z"
  due_on: "2026-12-17"
  commit_type: feat
  commit_scope: register
---

# PJR-5P8Q register update で作業内容の表の行と節の追記を扱えるようにする

## 1. 概要

オーケストレーターが awk・Python で作業内容の表の行や対応結果の追記を組み立てている手作業を、register update のオプション（--work-row・--work-add・--append-file など）へ移す

## 2. 入力

- 作業内容の表の状態は close の前の確かめが読むため、列の位置の決め打ちでなく見出しの名前で扱う
- 既存の --section・--section-file（節の丸ごとの差し替え）の動きは変えない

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
