---
specdojo:
  id: prj-0001:pjr-svpc-cbt-contracts-revise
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
  registered_at: "2026-12-13T17:03:30Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-13T18:19:06Z"
  conclusion: cbt-contracts の 4 文書を grade とレビューの指摘で手直しした（1 回目）。再 grade（run cbt-r1-regrade）で 4 文書とも pass（rulebook 98・sample 93・recipe 97・template 100）、major なし、rulebook・sample は 5,000 字以内。残る minor 9 件は ready に上げる前の回で扱う
  derived_from:
    - PJR-ZQB8
---

# PJR-SVPC Contract-Based Testing の型 cbt-contracts（契約一覧）を grade とレビューの指摘で手直しする

## 1. 概要

schedule kata-contract-testing の型の grade とレビューで出た cbt-contracts の rulebook・sample・recipe・template への指摘を直す（1 回目）

## 2. 入力

- 2026-12-13 夜に schedule kata-contract-testing の 18 段がすべて done になった。型の grade は major 1 件（cbt-consistency の sample）を除き pass で、残りは minor の指摘（オーケストレーター）
- 利用者は朝まで自律で進めるよう指示しており、型の grade の直しの回は夜の自律の範囲に入る（2026-12-13、indie）

## 3. 完了条件

1 回目（2026-12-13 の schedule kata-contract-testing の型の grade とレビューの指摘への手直し）:

- 次の grade の結果にある finding（major・minor）を、1 件ずつ直している。直さないものは、finding の ID と理由を対応結果に書いている。
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-contracts-rulebook.yaml`
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-contracts-sample.yaml`
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-contracts-recipe.yaml`
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-contracts-template.yaml`
- レビューのタスク T-KATA-CONTRACT-TESTING-TEM7 の result（`docs/ja/projects/prj-0001/execution/runs/schedule/T-KATA-CONTRACT-TESTING-TEM7/` の最新の `result.md`）の「未充足事項・改善指示」を、1 件ずつ直している。直さないものは理由を対応結果に書いている。
- 直すのは cli の `cbt-contracts` の rulebook・sample・recipe・template（`docs/ja/specdojo/{rulebooks,samples,recipes,templates}/cbt-contracts-*.md`）に限る。4 つの文書の間で、章立て・表の列名・用語を食い違わせない。
- cbt-policy の定義・用語・段・関門を言い直さず参照する。出典のない下位の用語を新しく作らない。ケースの一覧を文書に書き写さない。
- rulebook と sample が grade の数え方（frontmatter と表の区切り行を除き空白を除く）で 5,000 字以内に収まっている。`status` は `draft` のまま。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。
- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。

## 4. 作業内容

| No  | 作業                                                                 | 担当               | 状態 | メモ                                    |
| --- | -------------------------------------------------------------------- | ------------------ | ---- | --------------------------------------- |
| 1   | rulebook・sample・recipe・template の finding と review の指摘を直す | BA                 | done | 下記の対応結果のとおり                  |
| 2   | 型の grade の再実行                                                  | オーケストレーター | open | executor は行わない。run の後に実行する |

## 5. 対応結果

直した（cli の `cbt-contracts-*.md` の 4 文書。`status` は `draft` のまま）。

- rulebook F001: 正本の箇所が未確定でも、正本の欄を `_UNDECIDED_` とし「メモ / 将来課題」に同じ論点を置けば行にしてよい、と全体方針に明記。
- rulebook F002: 該当なしの組の受入条件に、相手ごとに事情が違う組は相手を括弧で添えて分ける、を追記。
- rulebook F003・sample F005・review 指示 1: 良い例を sample の行（`streams.stdout`・結果 JSON の構造だけ）にそろえた。recipe は exit 0 を別の振る舞いの行にする書き方で sample と一致。
- sample F001・F003・review 指示 2: 「コマンドの引数」（保証・構文）、「印刷の引数の渡し方」（前提・構文）、「印刷の同時起動」（前提・同期）の行を足した。
- sample F002・F004・review 指示 3: 「本部の受付の確認」を 3 行に分け、正本を `createSale` の応答に直した（受付の確認／結果不明の保持／結果不明の再送）。
- recipe F001: 深掘り手順を、レビュー観点の名前を当てる順序だけに短縮。
- recipe F002: 確かめることの候補の列挙を rulebook の記述ガイド参照に置き換え。
- recipe F003・F004: 手順 8 に該当なしなら章ごと削除、手順 7 と 4.3 に全組に行があれば `なし` を追記。
- recipe F005: 階層を決める問いに階層名を添えた。
- recipe F006: 手順 2〜4 などの「約束」を「契約」に統一し、冒頭で正本に書かれた約束と定義。
- template F001: 保証か前提か・階層・段の升に候補をコメントでなく `_TODO_` の後ろに示した。
- 直さなかったもの: なし。
- 文字数（空白・表の区切り行を除く）: sample 約 4,550 字、rulebook 約 2,900 字で 5,000 字以内。
- 残課題: 型の grade の再実行（作業内容 No 2）。

## 6. 関連ドキュメント

- [[specdojo:cbt-contracts-rulebook]]
- [[specdojo:cbt-contracts-sample]]
- [[specdojo:cbt-contracts-recipe]]
- [[specdojo:cbt-contracts-template]]
