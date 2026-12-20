---
specdojo:
  id: prj-0001:pjr-aw56-kata-grade-fixes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: BA
  registered_at: "2026-12-19T23:29:55Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T05:49:32Z"
  conclusion: 型の手直しを 3 つの組に分けて行い、子がすべて done になった。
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

- 直す範囲: 個票の入力に挙げた needs-work の型 16 件について、最新の grade の指摘のうち major と明らかな誤りを直す。minor は言い換え・統合を優先する。範囲外の指摘は、直さずに指摘 ID と観点と理由を個票の対応結果に記録する。
- 対象は specdojo-cli の `docs/ja/specdojo/` 配下の rulebook 8 件（utc・tml・cstd・bdd・dct・trc-requirements-to-tests・tsp-index・sf-index）、template 5 件（pm-decision-log・dct-non-functional-requirements・dct-project-management・dct-external-interface-specs・pjr-views-by-status）、sample 2 件（pm-risk-register・pm-communication-plan）、recipe 1 件（exec-human-finalize）とする。
- 大きさ: 文書ごとに `wc -c` のファイル全体のバイト数を修正の前後で測り、個票の対応結果に表で残す。上限は修正前の 110%（修正前が 1,000 バイト未満の文書は 130%）とする。上限を超えそうなら追記をやめ、既存の記述の置き換えで直す。
- rulebook を変えたときは、対応する sample・template との食い違いが出ていないかを確かめ、食い違えば同じ範囲で揃える。揃えた文書と理由は対応結果に書く。
- 静的検査: specdojo-cli で `npm run lint:md`、`npm run lint:fm`、`npm run validate:schema`、`npm run check:kata-column` を通す。YAML の template を変えたときは `npm run validate:schema:yaml` も通す。
- 修正後に 16 件を grade し直し、rulebook・sample・template・recipe のどれも verdict が `pass` になることを確かめる。grade はオーケストレーターが統合の後に流し、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業                                                                          | 担当 | 状態 | メモ                                          |
| --- | ----------------------------------------------------------------------------- | ---- | ---- | --------------------------------------------- |
| 1   | 型の手直しを 3 つの組（rulebook・template・sample と recipe）の子に分けて流す | BA   | done | 子 PJR-D1AV・PJR-VJ1Z・PJR-E3SC がすべて done |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

2026-12-20: 3 つの子 todo に分けた（indie の判断）。rulebook の組 PJR-D1AV、template の組 PJR-VJ1Z、sample・recipe の組 PJR-E3SC。後の 2 つは PJR-D1AV に depends_on。この項目自体は実行せず、子の完了を確かめて close する。

オーケストレーターの確かめ（2026-12-20）: 子の PJR-D1AV（rulebook の組）・PJR-VJ1Z（template の組）・PJR-E3SC（sample・recipe の組）がすべて done になった。tsd-docs-site-hosting の例外は PJR-KFJB に記録。

オーケストレーターの確かめ（2026-12-20）: 子の PJR-D1AV（rulebook の組）・PJR-VJ1Z（template の組）・PJR-E3SC（sample・recipe の組）がすべて done になった。tsd-docs-site-hosting の例外は PJR-KFJB に記録。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
