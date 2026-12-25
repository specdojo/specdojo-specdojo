---
specdojo:
  id: prj-0001:pjr-vjp2-grade-unavailable-scope-owner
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
  registered_at: "2026-12-25T22:03:06Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-9T1P
  commit_type: feat
  commit_scope: grade
---

# PJR-VJP2 評価不能の記録に、停止範囲と補完の担当を残す

## 1. 概要

評価できなかったときの記録に、どこまで止めるかと誰が補うかの欄が無いため足す

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- 照合の結果（PJR-9T1P）: BAC-03 に足りない
- 完了条件の定義が無い成果物を評価不能にするかも、未決として挙がっている

## 3. 完了条件

- 評価不能のときの記録と表示に、停止の範囲と補完の担当が残る。担当はカタログの owner などの今ある情報から決め、決められないときはその旨を書く。
- 記録の形を変えるときは、前の版の記録も読める。schema・日英の文書・テストをそろえる。
- 完了条件の定義が無い成果物の扱いは変えず、選べる案とお勧めを対応結果に書く。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-9t1p-task-completion-acceptance-check]]
