---
specdojo:
  id: prj-0001:pjr-q8r2-cbt-consistency-revise
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: BA
  registered_at: "2026-12-13T17:04:07Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-13T18:19:21Z"
  conclusion: cbt-consistency の 4 文書を grade とレビューの指摘で手直しした（1 回目）。再 grade（run cbt-r1-regrade）で 4 文書とも pass（rulebook 95・sample 93・recipe 95・template 100）、major なし、rulebook・sample は 5,000 字以内。残る minor 8 件は ready に上げる前の回で扱う
  derived_from:
    - PJR-ZQB8
---

# PJR-Q8R2 Contract-Based Testing の型 cbt-consistency（契約の整合性の確認）を grade とレビューの指摘で手直しする

## 1. 概要

schedule kata-contract-testing の型の grade とレビューで出た cbt-consistency の rulebook・sample・recipe・template への指摘を直す（1 回目）

## 2. 入力

- 2026-12-13 夜に schedule kata-contract-testing の 18 段がすべて done になった。型の grade は major 1 件（cbt-consistency の sample）を除き pass で、残りは minor の指摘（オーケストレーター）
- 利用者は朝まで自律で進めるよう指示しており、型の grade の直しの回は夜の自律の範囲に入る（2026-12-13、indie）

## 3. 完了条件

1 回目（2026-12-13 の schedule kata-contract-testing の型の grade とレビューの指摘への手直し）:

- 次の grade の結果にある finding（major・minor）を、1 件ずつ直している。直さないものは、finding の ID と理由を対応結果に書いている。
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-consistency-rulebook.yaml`
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-consistency-sample.yaml`
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-consistency-recipe.yaml`
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-consistency-template.yaml`
- レビューのタスク T-KATA-CONTRACT-TESTING-9Z30 の result（`docs/ja/projects/prj-0001/execution/runs/schedule/T-KATA-CONTRACT-TESTING-9Z30/` の最新の `result.md`）の「未充足事項・改善指示」を、1 件ずつ直している。直さないものは理由を対応結果に書いている。
- sample の `based_on` に `specdojo:cbt-contracts-sample` を足し、概要の参照を wikilink にしている（9Z30 の major の指摘 F003）。
- 直すのは cli の `cbt-consistency` の rulebook・sample・recipe・template（`docs/ja/specdojo/{rulebooks,samples,recipes,templates}/cbt-consistency-*.md`）に限る。4 つの文書の間で、章立て・表の列名・用語を食い違わせない。
- cbt-policy の定義・用語・段・関門を言い直さず参照する。出典のない下位の用語を新しく作らない。ケースの一覧を文書に書き写さない。
- rulebook と sample が grade の数え方（frontmatter と表の区切り行を除き空白を除く）で 5,000 字以内に収まっている。`status` は `draft` のまま。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。
- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。

## 4. 作業内容

| No  | 作業                                           | 担当               | 状態 | メモ                                                    |
| --- | ---------------------------------------------- | ------------------ | ---- | ------------------------------------------------------- |
| 1   | 4 文書の grade の finding と 9Z30 の指摘を直す | BA                 | done | 下の対応結果のとおり                                    |
| 2   | 型の grade の再実行                            | オーケストレーター | open | executor は行わない。run の後にオーケストレーターが行う |

## 5. 対応結果

対応した finding（文書の ID は `specdojo:cbt-consistency-*`）:

- sample F003（major、9Z30 の F003）: `based_on` に `specdojo:cbt-contracts-sample` を足し、概要の参照を wikilink にした。
- sample F001: 後方互換の行から未同梱の `ifx-api-kinuya-products.yaml` を外し `ifx-api-sample` へ寄せ、商品マスタの依存を「メモ / 将来課題」に影響する行・決まるまでの扱いとともに足した。
- sample F002: 商品マスタの取得と印刷の起動の長さ（`execution.timeout_seconds`）を、行を置かない理由と決まるまでの扱いとともにメモに足した。
- rulebook F001: 理由は該当行の「合否の決め方」の列に添えると明記した（`妥当性` は省く）。
- rulebook F002: sample 側の `based_on` で解消した。rulebook の必須の範囲は変えない。
- rulebook F003・recipe F003: 手に入らない相手の保証の扱いを「相手に前提とする契約のテストに委ねる」に統一した（rulebook・sample のメモ・recipe の問いと良い例）。
- rulebook F004: 人の確認の記録の列を表で定義した。
- rulebook F005: 検査結果・人の判断の置き場は「正の記録」とし、「正本」は突き合わせる文書に限った。
- recipe F001: 仕上げチェックに工程名で分けていない項目を足した。
- recipe F002: 問い・深掘り手順・レビュー観点に日付を足した。
- template F001: 確かめ方の一覧のコメントに種類・手段の許可値を足した。

9Z30 の「未充足事項・改善指示」はすべて上の対応に含まれ、直さなかったものはない。

残課題: 型の grade の再実行（作業内容の 2）。親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test`）は親 runner が行う。

## 6. 関連ドキュメント

- [[specdojo:cbt-consistency-rulebook]]
- [[specdojo:cbt-consistency-sample]]
- [[specdojo:cbt-consistency-recipe]]
- [[specdojo:cbt-consistency-template]]
- [[specdojo:cbt-contracts-sample]]
