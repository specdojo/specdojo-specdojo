---
specdojo:
  id: prj-0001:pjr-8vwe-cbt-revise-after-terms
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
  registered_at: "2026-12-14T15:30:06Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-14T17:16:47Z"
  conclusion: 言い換えの後の grade の major を 3 回の手直しで直した（印字の完了状態・印字失敗で会計を失わない段、導通テストの照合先を cbt-smoke の道筋の表へ分けて recipe・sample・template を同期、recipe の判断の繰り返しを問いへ集約）。CBT の 20 文書すべて grade pass（最低 93）
  derived_from:
    - PJR-ZQB8
---

# PJR-8VWE Contract-Based Testing の型を言い換えの後の grade の major の指摘で手直しする

## 1. 概要

用語の言い換えと節の分け方の後の型の grade で出た major（cbt-policy の recipe・sample、cbt-smoke の sample、cbt-test-code の recipe・rulebook）を直す

## 2. 入力

- 2026-12-15 の型の grade（run cbt-terms-regrade）: 22 文書のうち needs-work 6。CBT の 5 文書の major は言い換えが原因ではなく、grade が新しく見つけた中身の指摘（オーケストレーター）
- 利用者は 2026-12-14 夜、朝まで自律で進めるよう指示した（indie）

## 3. 完了条件

2026-12-15 の型の grade（run cbt-terms-regrade、用語の言い換え PJR-5MNY と節の分け方 PJR-DXJK の後）の major の指摘への手直し:

- 次の grade の結果にある major の finding を 1 件ずつ直している。直さないものは、finding の ID と理由を対応結果に書いている。minor は、同じ箇所を直すときに合わせて直してよい。
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-policy-recipe.yaml`（F001: 代役と実物の照合・空いた升の扱いの判断の繰り返し）
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-policy-sample.yaml`（F001: 印字に失敗しても会計を失わないことを確かめる段と合格条件）
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-smoke-sample.yaml`（F001〜F003: 印字の完了状態を観測点と合格条件にし、未完了・結果不明を失敗にする）
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-test-code-recipe.yaml`（F002: 本文の rulebook への参照をやめ、必要な書式は recipe の中の具体例で示す）
  - `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.cbt-test-code-rulebook.yaml`（F003: 導通テストの名前と置き場の照合先を cbt-smoke の道筋の表とするなど、契約一覧との対応の規則の適用範囲と CI の分岐を本文要件に書く）
- 直すのは cli の `docs/ja/specdojo/{rulebooks,samples,recipes,templates}/cbt-*.md` に限る。PJR-5MNY の用語（自分の契約・相手の契約、代役、導通テスト）と PJR-DXJK の節の分け方を崩さない。
- rulebook と sample が grade の数え方で 5,000 字以内に収まっている。`status` は `draft` のまま。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない（executor が流したものだけを書く）。
- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。

2 回目（2026-12-15 の再 grade、run cbt-8vwe-regrade の指摘への手直し）:

- cbt-policy の recipe の F001（major）: 代役と実物を照合する記録・環境・頻度の判断と、空いた升の扱いを、「各章の書き方」の該当する問いに 1 か所ずつ集め、深掘り手順と仕上げチェックでは繰り返さずその問いを指す。1 回目で直していなかったため、今回は必ず直す。
- cbt-test-code の rulebook で決めた照合先の分岐（シナリオ以外の契約のテストは契約一覧、導通テストは cbt-smoke の道筋の表）に、同じ型の recipe・sample・template を合わせている（rulebook の F002 major、recipe の F001 major）。
  - recipe の入力の表・名前の問い・CI の検査・深掘り手順に、導通テストの名前と置き場を道筋の表と照合する手順がある。
  - sample の名前の対応表と `check:test-placement` の失敗の条件が、導通テストを道筋の表で照合し、契約一覧に無いことを理由に落とさない。
  - template の対応表に、両方の照合先の行がある。
- cbt-test-code の rulebook の F001（minor）: 契約一覧に無い `describe` と同じ契約の複数の置き場を禁じる箇所と、シナリオ以外を契約一覧だけに結び付ける箇所を、導通テスト以外に限るか、導通テストは道筋の表に対応すると明記している。
- 直すのは cli の `docs/ja/specdojo/{rulebooks,samples,recipes,templates}/cbt-policy-recipe.md` と `cbt-test-code-*.md` に限る。1 回目で pass になった cbt-policy の sample と cbt-smoke の sample は変えない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。
- 型の grade の再実行は、run の後にオーケストレーターが行う。

3 回目（2026-12-15 の再 grade、run cbt-8vwe-regrade-2 の指摘への手直し）:

