---
specdojo:
  id: prj-0001:pjr-q8r2-cbt-consistency-revise
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: BA
  registered_at: "2026-12-13T17:04:07Z"
  due_on: "2026-12-17"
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

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
