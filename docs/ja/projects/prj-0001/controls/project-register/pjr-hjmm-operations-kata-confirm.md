---
specdojo:
  id: prj-0001:pjr-hjmm-operations-kata-confirm
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: decided
  priority: high
  owner: PO
  registered_at: "2026-12-29T00:51:06Z"
  due_on: "2026-12-29"
  completed_at: "2026-12-29T01:09:04Z"
  conclusion: 運用の型 8 種を確定する。全体用と分冊用を見出しで区別する書き方を残し、template 5 種を確定の後に作る。
  derived_from:
    - PJR-AJCV
---

# PJR-HJMM 運用の型 8 種を確定し、見出しと template の扱いを決める

## 1. 背景

運用の型 8 種は、見直し（PJR-AJCV）と直しが済んでいる。indie が文書サイトで読み、Frontmatter の章に残るコードブロック、「概要」の見出しの書き方、template の要否を確かめた。

## 2. 検討した選択肢

| 決めること                                                      | 候補                                                 | 採った案               |
| --------------------------------------------------------------- | ---------------------------------------------------- | ---------------------- |
| 「概要（index）」「概要（`<term>`）」                           | A: 残して `opr` をそろえる / B: 全部を「概要」にする | A                      |
| Frontmatter の章の例                                            | A: 外す / B: 残す                                    | A（`ifx-file` は残す） |
| `otp-index`・`otp`・`cop-index`・`cop`・`opd-index` の template | A: 作る / B: 作らない                                | A                      |
| `opd` の template                                               | A: 作る / B: 作らない                                | B                      |

## 3. 決定内容

- `opd-index`・`opd`・`opr-index`・`opr`・`otp-index`・`otp`・`cop-index`・`cop` を確定（`ready`）する。
- 全体用と分冊用を見出しで区別する書き方を、運用と移行の型で残す。`opr` の template と sample 7 件を、rulebook に合わせて「概要（`<term>`）」にする。ほかの系統の見出しは変えない。
- `otp-index`・`sld`・`uis` の Frontmatter の章から、sample と重なる YAML の例を外す。`ifx-file` は `x-spec-meta` という別の書き方の説明なので残す。
- 確定の後に template 5 種を作る。`opd` は全体用との差分だけを書き、章が文書ごとに変わるため作らない。
- 運用のほかで、確定済みで template が無い 31 種は、別の項目で順に作る。

## 4. 採択理由

- _TODO_: 判断根拠を記載する。

## 5. 承認

- 承認者: indie（2026-12-29）。対話で、直しがこの範囲に収まれば改めて伺わずに確定する進め方を承認した。

## 6. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
