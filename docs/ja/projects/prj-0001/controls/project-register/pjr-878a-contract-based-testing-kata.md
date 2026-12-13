---
specdojo:
  id: prj-0001:pjr-878a-contract-based-testing-kata
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: decided
  priority: high
  registered_at: "2026-12-13T08:32:05Z"
  completed_at: "2026-12-13T10:23:33Z"
  conclusion: 選択肢 A（Contract-Based Testing で試験の型を組み直す）。契約は Beugnard の 4 階層、受入はシナリオの契約のテスト、非機能はサービスの品質の契約、V 字モデルの対応表は作らない
  derived_from:
    - PJR-ABY4
---

# PJR-878A 試験の型を Contract-Based Testing の考え方で組み直すか

## 1. 背景

試験の型（kata-wave-3、PJR-ABY4）は、V 字モデルの工程（単体・内部結合・システム・外部結合・受入）ごとに、全体の index と対象別の型を持つ 13 種類で、rulebook と sample を合わせて約 17 万字ある。観点・条件の立て方や境界・依存の扱いが 5 つの index に工程ごとに繰り返され、vitest のテストコードが正本になるケースの一覧も文書に持つため、重く、何を確かめるかという要点が見えにくい。

利用者（indie）は 2026-12-13 に、テストを「契約とのテスト」として捉え直し、自動テストを前提にコンパクトで分かりやすい型にすることを提起した。独自の概念は極力作らない方針のため、既存の方法論の用語で組み立てられるかを確かめた。

## 2. 入力

- 利用者の問題提起（2026-12-13、indie）: 試験の型はセオリーどおりだがかなり重厚で読みにくく、ポイントも分かりにくい。vitest などの自動テストを前提に、もっと短くできないか
- 利用者の考え方（2026-12-13、indie）: テストは契約とのテストで、契約が手の内なのが単体・内部結合、手の内でないのが外部結合。契約には静的なものと、文脈がある場合の動的なものがある。契約が OK なら smoke をする。契約の誤り・契約間の不整合もあるので、契約自体の整合性を確かめる
- 利用者の方針（2026-12-13、indie）: 独自の概念は極力作らない。オーケストレーターの調べでは、1 つの名前で全体をまとめた方法論は見つからず、要素は既存の方法論（Contract-Based Design の assume-guarantee と両立性・詳細化、Design by Contract と contract-based testing（AutoTest）、Contract Testing・Consumer-Driven Contracts（Fowler・Pact）、Contract-Driven Development（Specmatic）、Only mock types you own（GOOS）、smoke テスト）の用語で言い表せる
- 今の型の大きさ（2026-12-13 の実測、空白を除く）: sample は tsp-index 8,098 字、各工程の index 6,655〜9,927 字、対象別 2,617〜4,155 字、trc-requirements-to-tests 6,506 字、imp-test 4,371 字。rulebook は 4,738〜8,140 字。5 つの index に観点・条件の立て方などの共通の記述が工程ごとに繰り返され、ケースの一覧を文書にも持つ

## 3. 検討した選択肢

| 選択肢 | 内容                                                                                           | 利点                                                                                                                                                                                                                                     | 懸念                                                                                                                                                                                            |
| ------ | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A      | 「Contract-Based Testing」を全体をまとめる名前として使い、試験の型を契約を軸に組み直す（推奨） | 試験の型の全体を「契約に対して確かめる」の一言で説明でき、契約の整合 → 契約のテスト → smoke の関係が見える。既にある言葉（AutoTest の論文の contract-based testing）なので造語に見えない。ケースはコードを正本にし、文書を大きく減らせる | 既にある意味（契約を合否の判定に使う DbC 流のテスト）より範囲が広く、読み手の思い浮かべる範囲がずれうる。名前の似た Contract Testing（Pact など）と混同しやすいため、定義で区別を書く必要がある |
| B      | 名前を付けず、既存の用語を並べて試験の型を組み直す                                             | 範囲の取り違えが起きない                                                                                                                                                                                                                 | 全体の考え方が一言で伝わらず、要点が見えにくいまま残る                                                                                                                                          |
| C      | 今の工程別の 13 種類の型を保ち、繰り返しの削減だけを行う                                       | 組み直しの手間がない。V 字モデルの工程ごとの成果物を求める現場に、そのまま合う                                                                                                                                                           | 重さと要点の見えにくさの根（工程で分けること・ケースの書き出し）が残る                                                                                                                          |

A と B に共通する組み立て（各要素は既存の用語で定義し、出典を付ける）:

- 契約: 自分が保証する契約（guarantee、owned）と、相手に前提とする契約（assumption、unowned）。それぞれに、構造の契約（型・schema）と振る舞いの契約（事前・事後条件、状態の遷移・呼ぶ順番）がある。
- 段: 契約の整合（両立性・詳細化・版の間の後方互換。Contract-Based Design、Contract-Driven Development） → 自分が保証する契約のテスト（Design by Contract の契約を oracle にしたテスト。単体・内部結合） → 相手に前提とする契約のテスト（Contract Testing・Consumer-Driven Contracts。外部結合） → smoke。
- A の定義の例: 「Contract-Based Testing は、契約ごとに、契約の整合 → 自分が保証する契約 → 相手に前提とする契約 → smoke の順で確かめるテスト」。まとめの名前は既存の方法論を組み合わせる SpecDojo の呼び方で、確立した 1 つの方法論ではないことを書く。下位の用語は新しく作らない。

型の組み直しの範囲の目安（A・B）:

