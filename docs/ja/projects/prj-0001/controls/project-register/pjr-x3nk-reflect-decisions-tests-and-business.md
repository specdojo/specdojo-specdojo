---
specdojo:
  id: prj-0001:pjr-x3nk-reflect-decisions-tests-and-business
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: PM
  registered_at: "2027-01-01T11:36:58Z"
  derived_from:
    - PJR-Q4KD
---

# PJR-X3NK 決まったテストと業務の方針を、関係する文書へ反映する

## 1. 概要

PJR-Q4KD の 5〜9 を、テスト仕様・業務仕様・業務受入条件の文書へ反映し、決まった点の未決の印を消す

## 2. 入力

- PJR-Q4KD の「入力」の表の 5・6・7・8・9。indie が 2027-01-01 にお勧めどおりと決めた
- 対象: `cbt-*`・`bac-*`・`bps-init-*`・`br-agent-config-safety-boundary`・`br-deprecation-route-selection`・`stsd-register-entry`・`stsd-deliverable`（プロダクト文書）。決定に触れていない文書は変えない

## 3. 完了条件

- PJR-Q4KD の 5・6・7・8・9 に当たる未決の印（`_UNDECIDED_`・`_ASSUMPTION_`・`_TODO_`）が、対象の文書から消え、決めた内容と PJR-Q4KD への参照に置き換わっている。
- 決まっていない点の印は残し、値を作っていない。残した印の一覧（文書と論点）を対応結果に書いてある。
- 同じ決定について、対象の文書どうしが食い違わない。
- 2 件目以降のプロジェクトの追加を受ける業務の流れが決まった場所に書いてあり、`bac-multi-project` の範囲と受入条件がそれに合っている。
- 対象の文書の `status` は変えていない。
- `catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 対象の文書の印を洗い出し、決定に当てる | DEV  | open | -    |
| 2   | 反映し、文書どうしの食い違いを確かめる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
