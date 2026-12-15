---
specdojo:
  id: prj-0001:pjr-hgpj-cbt-k08-k04-k07
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: QA
  registered_at: "2026-12-15T10:00:29Z"
  completed_at: "2026-12-15T11:21:09Z"
  conclusion: K-08（contracts の検査の母集団の表・対象外と担保先の列）、K-04（policy の関門の例外）、K-07（test-code の内部の部品のテストの置き場、照合の外は 1 か所）を CBT の型に足し、cbt-test-code の recipe の major 2 件（判断の繰り返し、本文から rulebook への参照）も直した（cli ef2fbda）
  derived_from:
    - PJR-CMZ2
  depends_on:
    - PJR-6RTB
---

# PJR-HGPJ CBT の型に要求の母集団・関門の例外・内部の部品のテストを足す（K-08・K-04・K-07）

## 1. 概要

PJR-CMZ2 の抜けの中のうち、PJR-6FRM の派生レポートの照合に影響する 3 件を CBT の型に足す

## 2. 入力

- 2026-12-15、indie が PJR-CMZ2 の推奨（K-01〜K-09 を全部採る、K-07 は照合の外を認める、足す順は K-01・K-02 → K-08・K-04・K-07 → 残り）を承認

## 3. 完了条件

- PJR-CMZ2 の対応結果「抜けと足す案」の K-08（要求の母集団と対象外の担保先）、K-04（関門を例外で通す判断）、K-07（正本の箇所を指せない内部の部品のテスト）を、その案のとおり Contract-Based Testing の型（cli の `docs/ja/specdojo/{rulebooks,recipes,samples,templates}/cbt-*.md`） に足している。K-07 は、決めた 1 つの置き場に限って契約一覧との照合から外すことを認める（2026-12-15 indie 承認）。失敗 0 件は関門に含め、契約の合格の根拠には数えない。
- K-08 の母集団と対象外、K-07 の照合の外の置き場は、PJR-6FRM の設計（派生レポートの設定と照合）が読める形で書いている。どの節を読めばよいかを対応結果に書く。
- recipe・sample・template を同じ変更で揃えている。rulebook・sample は 5,000 字以内を保つ。status は draft のまま。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。
- 型の grade の再実行は、run の後にオーケストレーターが行う。

- PJR-PJ44 の後の grade（run `kata-592z-pj44-grade`）の cbt-test-code の recipe の major 2 件も直している。
  - 相手ごとに「相手の契約の記録」の問いへの回答を確かめる判断の繰り返し（3 か所）を 1 か所に集め、深掘りの手順には固有の手順だけを残す。
  - 要求の ID の tag の書式と検査の意味を、本文から rulebook への参照に委ねている（recipe の記述標準では recipe から rulebook を参照しない）。参照をやめ、tag を持たない道具での annotation の使い方、存在しない要求・項目の検出、母集団の外の参照とテストの無い要求の区別を、問いや例で recipe だけで書けるようにする。rulebook の決まりの一覧を写さない。

## 4. 作業内容

| No  | 作業                                                                    | 担当 | 状態 | メモ                                                                                   |
| --- | ----------------------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------- |
| 1   | K-08 を contracts に足す                                                | QA   | done | 検査の母集団の表と、章「対象外と担保先」                                               |
| 2   | K-04 を policy に足す                                                   | QA   | done | 「段と関門」の例外の扱い                                                               |
| 3   | K-07 を test-code に足す                                                | QA   | done | policy の関門の既定と、contracts の全体方針も揃えた                                    |
| 4   | recipe・sample・template を揃え、rulebook・sample を 5,000 字以内にする | QA   | done | 字数は対応結果                                                                         |
| 5   | test-code の recipe の major 2 件を直す                                 | QA   | done | -                                                                                      |
| 6   | 型の grade の再実行                                                     | QA   | open | executor は grade を起動できない。完了条件のとおり、run の後にオーケストレーターが行う |

## 5. 対応結果

### 5.1. 実施内容

変更はすべて cli の `docs/ja/specdojo/` にあり、`status` は `draft` のままである。

- K-08 要求の母集団と担保先（`cbt-contracts`）
  - 「概要」に検査の母集団の表を置く。文書の全項目を `母集団` か `外す` のどちらかに入れ、どちらにもない項目は検討漏れとする。
  - 章「対象外と担保先」を足した。担保がなければ `なし` と、受け入れた判断の追跡先を書く。
  - `cbt-consistency` のトレースの対象も、この母集団に限ると揃えた。
