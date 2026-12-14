---
specdojo:
  id: prj-0001:pjr-dxjk-cbt-contracts-grouping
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
  registered_at: "2026-12-14T13:33:12Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-14T15:29:37Z"
  conclusion: cbt-contracts の契約一覧を相手・接点ごとの 5 節（CLI の入出力・本部 API・印刷コマンド・受入のシナリオ・サービスの品質）に分け、26 行は不変。rulebook に節の分け方の決まりと良い例・悪い例。再 grade（cbt-terms-regrade）で 4 文書とも pass（98・93・97・100）
  derived_from:
    - PJR-ZQB8
  depends_on:
    - PJR-5MNY
---

# PJR-DXJK cbt-contracts の契約一覧を相手・接点ごとの節に分ける

## 1. 概要

利用者の指摘で、契約一覧の 1 つの表（26 行）を相手・接点ごとの小見出しの節に分け、rulebook に分け方の決まりを書く

## 2. 入力

- 利用者の指摘（2026-12-14、indie）: 契約一覧はある程度の分類ごとに分けた方が読みやすい
- 利用者は 2026-12-14 に、相手・接点ごとに節を分け、自分か相手かと階層の列を残す案（同じ接点の自分の契約と相手の契約が並び、食い違いを見つけやすい）を承認した

## 3. 完了条件

- cbt-contracts の rulebook の本文要件に、契約一覧を相手・接点ごと（例: CLI、売上登録 API、印刷コマンド、受入のシナリオ、サービスの品質）の小見出しの節に分ける決まりがあり、節の分け方の判断の基準と良い例・悪い例が記述ガイドにある。各節の表には「自分か相手か」と「階層」の列を残す。
- sample の契約一覧（今の 26 行の 1 つの表）が、その決まりどおりに接点ごとの節に分かれている。行の中身は変えない（行を足す・削るときは理由を対応結果に書く）。同じ接点の自分の契約と相手の契約が同じ節に並ぶ。
- template と recipe が、接点ごとの節の形に合っている。
- 見出しの番号は Markdown 記述ルールに従う。rulebook と sample が grade の数え方で 5,000 字以内。`status` は `draft` のまま。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。
- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。

## 4. 作業内容

| No  | 作業                                                  | 担当               | 状態 | メモ                                                      |
| --- | ----------------------------------------------------- | ------------------ | ---- | --------------------------------------------------------- |
| 1   | rulebook に接点ごとの節の決まりと良い例・悪い例を追加 | BA                 | done | 本文要件・列の節・記述ガイド                              |
| 2   | sample の 26 行を 5 つの節に分割                      | BA                 | done | 行の中身は不変、行の増減なし                              |
| 3   | template と recipe を節の形に更新                     | BA                 | done | -                                                         |
| 4   | 型の grade の再実行                                   | オーケストレーター | open | run の後にオーケストレーターが行う（executor は行わない） |

## 5. 対応結果

- rulebook: 契約一覧を相手・接点ごとの小見出しの節に分ける決まり、節の分け方の判断基準と良い例・悪い例を追加した。各節の表は同じ列で、「自分か相手か」と「階層」を残す。
- sample: 26 行を CLI の入出力（3）・本部 API（9）・印刷コマンド（9）・受入のシナリオ（3）・サービスの品質（2）の節に分けた。行の増減・変更はない。
- template・recipe: 接点の節の形（節の複製、節内の並び順）に合わせた。
- 文字数（5,000 字以内）は executor では測れないため、grade 時にオーケストレーターが確かめる。
- 残課題: 型の grade の再実行。

## 6. 関連ドキュメント

- [[specdojo:cbt-contracts-rulebook]]
- [[specdojo:cbt-contracts-sample]]
- [[specdojo:cbt-contracts-template]]
- [[specdojo:cbt-contracts-recipe]]
