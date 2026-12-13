---
specdojo:
  id: prj-0001:pjr-fjar-cbt-smoke-revise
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
  registered_at: "2026-12-13T17:04:41Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-13T18:19:35Z"
  conclusion: cbt-smoke の 4 文書を grade とレビューの指摘で手直しした（1 回目）。再 grade（run cbt-r1-regrade）で 4 文書とも pass（rulebook 95・sample 100・recipe 98・template 100）、major なし、rulebook・sample は 5,000 字以内。残る minor 4 件は ready に上げる前の回で扱う
  derived_from:
    - PJR-ZQB8
---

# PJR-FJAR Contract-Based Testing の型 cbt-smoke（smoke）を grade とレビューの指摘で手直しする

## 1. 概要

schedule kata-contract-testing の型の grade とレビューで出た cbt-smoke の rulebook・sample・recipe・template への指摘を直す（1 回目）

## 2. 入力

- 2026-12-13 夜に schedule kata-contract-testing の 18 段がすべて done になった。型の grade は major 1 件（cbt-consistency の sample）を除き pass で、残りは minor の指摘（オーケストレーター）
- 利用者は朝まで自律で進めるよう指示しており、型の grade の直しの回は夜の自律の範囲に入る（2026-12-13、indie）

## 3. 完了条件

1 回目（2026-12-13 の schedule kata-contract-testing の型の grade とレビューの指摘への手直し）:

- 次の grade の結果にある finding（major・minor）を、1 件ずつ直している。直さないものは、finding の ID と理由を対応結果に書いている。
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-smoke-rulebook.yaml`
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-smoke-sample.yaml`
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-smoke-recipe.yaml`
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-smoke-template.yaml`
- レビューのタスク T-KATA-CONTRACT-TESTING-JKB8 の result（`docs/ja/projects/prj-0001/execution/runs/schedule/T-KATA-CONTRACT-TESTING-JKB8/` の最新の `result.md`）の「未充足事項・改善指示」を、1 件ずつ直している。直さないものは理由を対応結果に書いている。
- cbt-policy の sample の smoke の道筋の順序を、cbt-smoke の sample の書き方と合わせている（JKB8 の指摘）。この直しに限り、cli の `docs/ja/specdojo/samples/cbt-policy-sample.md` を直してよい。
- 直すのは cli の `cbt-smoke` の rulebook・sample・recipe・template（`docs/ja/specdojo/{rulebooks,samples,recipes,templates}/cbt-smoke-*.md`）に限る。4 つの文書の間で、章立て・表の列名・用語を食い違わせない。
- cbt-policy の定義・用語・段・関門を言い直さず参照する。出典のない下位の用語を新しく作らない。ケースの一覧を文書に書き写さない。
- rulebook と sample が grade の数え方（frontmatter と表の区切り行を除き空白を除く）で 5,000 字以内に収まっている。`status` は `draft` のまま。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。
- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。

## 4. 作業内容

| No  | 作業                                                                                      | 担当 | 状態 | メモ                                                    |
| --- | ----------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------- |
| 1   | grade の finding（rulebook 7 件・sample 3 件・recipe 4 件・template 2 件）を 1 件ずつ直す | BA   | done | 対応は「対応結果」の表に記載                            |
| 2   | JKB8 の「未充足事項・改善指示」4 件を直す                                                 | BA   | done | 4 件とも反映                                            |
| 3   | cbt-policy の sample の smoke の道筋の順序を cbt-smoke の sample に合わせる               | BA   | done | `cbt-policy-sample.md` の smoke の行のみ変更            |
| 4   | 型の grade の再実行                                                                       | -    | open | executor は行わない。run の後にオーケストレーターが行う |

## 5. 対応結果

### 5.1. 実施内容

概要は 1〜3 文の文章に、メモ / 将来課題の表の列名は「影響する章・道筋」に、`cbt-contracts` は契約一覧の行を根拠にする道筋があるときだけ `based_on` に挙げる、で 4 文書をそろえた。変更はすべて cli の `docs/ja/specdojo/` 配下で、`status` は `draft` のまま。

| 指摘                                                          | 対応                                                                                                                                                                                |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| rulebook F001（言い直しの重複）                               | 5.2 のテストのデータの行から言い直しを外し、データセットの ID の参照で示すだけにした                                                                                                |
| rulebook F002（関門の良い例）                                 | 良い例に「未実行 0 件、再実行で通ったものは数えない」を追加した                                                                                                                     |
| rulebook F003（根拠の契約の良い例）                           | 「BAC-01 の C-01」に直した                                                                                                                                                          |
| rulebook F004・template F001（概要の形式）                    | rulebook の「1〜3 文」を正とし、template の概要を 1〜3 文の文章の `_TODO_` に直した。sample は文章のまま                                                                            |
| rulebook F005・sample F002・recipe F002（`based_on`）         | rulebook に「`cbt-contracts` は契約一覧の行を根拠にするときだけ」と明記し、recipe の仕上げチェックに `based_on` の確認を加えた。sample は現状の `based_on` が規則に合うため変更なし |
| rulebook F006・sample F003・template F002（メモの列名と粒度） | rulebook・template・sample・recipe を「影響する章・道筋」に統一し、sample の行にテスト名を入れた                                                                                    |
| rulebook F007                                                 | 良い例の順序を「会計の確定と本部の受付 → 印字 → 記録の照合」にした                                                                                                                  |
| sample F001（版の確認手段）                                   | 配置後に店舗端末で読める版の識別子とタグを照合し、結果を配置の記録に添えると書いた                                                                                                  |
| recipe F001（深掘りの重複）                                   | 深掘り 2 を作成手順 4 への参照と、検証用の接続と実物の区別に絞った                                                                                                                  |
| recipe F003（4.3 の問い）                                     | 「合格に数えないことを、レポートのどの値で確かめるか」に直した                                                                                                                      |
| recipe F004（既定の書き方）                                   | 合否はレポートの値で決められる形に書き、足す条件は追記、既定の意味は変えないとした                                                                                                  |

### 5.2. JKB8 の改善指示

- `based_on`・メモ / 将来課題の列名と粒度・概要の形式: 上の表のとおり。
- cbt-policy の sample の smoke の道筋の順序: 「会計の確定と本部の受付 → 印字 → 記録の照合」に直した。

直さなかった指摘はない。

### 5.3. 残課題

- 型の grade の再実行は、run の後にオーケストレーターが行う。
- rulebook・sample の字数は直前の計測で rulebook 3,379 字・sample 1,204 字で、今回の増分は数百字未満のため 5,000 字以内の見込み。再計測は grade の再実行で確かめる。

## 6. 関連ドキュメント

- [[specdojo:cbt-smoke-rulebook]]
- [[specdojo:cbt-smoke-sample]]
- [[specdojo:cbt-smoke-recipe]]
- [[specdojo:cbt-smoke-template]]
- [[specdojo:cbt-policy-sample]]