- K-04 関門の例外（`cbt-policy`「段と関門」）: 認める段・認める場合・決める役割（人）・期限を示し、登録簿の `decision` に残す。例外で通した契約は合格と別に数える。認めないなら 1 行でそう書く。`cbt-consistency` の妥当性の関門にも、この例外があると添えた。
- K-07 内部の部品のテスト（`cbt-test-code`「テストの名前と契約」）: 決めた 1 つの置き場に限り照合の外に置く。失敗 0 件は自分の契約のテストの関門に含め、契約の合格の根拠には数えない。外から見える約束の不具合は、正本へ書き足して契約の行にする。
- `cbt-test-code` の recipe の major 2 件
  - 「相手の契約の記録」の問いへの回答を確かめる繰り返しを、全体の作成手順・レビュー観点・仕上げチェックから外した。深掘りの手順は、代役の応答から実物の検証の結果までを逆にたどる固有の手順に替えた。
  - rulebook への参照をやめ、annotation での書き方、存在しない要求の検出、母集団の外の参照とテストの無い要求の区別を、問い・コツ・例で書いた。
- あわせて、`cbt-contracts` の recipe に残っていた rulebook への参照を、recipe だけで読める文に直した。`deliverables-reference` の契約一覧の行に、足した 2 つを書いた。

### 5.2. PJR-6FRM が読む節

| 読むもの         | 節                                                                                       | 読み方                                                                                                                |
| ---------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 検査の母集団     | 契約一覧の「概要」の表                                                                   | 列は要求の文書・項目・扱い・理由。項目はコードスパンを `、` で区切るか `すべて`。扱いが `母集団` の行だけを分母にする |
| 対象外           | 契約一覧の「対象外と担保先」の表                                                         | 列は対象外・理由・担保先。人が読む表で、照合の条件には使わない                                                        |
| 照合の外の置き場 | テストの実装の「テストの名前と契約」の箇条書き「内部の部品のテストの置き場（照合の外）」 | コロンの後のコードスパン 1 つがディレクトリ。`なし` なら照合の外はない                                                |

列と書式の決まりは、[[specdojo:cbt-contracts-rulebook]] の「検査の母集団の表」「対象外と担保先の列」と、[[specdojo:cbt-test-code-rulebook]] の「テストの名前と契約」にある。

### 5.3. 字数

grade の数え方に合わせて `grep` で数え、frontmatter の分を引いた概算である。確定値は grade の `size_metrics` とする。どれも 5,000 字以内に収まる。

| 文書                          | 変更前 | 変更後            |
| ----------------------------- | ------ | ----------------- |
| `cbt-policy` の rulebook      | 4,980  | 4,990             |
| `cbt-contracts` の rulebook   | 3,620  | 4,680             |
| `cbt-consistency` の rulebook | 4,040  | 4,070             |
| `cbt-test-code` の rulebook   | 6,490  | 5,000 弱（4,995） |
| `cbt-contracts` の sample     | 4,920  | 4,990             |

`cbt-test-code` の rulebook は、PJR-6RTB で超えていた分を戻すため全体を書き直した。削ったのは、章の表と小節、小節と記述ガイド・禁止事項の間の言い直しと、例のコードである。`cbt-policy` では、用語の定義の言い直しと、レポートから決められない関門の条件を禁じる行（「段と関門」の本文と同じ内容）を削った。

### 5.4. 残課題と申し送り

- 型の grade の再実行は、run の後にオーケストレーターが行う。`cbt-policy`・`cbt-test-code` の rulebook と `cbt-contracts` の sample は上限に近い。次に足す K-03・K-05・K-06 は `cbt-policy` に章や節を足す案なので、先に削る箇所を決めるか、上限を見直す必要がある。
- PJR-6FRM の段 1 の起票の前に、次を設計へ反映する。
  - 母集団を契約一覧の表から読むか、設定の `requirements` に書いて表と突き合わせるかを決める。
  - 照合の外の置き場のテストを `unlisted-test` にせず、件数と失敗だけを別に示す。
  - 表の wikilink の ID（例: `specdojo:bac-sample`）と、tag の要求文書 ID（例: `bac-sample`）の対応のさせ方を決める。
  - 例外で通したことは登録簿にだけ残るため、派生レポートの `all_passed` は例外でも変えない。
- _ASSUMPTION_: `cbt-policy` の sample の例外の条件（検証環境の停止だけ、最長 7 日）と、`cbt-contracts` の sample の担保先は、架空の店に合わせて仮に置いた例である。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-cmz2-cbt-gap-analysis|PJR-CMZ2]]
- 先行: [[prj-0001:pjr-6rtb-cbt-k01-k02|PJR-6RTB]]
- 影響先の設計: [[prj-0001:pjr-6frm-test-docs-cbt-report-design|PJR-6FRM]]
- 変更した型: [[specdojo:cbt-policy-rulebook]]、[[specdojo:cbt-contracts-rulebook]]、[[specdojo:cbt-test-code-rulebook]]、[[specdojo:cbt-consistency-rulebook]]
