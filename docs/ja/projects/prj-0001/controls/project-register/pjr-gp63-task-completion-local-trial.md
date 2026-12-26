---
specdojo:
  id: prj-0001:pjr-gp63-task-completion-local-trial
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
  registered_at: "2026-12-25T22:05:41Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-MJC2
  commit_type: docs
  commit_scope: product
---

# PJR-GP63 タスク完了の受入を、prj-0001 の実タスクで試す

## 1. 概要

タスク完了の業務受入の 9 条件を、社会課題の代表試行とは分けて、手元の実タスクで先に試す

## 2. 入力

- indie の決定（2026-12-26、PJR-MJC2）: タスク完了の受入は prj-0001 の実タスクで先に試し、社会課題の代表試行とは分ける
- PJR-9T1P の照合では、満たすのは BAC-04 だけである。不足の扱いが決まる前に合格とは判定しない

## 3. 完了条件

- 試すタスク・確認者・手順・証跡の置き場の案があり、indie が確かめている。
- タスク完了の業務受入条件の留保が、手元の試行と社会課題の代表試行の 2 つに分けて書いてある。
- 条件ごとに、試した結果か、試せない理由（不足を扱う項目）が書いてある。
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

- 元の項目: [[prj-0001:pjr-mjc2-task-completion-representative-trial]]
