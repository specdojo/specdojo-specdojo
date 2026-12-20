---
specdojo:
  id: prj-0001:pjr-aw56-kata-grade-fixes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  registered_at: "2026-12-19T23:29:55Z"
---

# PJR-AW56 grade で fail・needs-work の型を手直しする

## 1. 概要

grade の結果が needs-work の型 16 件（rulebook 8・template 5・sample 2・recipe 1）を、最新の指摘で手直しして grade し直す（2026-12-20 の採点し直しの後の判定。fail は 0 件）。

## 2. 入力

- 対象（needs-work の rulebook）: utc（76 点・指摘 16）・tml（76・8）・cstd（85・10）・bdd（86・7）・dct（89・5）・trc-requirements-to-tests（90・7）・tsp-index（94・5）・sf-index（97・1）。
- 対象（needs-work の template）: pm-decision-log（74・10）・dct-non-functional-requirements（83・9）・dct-project-management（85・10）・dct-external-interface-specs（85・4）・pjr-views-by-status（88・5）。
- 対象（needs-work の sample）: pm-risk-register（93・4）・pm-communication-plan（97・2）。
- 対象（needs-work の recipe）: exec-human-finalize-recipe（75・10）。
- 2026-12-20 に古くなった型 245 件を採点し直し（pass 234・needs-work 13）、起票時の 25 件から差し替えた。外した 11 件（pm-risk-register-template の fail、rulebook の br・ntp・opr・pm-change-request-log、sample の bes・cld・ntp・pm-change-request-log、template の pm-change-request-log・pm-plan）は pass。足したのは bdd-rulebook と pm-communication-plan-sample。
- 同じ型の手直しが既にある todo は、その todo に回目を足す。

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