| 新しい型（案）     | 中身                                                                                                  | 今の型からの移り先                               |
| ------------------ | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| テスト方針         | 契約の分け方、自動テストの範囲、関門（契約の整合 → 契約のテスト → smoke）、自動化しないものとその理由 | tsp-index と 5 つの index の共通部分             |
| 契約一覧           | 契約ごとに、保証か前提か、構造か振る舞いか、正本の文書、テストの置き場                                | utc・itc・etc の対象別の「何を確かめるか」       |
| 契約の整合性の確認 | 契約どうしの食い違いを何で確かめるか（型・schema・文書間の照合・トレース）                            | trc-requirements-to-tests の一部と新しい部分     |
| smoke              | 通しで確かめる最小の道筋と関門の条件                                                                  | stc と atc の一部                                |
| テストの実装       | vitest の書き方の決まり（テスト名＝契約、代役の扱い、外部の契約の記録の更新）                         | imp-test と各 index の「テストコードの共通規則」 |

## 4. 決定内容

- 選択肢 A を採る。「Contract-Based Testing」を試験の型の全体をまとめる名前として使い、契約を軸に型を組み直す。まとめの名前は既存の方法論を組み合わせる SpecDojo の呼び方で、確立した 1 つの方法論ではないことを定義に書く。下位の用語は新しく作らない。
- 契約の階層は Beugnard ほか「Making Components Contract Aware」（IEEE Computer、1999）の 4 階層（構文・振る舞い・同期・サービスの品質）に従う。構文は静的な契約、振る舞いと同期は動的な契約、サービスの品質は非機能の契約に当たる。
- 受入はシナリオの契約のテストとして扱う（ATDD・BDD、Specification by Example の Given-When-Then のシナリオ）。smoke とは分ける。シナリオの契約そのものが妥当か（validation）は人が確かめ、契約自体の整合性を確かめる段に置く。
- 性能・セキュリティなどの非機能も、サービスの品質の契約（目標値・守るべき条件）として契約のテストに含める。負荷試験など commit ごとに流せないものは、流す頻度だけを分ける。探索的テストは契約に対するテストではなく、見つかったことを契約の書き足しにつなげるものとして位置づける。
- V 字モデルの工程との対応表は作らない。テスト方針の rulebook に用語の対応を数行だけ書く。工程ごとのビューが必要になったら、そのとき別に起票する。
- PJR-ABY4 の試験の型 13 種類は ready に上げない。2026-12-13 の型の grade の結果は組み直しの材料として使う。

## 5. 採択理由

- 名前を付けると試験の型の要点を一言で示せ、既存の言葉（AutoTest の contract-based testing）なので造語に見えない。
- 受入・非機能・静的と動的の分け方を、既存の出典（ATDD・BDD、Beugnard の 4 階層）で説明でき、独自の概念を作らずに済む。
- V 字モデルの対応表は SpecDojo の運用に要らず、後から足せるため、型を軽く保つ方を採った。

## 6. 承認

- indie が 2026-12-13 に承認した（選択肢 A、受入はシナリオの契約のテスト、非機能はサービスの品質の契約、V 字モデルの対応表は作らず用語の対応だけ書く）。

## 7. 影響範囲とフォローアップ

- 決めること（利用者）: 選択肢 A・B・C のどれを採るか。あわせて次を決める。
  - 人が判断する受入（atc）を smoke に含めるか、別に残すか。
  - 性能・セキュリティ・使いやすさ・探索的テストを、契約一覧に「品質の契約（目標値）」として載せるか、別に扱うか。
  - V 字モデルの工程との対応表を、新しい型から出せるようにするか。
- PJR-ABY4: 組み直す場合、今の 13 種類の rulebook を ready に上げない。2026-12-13 の型の grade（run aby4-kata-inplace-20261213）の結果は、組み直しの材料として使う。
- A・B を採る場合: kata の整備の epic を起票し、新しい型の rulebook・sample・recipe・template を作り、型そのもの（rulebook と sample の組）を grade する。今の 13 種類は、新しい型の確定後に deprecated にする。参照元（成果物カタログ・track・型の一覧）を合わせて直す。

- 2026-12-13 の型の grade（run aby4-kata-inplace-20261213、in-place、sol-review-executor）の結果: 試験の型 13 種類の rulebook と sample の 26 件のうち 23 件が pass（87〜98 点）、rulebook の 3 件（tsp-index 94・trc-requirements-to-tests 90・utc 91）が needs-work（major 計 4 件）。major には、tsp-index の「ケースの正本がテストコードか対象別カタログか」が参照先の標準と食い違う指摘、trc の同じ判断の 3 か所での言い直しが含まれ、組み直しの材料になる。`--worktree` の grade は PJR-QQRN の退行で使えなかった。

## 8. 関連ドキュメント

- [[prj-0001:pjr-aby4-kata-wave-3|PJR-ABY4]]（試験の型の整備 第 3 波）
- Contract-Based Design: <https://nowpublishers.com/article/DownloadSummary/EDA-053>、<https://www.arxiv.org/pdf/0706.1456>
- Design by Contract と contract-based testing（AutoTest）: <https://www.academia.edu/82538690/Programs_That_Test_Themselves>
- Contract Testing・Consumer-Driven Contracts: <https://martinfowler.com/bliki/ContractTest.html>、<https://www.martinfowler.com/articles/consumerDrivenContracts.html>
- Contract-Driven Development: <https://www.infoq.com/articles/contract-driven-development>
- Only mock types you own: <https://testing.googleblog.com/2020/07/testing-on-toilet-dont-mock-types-you.html>
- Testing Trophy（静的な検査を土台に置く）: <https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications>
- Making Components Contract Aware（Beugnard ほか、IEEE Computer、1999）: <https://doi.org/10.1109/2.774917>
- Specification by Example（Gojko Adzic）: <https://gojko.net/books/specification-by-example/>
