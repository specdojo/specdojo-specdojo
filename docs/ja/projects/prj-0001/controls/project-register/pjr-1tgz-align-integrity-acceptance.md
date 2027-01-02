---
specdojo:
  id: prj-0001:pjr-1tgz-align-integrity-acceptance
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-02T02:27:33Z"
  derived_from:
    - PJR-R1YT
  depends_on:
    - PJR-N7JH
    - PJR-BT1W
---

# PJR-1TGZ 完全性の要件と受入条件を、作った検査に合わせて直す

## 1. 概要

nfr-integrity・sac-integrity・契約一覧などの「手段が無い」「未決」の記述を、決定と作った検査に合わせる

## 2. 入力

- 決定: PJR-R1YT の「回答・結論」
- 作った検査: PJR-N7JH と PJR-BT1W の対応結果

## 3. 完了条件

- `nfr-integrity` の `nfr-int-005`・`007`・`008` と `sac-integrity` の `SAC-INT-05`・`07`・`08` が、作ったコマンドと照合の方法で判定できる形になっている。見つけられない限界（run を伴わない変更の記録し忘れ）が要件に書いてある。
- 解けた `_TODO_`・`_UNDECIDED_` が消え、関わる文書（契約一覧・リリースの手順など）に食い違いが無い。読んで変えなかった文書も対応結果に書いてある。
- 受入の結果を合格とは書いていない。判定はリリースの前に行う。
- 型と文書の `status` は変えていない。検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ |
| --- | -------------------- | ---- | ---- | ---- |
| 1   | 要件と受入条件を直す | DEV  | open | -    |
| 2   | 関わる文書をそろえる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
