---
specdojo:
  id: prj-0001:pjr-2jgp-missing-templates-31
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-29T00:51:21Z"
  due_on: "2027-01-29"
  completed_at: "2026-12-29T07:59:58Z"
  conclusion: 必要と宣言された型の template がすべてそろい、確定した。
---

# PJR-2JGP 確定済みで template が無い型 31 種の template を、系統ごとに分けて作る

## 1. 概要

必要と宣言してあるのに無い template を作る。最初に系統ごとの組に分けて子の todo を起票し、順に作る

## 2. 入力

- 対象は、rulebook が `ready` で `template` の宣言が無い（必要だが未整備）型: bdd・bds・bes-index・ccd-mermaid・cdsd・cdt・clis・dmd-index・gl・ifx-api・ifx-file・ifx-msg・imp-business・imp-data・imp-interface・mm・nfr-availability・nfr-index・nfr-integrity・nfr-maintainability・nfr-operations・nfr-performance・nfr-reliability・nfr-security-safety・nfr-usability・pr・sf-index・sf・tsd-index・tsd・uis
- 書き方は、運用の template 5 種を作る項目の結果にそろえる

## 3. 完了条件

- 系統ごとの組に分けた子の todo が、本項目を `derived_from` に起票してある
- 31 種すべてに、template があるか、要らないと決めた理由と `not-needed` の宣言がある

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | 組に分けて子の todo を起票する | ARC  | done | -    |
| 2   | 組ごとに作り、確かめる         | ARC  | done | -    |

## 5. 対応結果

子の todo に分けて、template を系統ごとに作った。廃止を除く rulebook 100 種のうち、83 種に template があり、17 種は `not-needed` と宣言してある。宣言の抜けは無い。作った template はすべて `deliverable scaffold` で展開できることを確かめ、indie の承認を得て確定した（PJR-66BQ）。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
