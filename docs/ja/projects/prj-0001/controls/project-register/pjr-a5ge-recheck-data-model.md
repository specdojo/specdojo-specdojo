---
specdojo:
  id: prj-0001:pjr-a5ge-recheck-data-model
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: QE
  registered_at: "2027-01-02T04:54:00Z"
  derived_from:
    - PJR-2F91
---

# PJR-A5GE データモデルの直した所を見直し、ready にできるかを判定する

## 1. 概要

前回の見直しの後に変わった所と、そこから影響を受ける所を、実装・決定と照らし、32 文書を ready にできるかを判定する

## 2. 入力

- 前回の見直し: PJR-4CHX（状態の定義 7 文書）と PJR-QK63（データモデル 25 文書）の対応結果
- その後の直し: PJR-E29H・PJR-F32E・PJR-YFVA・PJR-BF4D（cli の feature/acceptance-checks）と、決定 PJR-69MN

## 3. 完了条件

- 前回の指摘のうち、直すとしたものがすべて直っているかを、指摘の ID ごとに書いてある。
- 前回の見直しの後に変わった所を、実装（`src/`・schema・型）と決定に照らして読み、食い違いが無いか、あれば重さ（blocker・major・minor）と直し方を書いてある。
- 32 文書それぞれに、`ready` にできるか、できないなら理由を書いてある。`ready` を妨げる目印（`_TODO_`、決める人・時機の無い `_UNDECIDED_`）が残っていないことも確かめてある。
- 直しはこの項目の範囲では、意味を変えない誤記だけとする。`status` は変えていない。検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                     | 担当 | 状態 | メモ |
| --- | ------------------------ | ---- | ---- | ---- |
| 1   | 前回の指摘と変更を照らす | QE   | open | -    |
| 2   | 文書ごとに判定する       | QE   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
