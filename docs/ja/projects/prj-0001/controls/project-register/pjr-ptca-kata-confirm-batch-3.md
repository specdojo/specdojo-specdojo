---
specdojo:
  id: prj-0001:pjr-ptca-kata-confirm-batch-3
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: decided
  priority: high
  owner: PO
  registered_at: "2026-12-28T12:02:13Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-28T12:03:18Z"
  conclusion: 型 12 種を確定する。opr は 12 章のまま、otp の SLA は応答目標に変え、cop-index には対象をまたぐ出来事と判定点だけを書く。
  derived_from:
    - PJR-RP62
    - PJR-8X6J
---

# PJR-PTCA 直しの済んだ型 12 種を確定し、運用の型の決まり 3 件を決める

## 1. 背景

確定の前の見直しの指摘を直した型が 12 種ある（PJR-RP62）。運用の型 8 種の見直し（PJR-8X6J）では、利用者の判断が要ることが 3 件残った。入れる版は 0.23.0。

## 2. 検討した選択肢

| 決めること                   | 候補                                                                          | 採った案 |
| ---------------------------- | ----------------------------------------------------------------------------- | -------- |
| 型 12 種                     | 確定する / 見送る                                                             | 確定する |
| `opr` の章                   | A: 12 章をすべて置く / B: 手順を持つ章だけを置く                              | A        |
| `otp-index`・`otp` の「SLA」 | A: 語を変えずに範囲を 1 文で示す / B: 「応答目標」に変える / C: 何もしない    | B        |
| `cop-index` と `cop` の分担  | A: 今のまま / B: 分冊があるとき、全体には対象をまたぐ出来事と判定点だけを書く | B        |

## 3. 決定内容

- 次の 12 種を確定（`ready`）する: `bps`・`cdsd`・`dmd`・`dmd-index`・`uis`・`clis`・`imp-business`・`imp-data`・`imp-interface`・`imp-operations`・`mip-index`・`mtp`。
- `opr` は、該当の無い章も含めて 12 章を置く今の形のままとする。
- `otp-index`・`otp` の必須の章の見出しと列名の「SLA」を「応答目標」に変える。SLA は、外部との約束だけを指す。
- 分冊があるとき、`cop-index` には対象をまたぐ出来事と判定点だけを書き、対象固有の作業は分冊に書く。必須の章と列は変えない。
- 運用の型の指摘 7 件（PJR-8X6J の F1〜F7）を直す。運用の型の確定は、直した後に改めて伺う。

`mip-index` の同じ意味の欄（窓口と SLA の目安）と、`dmd` の `based_on` の例にある `issue-*` は、運用の型と一緒に直す。この 2 種は直した後に確定する。

## 4. 採択理由

- _TODO_: 判断根拠を記載する。

## 5. 承認

- 承認者: indie（2026-12-28）。対話で「進めて下さい。」と答えた。

## 6. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
