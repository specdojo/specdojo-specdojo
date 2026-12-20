---
specdojo:
  id: prj-0001:pjr-6vx0-deprecated-successor-guidance
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  owner: BA
  registered_at: "2026-12-20T01:15:07Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T03:25:45Z"
  conclusion: deprecated の rulebook 2 件には後継への案内がすでに入っていた。変更なし。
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
| 1   | 2 件の rulebook と sample の案内の有無を確認 | BA | done | 案内は既に入っていた |
| 2   | 後継の根拠を `pjr-rulebook` と rulebook の位置づけ節で確認 | BA | done | 後継は登録簿の `change-request`・`risk` |
| 3   | template の deprecated 有無を確認 | BA | done | 対象外（deprecated ではない） |
| 4   | lint の実行 | BA | done | 文書の変更が無いため親の検証に委ねる |

## 5. 対応結果

cli の worktree を確認した結果、追加の変更は不要だった。

- `pm-change-request-log-rulebook` の冒頭に「変更要求の正本は登録簿の `change-request` の項目。一覧は `register build` が `generated/pm-change-request-log.md` に作る」とある。
- `pm-risk-register-rulebook` の冒頭に「リスクの正本は登録簿の `risk` の項目。一覧は `register build` が `generated/pm-risk-register.md` に作る」とある。
- 対応する sample 3 件（`pm-change-request-log-sample`・`pm-risk-register-sample`・`pm-issue-log-sample`）にも同じ趣旨の案内がある。
- template 3 件は deprecated ではないため、案内は足していない。
- 後継の根拠は、各 rulebook の「位置づけ」節（`item_type: change-request`・`item_type: risk` の個票を使う）である。
- 足した文書: なし。

### 5.1. CHANGELOG に書く事項

区分: なし（利用者に影響が無い）。

オーケストレーターの確かめ（2026-12-20）: cli の develop で pm-change-request-log-rulebook・pm-risk-register-rulebook がどちらも status: deprecated で、15 行目に後継（登録簿の change-request・risk の項目）への案内があることを確かめた。cli の変更は無い。

## 6. 関連ドキュメント

- [[specdojo:pm-change-request-log-rulebook]]
- [[specdojo:pm-risk-register-rulebook]]
- [[specdojo:pjr-rulebook]]
