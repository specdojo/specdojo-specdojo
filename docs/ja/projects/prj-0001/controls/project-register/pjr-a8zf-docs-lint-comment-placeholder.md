---
specdojo:
  id: prj-0001:pjr-a8zf-docs-lint-comment-placeholder
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-29T16:23:33Z"
---

# PJR-A8ZF docs-lint が、HTML コメントの中の山括弧の目印も誤りにする

## 1. 概要

表示されない HTML コメントの中に山括弧の目印を書いても、remark の検査が誤りにする。template の書く人への案内で起きる。

## 2. 入力

- 2026-12-30 に、prj-0003 の PJR-78T7 で `lint-fm-changed` が止まった。コメントの中の書き方を変えて通した。
- 検査は `cli:packages/docs-lint` にある。入れる版は 0.23.x。

## 3. 完了条件

- HTML コメントの中だけにある山括弧の目印を、誤りにしない。本文の目印は今までどおり誤りにする。
- 両方の場合のテストがある。複数行のコメントも含める。
- 変更履歴は書かず、「CHANGELOG に書く事項」に区分と文案を書く。検査とテストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                   | 担当 | 状態 | メモ |
| --- | ---------------------- | ---- | ---- | ---- |
| 1   | 検査を直してテストする | DEV  | open | -    |
| 2   | 差分を確かめる         | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
