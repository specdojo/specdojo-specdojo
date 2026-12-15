---
specdojo:
  id: prj-0001:pjr-eq46-cbt-rework-1215-grade
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-15T15:07:32Z"
  completed_at: "2026-12-15T15:50:51Z"
  conclusion: 3 文書とも型の grade が pass（run kata-rework-1216。recipe 97・rulebook 93・sample 95）。cli の develop へ取り込んだ
  derived_from:
    - PJR-592Z
---

# PJR-EQ46 Contract-Based Testing の型 3 文書を 12/15 の grade の major の指摘で手直しする

## 1. 概要

cbt-consistency の rulebook と cbt-test-code の recipe・sample の major（判断の繰り返し、人が行うテストの記録の案内不足、版の変更時の再検証の時間帯の矛盾）を直す

## 2. 入力

- 2026-12-15 の型の grade（run kata-cbt-k-and-592z-grade）: 26 文書のうち CBT の 20 文書は needs-work 3、ほかは pass
- 利用者は 2026-12-15 夜、朝まで自律で進めるよう指示した（indie）

## 3. 完了条件

2026-12-15 の型の grade（run `kata-cbt-k-and-592z-grade`）の CBT の major の指摘への手直し:

- 指摘の正本は、prj-0001 の grade の結果（`specdojo.cbt-consistency-rulebook`・`specdojo.cbt-test-code-recipe`・`specdojo.cbt-test-code-sample` の各 YAML、`execution/grade/results/cli/` の下）とする。直すのは cli の `docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md`・`docs/ja/specdojo/recipes/cbt-test-code-recipe.md`・`docs/ja/specdojo/samples/cbt-test-code-sample.md` の 3 文書だけとする。
- `cbt-consistency` の rulebook の F002: 検査で測れる突き合わせを文書間の照合や人の確認の記録で済ませない、という判断が 1 か所だけにあり、シナリオの妥当性の例外と理由もそこにある。ほかの箇所は参照になっている。
- `cbt-test-code` の recipe の F001: 境界と例外のテストの有無、内部の部品のテストの置き場の 2 つの判断が、それぞれ「各章の書き方」の 1 か所にあり、深掘り・レビュー・仕上げには固有の確認だけが残っている。
- `cbt-test-code` の recipe の F003: 人が行うテストの記録の問いか記録例から、実施ごとの対象の版・実施者の役割・実施日・結果・証跡の場所、結果の 4 状態（合格・不合格・未実施・保留）、対象の版の最新の結果だけを合否に使うことが分かる。
- `cbt-test-code` の sample の F001・F002・F006・F008: 版の変更は再検証の契機とし、実施は次の許可された時間帯（時間帯・並列数・回数の制約の中）とする。待つ間の対象の版の関門の扱いを書いている。参照先の `cbt-policy` の sample の夜間の検証と矛盾しない。
- 文字数を増やさないことを優先し、足す記述は上の条件に要るものだけにする。recipe の本文は今の 7,858 字（空白を除く）を超えない。minor は同じ箇所を直すときに合わせて直してよく、ほかは直さない。
- 用語（自分の契約・相手の契約、代役、導通テスト）と節の分け方を崩さない。`status` は `draft` のまま。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。
- 型の grade の再実行は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                                       | 担当               | 状態 | メモ                                                                                                                                            |
| --- | ---------------------------------------------------------- | ------------------ | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `cbt-consistency` の rulebook の F002 を直す               | DEV                | done | 判断は「全体方針」の 1 か所に残し、記述ガイドと禁止事項は参照に置き換えた                                                                       |
| 2   | `cbt-test-code` の recipe の F001・F003 を直す             | DEV                | done | 内部の部品の置き場は「テストの名前と契約」の問いに集約し、深掘り・レビューの重複を削った。人の記録の問いに項目と 4 状態と最新結果の判断を足した |
| 3   | `cbt-test-code` の sample の F001・F002・F006・F008 を直す | DEV                | done | 版の変更は契機、実施は次の許可された時間帯とし、待つ間は合格に数えないと書いた                                                                  |
| 4   | 型の grade の再実行                                        | オーケストレーター | done | executor は流さない。run の後にオーケストレーターが行う                                                                                         |

## 5. 対応結果

- 変更は cli の 3 文書だけ（`docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md`・`docs/ja/specdojo/recipes/cbt-test-code-recipe.md`・`docs/ja/specdojo/samples/cbt-test-code-sample.md`）。`status` は `draft` のまま。
- recipe の本文は、足した分より削った分が多く、7,858 字を超えない見込み（概算で約 8 字減。字数の実測は親の検証かオーケストレーターの grade で確かめる）。
- 残課題: minor（recipe の F004・F005、sample の F004・F005・F007、rulebook の F001・F003〜F005）は同じ箇所を直す場合以外は直していない。型の grade の再実行はオーケストレーターが行う。

## 6. 関連ドキュメント

- `specdojo:cbt-consistency-rulebook`
- `specdojo:cbt-test-code-recipe`
- `specdojo:cbt-test-code-sample`
