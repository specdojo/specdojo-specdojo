---
specdojo:
  id: prj-0001:pjr-crpe-cbt-policy-revise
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
  registered_at: "2026-12-13T17:06:03Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-13T18:33:09Z"
  conclusion: cbt-policy の recipe と sample を 2 回の手直しで直した。再 grade で recipe は pass 100（finding なし、2 回目）、sample は pass 100（1 回目）。rulebook・template は 100 のまま触れていない
  derived_from:
    - PJR-ZQB8
  depends_on:
    - PJR-FJAR
---

# PJR-CRPE Contract-Based Testing の型 cbt-policy（テスト方針）の recipe と sample を grade の指摘で手直しする

## 1. 概要

cbt-policy の recipe の grade（needs-work、major 3 件）と sample の minor 2 件の指摘を直す（1 回目）

## 2. 入力

- 2026-12-14 未明にオーケストレーターが cbt-policy の recipe と template を grade した。template は pass 100、recipe は needs-work 89（major 3 件）
- sample の smoke の道筋の順序は PJR-FJAR が直すため、衝突しないよう FJAR の後に流す（オーケストレーター）

## 3. 完了条件

1 回目（2026-12-14 の cbt-policy の recipe・template の grade と、2026-12-13 の sample の grade の指摘への手直し）:

- 次の grade の結果にある finding（major・minor）を、1 件ずつ直している。直さないものは、finding の ID と理由を対応結果に書いている。
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-policy-recipe.yaml`（major 3 件）
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-policy-sample.yaml`（minor 2 件）
- recipe で同じ確認の条件を 3 か所以上に繰り返さず、レビューの観点へ集めている。関門の確認の項目は、記録があることだけでなく、不適合・保留の記録では通らないことまで確かめる形にしている。
- 直すのは cli の `docs/ja/specdojo/recipes/cbt-policy-recipe.md` と `docs/ja/specdojo/samples/cbt-policy-sample.md` に限る。rulebook（grade 100）と template（grade 100）は直さない。直しが rulebook の変更を要するときは、案を対応結果に書く。
- sample の smoke の道筋の順序は、PJR-FJAR（cbt-smoke の手直し）で直した書き方を崩さない。
- sample が grade の数え方で 5,000 字以内に収まっている。`status` は `draft` のまま。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。
- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。

2 回目（2026-12-14 の再 grade、run cbt-policy-r1-regrade の指摘への手直し）:

- recipe の「テストダブルと環境」の問いに、自分が保証する契約のテストで代役にする自分の型・部品を選び、手の内でない外部の型を直接テストダブルにしていないことを確かめる問いと具体化のコツが入っている（rulebook の「テストダブルと環境」の決まり、grade の F001 major）。
- 1 回目で直した点（確認の条件のレビュー観点への集約、関門の不適合・保留の扱い、5 段の扱い）を崩していない。直すのは recipe だけ。
- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。

## 4. 作業内容

| No  | 作業                        | 担当 | 状態 | メモ                                                    |
| --- | --------------------------- | ---- | ---- | ------------------------------------------------------- |
| 1   | recipe の F001〜F003 を直す | BA   | done | `cbt-policy-recipe.md`                                  |
| 2   | sample の F001・F002 を直す | BA   | done | `cbt-policy-sample.md`                                  |
| 3   | 型の grade の再実行         | -    | open | executor は行わない。run の後にオーケストレーターが行う |

## 5. 対応結果

recipe（cli の `docs/ja/specdojo/recipes/cbt-policy-recipe.md`）:

- F001（`vp-arc-conciseness`）: 品質と契約の対応、該当なしと未調査の区別、段の行の項目の確認条件を、レビュー観点の表へ集めた。作成手順の 3・8、深掘り手順、仕上げチェックの重複を削り、深掘り手順は未対応の解き方だけにした。
- F002（`vp-qe-verifiability`）: 関門の判定の観点を、自動はレポートの数値、人の確認は対象の契約 ID と妥当と判断した結果の記録があり、不適合・保留では通らない形に改めた。
- F003（`vp-qe-kata-conformance`）: 作成手順 4 に、契約の整合・自分が保証する契約のテスト・相手に前提とする契約のテスト・シナリオの契約のテスト・smoke の 5 段の順序と、前段の関門を通ってから次段で合否を決める関係を追加した。シナリオの妥当性は契約の整合の関門に結ぶと書いた。観点に「段の順序」を追加した。

sample（cli の `docs/ja/specdojo/samples/cbt-policy-sample.md`）:

- F001（`vp-pm-control-reporting`）: 第 6 章の表に担当（QE・BA・BA）と追跡先（PJR 登録候補、未同梱）の列を足した。
- F002（`vp-qe-kata-conformance`）: 契約の整合の段に、保証と前提の両立（呼出順序・再送条件・時間切れの扱い）の突き合わせを、確かめること・道具・関門の条件へ足した。
- smoke の道筋の順序（PJR-FJAR の書き方）は変えていない。`status` は `draft` のまま。rulebook・template は未変更で、直しに rulebook の変更は要らなかった。

2 回目（再 grade の F001 major）: recipe の「テストダブルと環境」の問いに、自分が保証する契約のテストで代役にするのは自分の型・部品で、手の内でない外部の型を直接代役にしていないかを確かめる問いを足した。コツに、間に自分の型を置いてその型を代役にする具体化を足した。1 回目の直し（確認条件の集約、関門の不適合・保留の扱い、5 段）は変えていない。直したのは recipe だけで、rulebook の変更は要らない。

直さなかった finding はない。型の grade の再実行は、run の後にオーケストレーターが行う。

## 6. 関連ドキュメント

- [[specdojo:cbt-policy-recipe]]
- [[specdojo:cbt-policy-sample]]
