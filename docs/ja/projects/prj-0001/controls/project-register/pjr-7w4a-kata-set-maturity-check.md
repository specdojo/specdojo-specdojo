---
specdojo:
  id: prj-0001:pjr-7w4a-kata-set-maturity-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  owner: DEV
  registered_at: "2026-12-20T01:14:28Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-MDBW
---

# PJR-7W4A ready の rulebook が ready でない型を引くことを検査で知らせる

## 1. 概要

rulebook の recipe・sample・template の欄が指す型の status を照らし、ready の rulebook が draft などの型を引く組を検査で知らせる。既存の check:kata-column などの検査に足すか、別にするかを決めて実装する。

## 2. 入力

- 入力元: indie が ChatGPT に文書サイト（<https://docs.specdojo.org/ja/specdojo>）を見せて得たレビュー（specdojo-kata-review-2026-12-20.md、cli develop 1b8c55b 時点）。オーケストレーターが実物と照らして対応要否を決めた（2026-12-20）。
- 警告か失敗かは executor が案を出し、理由を対応結果に書く。今の該当は 4 組（ifx-file・pm-members・tsd・tsd-index）。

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
