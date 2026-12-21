---
specdojo:
  id: prj-0001:pjr-f1wq-attach-limit-screen-record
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
  registered_at: "2026-12-21T22:17:28Z"
  due_on: "2026-12-26"
---

# PJR-F1WQ 利用上限で再開の合図を入れなかった理由を、attach の状態ファイルに残す

## 1. 概要

上限の表示・リセットの時刻・合図を入れなかった理由と、型で読めなかった上限らしい画面の行を記録し、再開しなかった原因を後から特定できるようにする

## 2. 入力

- 2026-12-22 0:27 に上限に達した後、5:58 に indie が入力するまで、attach は再開の合図を入れなかった（最後の注入は 2026-12-20）。原因の候補は、リセットが 24 時間より先だったこと、上限の画面の型が実機で確かめられていないこと（attach-limit.ts の `_ASSUMPTION_`）
- indie の依頼（2026-12-22）: 担当 DEV、期限 12/26 で起票して進める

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
