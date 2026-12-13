---
specdojo:
  id: prj-0001:pjr-s0ea-cbt-test-code-revise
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
  registered_at: "2026-12-13T17:05:16Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-13T18:19:51Z"
  conclusion: cbt-test-code の 4 文書を grade とレビューの指摘で手直しした（1 回目）。再 grade（run cbt-r1-regrade）で 4 文書とも pass（rulebook 97・sample 98・recipe 100・template 100）、major なし、rulebook・sample は 5,000 字以内。残る minor 3 件は ready に上げる前の回で扱う
  derived_from:
    - PJR-ZQB8
---

# PJR-S0EA Contract-Based Testing の型 cbt-test-code（テストの実装）を grade とレビューの指摘で手直しする

## 1. 概要

schedule kata-contract-testing の型の grade とレビューで出た cbt-test-code の rulebook・sample・recipe・template への指摘を直す（1 回目）

## 2. 入力

- 2026-12-13 夜に schedule kata-contract-testing の 18 段がすべて done になった。型の grade は major 1 件（cbt-consistency の sample）を除き pass で、残りは minor の指摘（オーケストレーター）
- 利用者は朝まで自律で進めるよう指示しており、型の grade の直しの回は夜の自律の範囲に入る（2026-12-13、indie）

## 3. 完了条件

1 回目（2026-12-13 の schedule kata-contract-testing の型の grade とレビューの指摘への手直し）:

- 次の grade の結果にある finding（major・minor）を、1 件ずつ直している。直さないものは、finding の ID と理由を対応結果に書いている。
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-test-code-rulebook.yaml`
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-test-code-sample.yaml`
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-test-code-recipe.yaml`
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-test-code-template.yaml`
- レビューのタスク T-KATA-CONTRACT-TESTING-1P69 の result（`docs/ja/projects/prj-0001/execution/runs/schedule/T-KATA-CONTRACT-TESTING-1P69/` の最新の `result.md`）の「未充足事項・改善指示」を、1 件ずつ直している。直さないものは理由を対応結果に書いている。
- 直すのは cli の `cbt-test-code` の rulebook・sample・recipe・template（`docs/ja/specdojo/{rulebooks,samples,recipes,templates}/cbt-test-code-*.md`）に限る。4 つの文書の間で、章立て・表の列名・用語を食い違わせない。
- cbt-policy の定義・用語・段・関門を言い直さず参照する。出典のない下位の用語を新しく作らない。ケースの一覧を文書に書き写さない。
- rulebook と sample が grade の数え方（frontmatter と表の区切り行を除き空白を除く）で 5,000 字以内に収まっている。`status` は `draft` のまま。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。
- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。

## 4. 作業内容

| No  | 作業                                                      | 担当               | 状態 | メモ                                                                                            |
| --- | --------------------------------------------------------- | ------------------ | ---- | ----------------------------------------------------------------------------------------------- |
| 1   | grade の finding とレビューの指摘を読み、直す対象を決める | BA                 | done | rulebook F001〜F008、sample F001〜F005、recipe F001〜F004、template F001・F002、レビューの 5 件 |
| 2   | 4 つの文書を直す                                          | BA                 | done | 用語を「テストダブル」に統一し、各 finding を反映                                               |
| 3   | prettier・markdownlint を実行する                         | BA                 | done | 4 文書とも指摘 0 件                                                                             |
| 4   | 型の grade の再実行                                       | オーケストレーター | open | executor は行わない。run の後にオーケストレーターが行う                                         |

## 5. 対応結果

直した場所は cli の `docs/ja/specdojo/{rulebooks,samples,recipes,templates}/cbt-test-code-*.md` の 4 文書。

- rulebook: F001 目的の 1 文を冒頭に追加。F002 ほかの道具のレポート形式は成果物で決めると追記。F003 記録形式の例を削り、テスト方針に従うとした。F004 置き場の検査の名前・失敗の条件・直し方を受入条件に追加。F005 再実行の設定を数値で示すことを受入条件・本文に追加。F006 契約一覧が未作成のときの `based_on` の扱いを追記。F007 実物との突き合わせは方針がテスト方針、本書は環境・頻度・置き場と分担を明示。F008 「代役」を「テストダブル」に統一し、「前提の契約」を「相手に前提とする契約」に直した。
- sample: F001 検査のコマンドと出力を明記。F002 `based_on` に `cbt-contracts-sample` を足し、本文を wikilink にした。F003 検証用 DB の行を足した。F004 smoke の置き場を概要に明記。F005 H1 の直後に導入文を足した。
- recipe: F001 相手に前提とする契約のテストダブルを確かめる記録の問いと手順を追加。F002 tag の問いを rulebook の決まりを前提にした問いに改めた。F003 レポートの問いを決まった形式を前提にした問いに改めた。F004 使い方に rulebook とテスト方針への wikilink を追加。用語も統一した。
- template: F001 再実行の設定の行を追加。F002 概要を 1〜3 文の文章の目印に置き換えた。
- レビュー結果の指摘: `based_on` と wikilink、用語の統一、再送・記録形式の例の置き換えは上のとおり。writing-guide のテストダブルと記録の例は短い typescript の断片に書き直した。`it.skip` の例は `ifx-cmd-sample` に終了コード 3 がなかったため、用紙切れは exit 1 の扱いに合わせ、終了コード 1 に直した。
- 直さなかったもの: なし。
- 字数: 計測コマンドを sandbox で実行できず、増減から見積もると rulebook は約 4,700 字、sample は約 2,600 字で、5,000 字以内の見込み。確定はオーケストレーターの grade の `size_metrics` で行う。
- 残課題: 型の grade の再実行（オーケストレーター）。

## 6. 関連ドキュメント

- `specdojo:cbt-test-code-rulebook`
- `specdojo:cbt-test-code-sample`
- `specdojo:cbt-test-code-recipe`
- `specdojo:cbt-test-code-template`
