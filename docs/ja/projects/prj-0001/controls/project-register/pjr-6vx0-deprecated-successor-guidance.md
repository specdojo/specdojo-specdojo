---
specdojo:
  id: prj-0001:pjr-6vx0-deprecated-successor-guidance
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  owner: BA
  registered_at: "2026-12-20T01:15:07Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-MDBW
---

# PJR-6VX0 deprecated の pm-change-request-log・pm-risk-register の rulebook に後継への案内を足す

## 1. 概要

deprecated の rulebook 21 件のうち、pm-change-request-log と pm-risk-register の 2 件だけ後継（移行先）への案内が無い。ほかの 19 件の書き方に合わせて、何を代わりに使うかを書く。

## 2. 入力

- 入力元: indie が ChatGPT に文書サイト（<https://docs.specdojo.org/ja/specdojo>）を見せて得たレビュー（specdojo-kata-review-2026-12-20.md、cli develop 1b8c55b 時点）。オーケストレーターが実物と照らして対応要否を決めた（2026-12-20）。
- 後継は今の運用の事実（登録簿の change-request・risk の type など）から確かめて書き、確かめられなければ `_UNDECIDED_` で残す。

## 3. 完了条件

- specdojo-cli の deprecated の rulebook のうち、pm-change-request-log-rulebook と pm-risk-register-rulebook に、代わりに何を使うか（後継）の案内を足す。書き方は、案内のある deprecated の rulebook（たとえば atc-index-rulebook）に合わせる。
- 後継は今の運用の事実から確かめる（登録簿の type の `change-request`・`risk` と、その個票・一覧の作り方）。確かめた根拠の文書を対応結果に書く。確かめられなければ `_UNDECIDED_` で残し、理由を書く。
- 対応する sample・template・recipe が deprecated で案内が無ければ、同じ案内を短く足す。足した文書の一覧を対応結果に書く。
- 検査: cli で `npm run lint:md`、`npm run lint:fm`、`npm run check:kata-column` を通す。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