- cbt-test-code の recipe の F001（major）: 相手ごとの記録・版・実物との突き合わせをそろえる内容が、本文の 36・91〜94・158・166 行あたりで繰り返されている。判断の材料は「各章の書き方」の該当する問いに 1 か所に集め、作業の順・整合の確認・仕上げのチェックでは繰り返さず、その問いを指す。環境・頻度・版が変わったときの確かめ直しなど、各章に固有の判断は残す。
- 直すのは cli の `docs/ja/specdojo/recipes/cbt-test-code-recipe.md` だけ。2 回目で pass になったほかの文書は変えない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。
- 型の grade の再実行は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                                                        | 担当               | 状態 | メモ                                                                                |
| --- | --------------------------------------------------------------------------- | ------------------ | ---- | ----------------------------------------------------------------------------------- |
| 1   | cbt-policy の recipe（F001）・sample（F001, F002）の手直し                  | BA                 | done | 重複を参照へ集約、印字失敗時の会計保持と同時起動の制限を段と関門へ追加              |
| 2   | cbt-smoke の sample（F001〜F003）の手直し                                   | BA                 | done | 印字完了状態を観測点と合格条件にし、未完了・結果不明を失敗にした                    |
| 3   | cbt-test-code の recipe（F002, F001）・rulebook（F003, F002, F001）の手直し | BA                 | done | 本文の rulebook 参照を廃し tag 書式を例で示した。導通テストの照合先を道筋の表にした |
| 4   | 型の grade の再実行                                                         | オーケストレーター | open | executor は行わない（run の後にオーケストレーターが行う）                           |
| 5   | 2 回目: cbt-policy の recipe（F001）の手直し                                | BA                 | done | 代役と実物の照合・空いた升の判断を「各章の書き方」の問いに集め、他は参照にした      |
| 6   | 2 回目: cbt-test-code の rulebook・recipe・sample・template の照合先の同期  | BA                 | done | 導通テストは道筋の表、ほかは契約一覧で照合する形にそろえた                          |
| 7   | 3 回目: cbt-test-code の recipe（F001）の手直し                             | BA                 | done | 相手の契約の記録の判断を「各章の書き方」の問いに集め、他の章は問いを指す形にした    |

## 5. 対応結果

- cbt-policy-recipe F001: 空いた升・代役と実物の照合の繰り返しを「各章の書き方」と「仕上げチェック」に集約し、深掘り手順とレビュー観点は問いへの参照にした。minor F002 も、自分側の対処と相手の明示した保証を分ける形で直した。
- cbt-policy-sample F001: 自分の契約のテストに、印字の失敗・時間切れ・結果不明でも確定済みの会計と販売記録が残ることを確かめる内容と合格条件を追加した。minor F002: 同時起動の制限を相手の契約のテストの確かめることに入れた。
- cbt-smoke-sample F001〜F003: 観測点に終了コード 0 と結果 JSON の印字完了を足し、関門の条件で未完了・結果不明・結果 JSON の欠落を失敗にした。
- cbt-test-code-recipe F002: 本文の rulebook への参照を除き、tag の書式を `@req:<要求文書ID>:<項目ID>` の例で示した。minor F001: 配置検査の実行コマンド・失敗条件・再実行の問いを足した。
- cbt-test-code-rulebook F003: 導通テストの最上位名と置き場の照合先を道筋の表とし、CI の検査もその表で判定する規則を本文要件に置いた。minor F002（位置づけの規則を本文要件へ移動）と F001（見出し順をテンプレートへ委譲）も直した。
- 2 回目 cbt-policy-recipe F001: 空いた升の扱いは「契約の分け方」の問い、代役と実物の照合は「代役と環境」の問いに 1 か所ずつ集めた。作成手順・深掘り手順・仕上げチェックは問いを指し、レビュー観点と良い例の表の重複した行は削った。
- 2 回目 cbt-test-code-rulebook F002・recipe F001: recipe の入力の表・名前の問い・CI の検査・深掘り手順、sample の対応表と `check:test-placement` の条件、template の対応表に、道筋の表との照合を足した。
- 2 回目 cbt-test-code-rulebook F001（minor）: 禁止事項を導通テスト以外に限り、ID と正本の結び付けに道筋の表の行を足した。
- 2 回目で合わせて直した minor: sample の F001（置き場の例を契約一覧の `tests/integration/sale-registration/` に一致）、template の F002（テスト名と tag の対応先列を固定記述にした）。template の F001（minor）は今回の指摘の箇所ではないため直していない。
- 3 回目 cbt-test-code-recipe F001: 相手ごとの記録・版・実物との突き合わせの判断を「各章の書き方」の「相手の契約の記録」の問いに 1 か所で残し、作成手順・深掘り手順・レビュー観点・仕上げチェックは問いを指す形にした。変えたのは `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md` だけ。
- 残課題: 型の grade の再実行と、grade の数え方での字数（rulebook・sample の 5,000 字以内）の確認は、run の後にオーケストレーターが行う。直前の grade の値は rulebook 4,687 字・sample 2,515 字で、今回の増分は小さい。

## 6. 関連ドキュメント

- `specdojo:cbt-policy-recipe`、`specdojo:cbt-policy-sample`、`specdojo:cbt-smoke-sample`、`specdojo:cbt-test-code-recipe`、`specdojo:cbt-test-code-rulebook`
