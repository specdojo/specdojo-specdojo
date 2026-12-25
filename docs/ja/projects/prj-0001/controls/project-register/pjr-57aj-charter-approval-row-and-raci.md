---
specdojo:
  id: prj-0001:pjr-57aj-charter-approval-row-and-raci
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-25T13:28:29Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-2SQS
  commit_type: docs
  commit_scope: project
---

# PJR-57AJ 憲章の草案作成の決裁者を RACI に合わせ、12/25 の承認を記録する

## 1. 概要

PJR-2SQS に残った、憲章の決裁者 1 行と承認の表を直す

## 2. 入力

- indie が 2026-12-25 の対話で、選択肢の表のお勧めの案を採ると決めた（「お勧めでお願いします。」）
- PJR-2SQS の判断は、1 件目が案 (b)、2 件目が案 (a)、3 件目が案 (b)

## 3. 完了条件

- 憲章の「権限委譲」の「AI Agent による草案作成・整合確認」の決裁者を、`pm-raci` に合わせて各成果物の `A` にする。実行責任者・協議先・証跡は変えない。PO の承認を必要とする事項の一覧も変えない。
- 憲章の「承認」の表に、2026-12-25 の `PO` の承認の行を足す。承認の対象は、権限委譲の決裁者と実行責任者を RACI に合わせる変更（PJR-2SQS と本項目）とし、証跡は PJR-2SQS と本項目を指す。2026-07-17 の行は変えない。
- 組織定義・RACI と憲章に食い違いが残っていない。
- 成功基準の未決 3 件（「重大な不一致」「判断と作業が共有」「有効回答」）の決める人と期限は、indie が今の記載のままでよいと決めた。文書は変えない。
- 決めた内容に無い事実や方針を新しく足さない。足さないと書けない所は、選択肢とお勧めを対応結果の「判断が要るもの」に書く。
- 文書の `status`・保護された設定・`CHANGELOG.md` は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く（無ければ「なし」）。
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

- 元の項目: [[prj-0001:pjr-2sqs-align-raci-and-trial-gate]] の「判断が要るもの」
