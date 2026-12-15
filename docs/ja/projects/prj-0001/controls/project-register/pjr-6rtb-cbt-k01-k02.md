---
specdojo:
  id: prj-0001:pjr-6rtb-cbt-k01-k02
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: QA
  registered_at: "2026-12-15T09:59:43Z"
  completed_at: "2026-12-15T10:39:04Z"
  conclusion: "K-01（人が行うテストの記録: policy の人が確かめるもの、contracts の列、test-code の節、consistency の数え方）と K-02（test-code のケースの選び方）を CBT の型に足し、recipe・sample・template と nfr-usability の sample を揃えた（cli 2c03886）。cbt-test-code の rulebook は 6,485 字で 5,000 字を超える（理由は対応結果）"
  derived_from:
    - PJR-CMZ2
---

# PJR-6RTB CBT の型に人が行うテストの記録とケースの選び方を足す（K-01・K-02）

## 1. 概要

PJR-CMZ2 の抜けの高の 2 件。人が行うテストの手順・合格の条件・記録と、境界値・同値分割などのケースの選び方を CBT の型に足す

## 2. 入力

- 2026-12-15、indie が PJR-CMZ2 の推奨（K-01〜K-09 を全部採る、K-07 は照合の外を認める、足す順は K-01・K-02 → K-08・K-04・K-07 → 残り）を承認

## 3. 完了条件

- PJR-CMZ2 の対応結果「抜けと足す案」の K-01（人が行うテストの手順・合格の条件・記録）と K-02（ケースの選び方）を、その案のとおり Contract-Based Testing の型（cli の `docs/ja/specdojo/{rulebooks,recipes,samples,templates}/cbt-*.md`） に足している。K-01 は policy「人が確かめるもの」・contracts「契約一覧の列」・test-code「本文要件」の節「人が行うテストの記録」・test-code「テストの名前と契約」と consistency「確かめ方の一覧の列」の 4 か所、K-02 は test-code「本文要件」の節「ケースの選び方」。
- 人が確かめる行は記録のファイルを対応するテストとして数え、対象の版に合格の記録がなければ関門の合格に数えないことが、test-code と consistency で矛盾なく書かれている。ケースの一覧は文書に書かない決まりは変えない。
- recipe・sample・template を同じ変更で揃えている。nfr-usability の sample が人の確認を cbt-contracts の行につなぐ食い違い（PJR-CMZ2 の申し送り）が解消している。
- rulebook・sample は 5,000 字以内を保つ（超えるなら対応結果に字数と理由を書く）。status は draft のまま。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。
- 型の grade の再実行は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                                     | 担当 | 状態 | メモ                                                                                   |
| --- | -------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------- |
| 1   | K-01 を policy・contracts・test-code・consistency に足す | QA   | done | 4 つの rulebook を変更                                                                 |
| 2   | K-02 を test-code に足す                                 | QA   | done | 節「ケースの選び方」                                                                   |
| 3   | 4 つの型の recipe・sample・template を揃える             | QA   | done | sample は「用紙切れの報告」を 4 文書で通した                                           |
| 4   | nfr-usability の sample の食い違いを直す                 | QA   | done | 人の確認の置き場を記録のファイルにした                                                 |
| 5   | 型の grade の再実行                                      | QA   | open | executor は grade を起動できない。完了条件のとおり、run の後にオーケストレーターが行う |

## 5. 対応結果

### 5.1. 実施内容

変更はすべて cli の `docs/ja/specdojo/` にあり、`status` は `draft` のままである。

- K-01 人が行うテスト
  - `cbt-policy`「人が確かめるもの」: 対象を 3 種類に分け、流す契機・確かめる役割・記録の置き場を求めた。契約を人が確かめるテストがある段の関門は、対象の版に合格の記録があるときだけ通す。
  - `cbt-contracts`「契約一覧の列」: 「テストの置き場」に記録のファイルを書けるようにした。一部の条件だけを人が確かめるときは、別の契約の行に分ける。
  - `cbt-test-code`「人が行うテストの記録」: 記録に残す項目と、関門の合格に数える結果を決めた。
  - `cbt-test-code`「テストの名前と契約」と `cbt-consistency`「確かめ方の一覧の列」: トレースは記録のファイルの有無で対応を数え、合格かどうかはその行の段の関門で見る、と 2 つに分けた。記録がまだ合格でない行を、トレースで合格と読み違えないためである。
- K-02 ケースの選び方: `cbt-test-code` に、契約の形ごとの技法、足す順、境界と例外を必須にする契約、十分かどうかの決め方を足した。ケースの一覧を文書に書かない決まりは変えていない。
- 案にない追加: 要求の ID を付けてよい場所に、記録のファイルの「対象」を加えた。加えないと、禁止事項と記録の項目が矛盾する。
- あわせて、`nfr-usability-sample` の検証先を記録のファイルに直し、`deliverables-reference` のテストの実装の行に足した 2 章を書いた。

### 5.2. 字数

grade の数え方に合わせて `grep` で数え、frontmatter の分を引いた概算である。確定値は grade の `size_metrics` とする。

| 文書                          | 変更前（grade の値） | 変更後（概算） |
| ----------------------------- | -------------------- | -------------- |
| `cbt-policy` の rulebook      | 4,836                | 4,980          |
| `cbt-contracts` の rulebook   | 3,236                | 3,620          |
| `cbt-consistency` の rulebook | 3,821                | 4,040          |
| `cbt-test-code` の rulebook   | 5,102                | 6,490          |
| `cbt-contracts` の sample     | 4,720                | 4,920          |

- `cbt-test-code` の rulebook だけが 5,000 字を超える。変更前から 102 字超えており、承認された案が本文要件に 2 節を足すことを求め、それぞれに記述ガイドも要るためである。足した節の中の重複は削った。
- ほかの 3 つの sample も 5,000 字以内である。

### 5.3. 残課題と申し送り

- 型の grade の再実行は、run の後にオーケストレーターが行う。
- PJR-6FRM の段 1 の起票の前に、設計へ次を反映する。契約一覧の「テストの置き場」に記録のファイルを指す行が加わるため、今の設計のままでは `contract-untested` になる。記録の置き場を設定で区別し、記録のファイルの「対象」と結果を読む扱いを決める。
- `nfr-integrity`・`nfr-maintainability`・`nfr-availability`・`nfr-security-safety`・`nfr-operations`・`nfr-reliability` の 6 つの sample に、「人による確認は「測定・検証方法」の記録先」という同じ書き方が残る。この項目の対象は操作性だけのため直していない。揃えるかは別の項目で扱う。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-cmz2-cbt-gap-analysis|PJR-CMZ2]]
- 影響先の設計: [[prj-0001:pjr-6frm-test-docs-cbt-report-design|PJR-6FRM]]
- 変更した型: [[specdojo:cbt-policy-rulebook]]、[[specdojo:cbt-contracts-rulebook]]、[[specdojo:cbt-consistency-rulebook]]、[[specdojo:cbt-test-code-rulebook]]
- 食い違いを直した sample: [[specdojo:nfr-usability-sample]]
