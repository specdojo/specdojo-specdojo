---
specdojo:
  id: prj-0001:pjr-jn8f-drop-timeline-from-overview
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T03:26:09Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-7D61
  commit_type: docs
  commit_scope: product
---

# PJR-JN8F 全体概要の保管先から、旧来の timeline/ を外す

## 1. 概要

非推奨で互換用の読み取りだけが残る timeline/ を、Schedule の保管先として書いている記述を外す

## 2. 入力

- indie が 2026-12-25 に、この項目を進めることを承認した。変更は `cli` の feature ブランチに入れる
- PJR-7D61 の「CDFD との照合」の案 A（`cdfd-overview` の保管先から `timeline/` を外す）を採る

## 3. 完了条件

- `cdfd-overview` の「Schedule（track）」の保管先に、旧来の `timeline/` が無い。
- 同じ種類の記述（`timeline/` を今の保管先や正本とするもの）が、ほかの product 文書に残っていない。互換用の読み取りの説明と、派生情報としての timeline（集計の出力）は残す。
- `sysd-index` の未決事項の行を、決まった内容に合わせて直し、`_UNDECIDED_` を外す。
- 文書の `status`・実装・保護された設定・`CHANGELOG.md` は変えない。`index stale-translations` で古い翻訳が 0 件になる。
- 変えた範囲の整形・lint が通る。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の指摘: [[prj-0001:pjr-7d61-regrade-fix-round2]]
