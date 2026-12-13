---
specdojo:
  id: prj-0001:pjr-vkkv-cbt-consistency-rulebook
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: BA
  registered_at: "2026-12-13T12:24:47Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-13T14:12:52Z"
  conclusion: cbt-consistency の rulebook を cli feature/kata に draft で作った（7 章、cbt-policy を参照し定義を言い直さない、5,000 字以内）。型の grade は sample が要るため、schedule kata-contract-testing の型の grade の段で rulebook と sample の組で行う
  derived_from:
    - PJR-ZQB8
---

# PJR-VKKV Contract-Based Testing の型 cbt-consistency（契約の整合性の確認）の rulebook を作る

## 1. 概要

cbt-policy に沿って、契約の整合性の確認の型の rulebook を作る。中身: 契約どうしの食い違い（両立性・詳細化・版の間の後方互換、シナリオの契約の妥当性）を何で確かめるか（型・schema・文書間の照合・トレース・人の確認の記録）を決める型。trc-requirements-to-tests の一部を引き継ぐ

## 2. 入力

- PJR-878A の決定と、土台の型 cbt-policy（cli の feature/kata、PJR-94D8 で grade 100）の定義・用語・段・関門に従う。型の ID は cbt-consistency（PJR-1D7Y の executor が選んだもの）
- PJR-1D7Y で、カタログの検査が宣言した rulebook の実在を求めるため、新しい型の rulebook は schedule より先に todo で作ることにした（2026-12-13、オーケストレーター）。sample・recipe・template は後の schedule で作る

## 3. 完了条件

- cli の `docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md` が新しく作られ、ID は `specdojo:cbt-consistency-rulebook`、`status: draft`。frontmatter の `sample` は `specdojo:cbt-consistency-sample`、`recipe`・`template` は `undecided` とする（後の schedule で作る）。
- 中身: 契約どうしの食い違い（両立性・詳細化・版の間の後方互換、シナリオの契約の妥当性）を何で確かめるか（型・schema・文書間の照合・トレース・人の確認の記録）を決める型。trc-requirements-to-tests の一部を引き継ぐ
- cbt-policy の定義・用語・段・関門を言い直さず参照する。出典のない下位の用語を新しく作らない。ケースの一覧を文書に書き写さない。V 字モデルの工程ごとに章を立てない。
- Rulebook 記述標準の章立てに合わせ、記述ガイドに章ごとの判断の基準と良い例・悪い例を書く。今の工程別の型（tsp-index・utc・itc・stc・etc・atc・trc-requirements-to-tests・imp-test）から引き継いだ内容と、引き継がなかった内容とその理由を対応結果に書く。
- grade の数え方（frontmatter と表の区切り行を除き空白を除く）で 5,000 字以内に収まっている。
- `pm-review-viewpoints.yaml` など、新しい rulebook を足すと直す必要のある一覧を直している。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。
- 型の grade は、run の後にオーケストレーターが流す（executor は行わない）。sample・recipe・template はこの項目では作らない。

## 4. 作業内容

| No  | 作業                                                                                                                                                                                                  | 担当               | 状態 | メモ                                                                                                         |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------------------------------ |
| 1   | cbt-policy・cbt-contracts・cbt-smoke・cbt-test-code と、引き継ぎ元の trc-requirements-to-tests・tsp-index・utc・itc・stc・etc・atc（対象別と index）・imp-test を読み、整合性の確認の型の範囲を決める | BA                 | done | 引き継いだもの・引き継がなかったものは対応結果に書いた                                                       |
| 2   | cli に `docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md` を新しく作る                                                                                                                          | BA                 | done | `status: draft`、`sample` は `specdojo:cbt-consistency-sample`、`recipe`・`template` は `undecided`          |
| 3   | 新しい rulebook を足すと直す一覧を直す                                                                                                                                                                | BA                 | done | cli の `pm-review-viewpoints.yaml` の `confirmed_default` 2 か所に足した                                     |
| 4   | 字数を確かめ、整形する                                                                                                                                                                                | BA                 | done | 空白・frontmatter・表の区切り行を除いて約 3,700 字（上限 5,000 字）。prettier で整形し、markdownlint は 0 件 |
| 5   | 型の grade                                                                                                                                                                                            | オーケストレーター | open | 個票の完了条件どおり run の後にオーケストレーターが流す。executor は行わない                                 |

## 5. 対応結果

### 5.1. 実施内容

- cli に `specdojo:cbt-consistency-rulebook`（`docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md`、`status: draft`）を新しく作った。章は Rulebook 記述標準の標準章構成（全体方針・位置づけ・ファイル命名・ID規則・推奨 Frontmatter 項目・本文要件・記述ガイド・禁止事項）に合わせた。
- 成果物 `cbt-consistency` の本文は、概要・確かめ方の一覧・人の確認の記録・メモ / 将来課題とした。確かめ方の一覧は 1 行 1 つの突き合わせの表（突き合わせる契約・種類・手段・合否の決め方・流す契機・結果の置き場）で、種類は cbt-policy の契約の整合の段の両立性・詳細化・後方互換と、シナリオの契約の妥当性に限った。手段は型検査・schema 検証・schema の差分検査・トレースを先に選び、文書間の照合と人の確認の記録は検査で測れない突き合わせだけに理由付きで使う決まりにした。
- 行を置く基準を決めた: 契約一覧の前提の行には両立性（相手の保証が手に入らなければ相手に前提とする契約のテストに委ね、メモに書く）、上位の契約を分けたものには詳細化（トレースで、存在しない ID の参照とテストの無い契約を失敗に数える）、公開した版のある契約には後方互換（schema の差分検査）、シナリオの契約には妥当性（人の確認の記録）。
- 人の確認の記録は、対象の正本の ID と版・判断（妥当・不適合・保留）・判断した役割と日付・根拠を残し、cbt-policy の関門の既定どおり対象の版に妥当の記録があるときだけ通す。不適合は正本の修正に、保留は登録簿の項目につなげる。
- 契約・4 階層・保証と前提・両立性と詳細化・段・関門の定義は cbt-policy を参照し、言い直していない。下位の用語は新しく作らず、ケースや見つかった食い違いの一覧を書き写さず、工程ごとの章を立てていない。記述ガイドは本文の 2 つの章（確かめ方の一覧・人の確認の記録）ごとに判断の基準と良い例・悪い例を置いた。
- cli の `docs/ja/specdojo/defaults/pm-review-viewpoints.yaml` の `confirmed_default` 2 か所（cbt の兄弟の型と同じ一覧）に `specdojo:cbt-consistency-rulebook` を足した。cbt の型を参照するほかの一覧（成果物カタログ・テストなど）は cli に無いことを確かめた。

### 5.2. 引き継いだ内容

- trc-requirements-to-tests の検査 2 つ（存在しない ID の参照、テストの無い要求）を、詳細化の行のトレースで失敗に数える条件にした。存在しない ID を CI で失敗させる運用も同じ扱いにした。
- trc-requirements-to-tests の「生成した表を手で直さない」「正本との二重管理をしない」を、検査の結果や食い違いの一覧を文書に書き写さない禁止事項にした。
- tsp-index の外部 I/F の「契約（スキーマ・コード値・エラー形式・タイムアウト/リトライ・冪等性）」の扱いの合意を、相手の保証が手に入る場合の両立性の行と、手に入らない場合に相手に前提とする契約のテストへ委ねる扱いにした。
- itc-index のスキーマ・マイグレーションの妥当性の観点のうち、版の間で schema が変わることへの確認を、後方互換の行（schema の差分検査）にした。
- utc-index の「`tsp-index` と対象範囲・除外理由を照合し、責務境界に矛盾がないこと」を、文書間の照合の手段として位置づけた。

### 5.3. 引き継がなかった内容と理由

- trc-requirements-to-tests の `@req:` tag の書式・生成の手順・マトリクスの標準列・充足状況の判定・`specdojo test-docs generate`: テストの実装の型（`cbt-test-code`）が要求の ID の tag を trc-requirements-to-tests の書式と検査に従うと決めているため、本書は参照して関門での使いどころだけを決めた（決め直すことを禁止事項にした）。
- trc-requirements-to-tests の項目単位で結ぶ範囲（受入・総合だけ）と段の割り当て: 契約と段の対応は契約一覧の「段」の列と cbt-policy が扱うため。
- utc・itc・stc・etc・atc の観点・条件の立て方・テストの一覧・実行結果のサマリ・優先度別の合格基準: 契約のテストの段のケースと結果の正本はテストコードとレポートで、整合性の確認の型の範囲ではないため。
- atc の判定の流れ・条件付き受入: シナリオの契約の妥当性は人の確認の記録で妥当・不適合・保留を残し、cbt-policy の関門の既定（不適合・保留では通さない）に従うため、条件付きで通す扱いは持ち込まなかった。
- imp-test のテストコードの書き方: テストの実装の型（PJR-6M34）が扱うため。

### 5.4. 残課題

- 型の grade は run の後にオーケストレーターが流す。sample（`specdojo:cbt-consistency-sample`）・recipe・template は PJR-1D7Y の schedule で作る。
- cli の `docs/ja/specdojo/defaults/generated/pm-review-viewpoints.md` は生成物のため直していない。表示を合わせるには yaml-pages を作り直す。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）は runner が流す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-878a-contract-based-testing-kata|PJR-878A]]（Contract-Based Testing を採る決定）
- [[prj-0001:pjr-1d7y-kata-contract-testing-schedule|PJR-1D7Y]]（型の schedule）
- cli の `specdojo:cbt-policy-rulebook`・`specdojo:cbt-contracts-rulebook`・`specdojo:cbt-consistency-rulebook`・`specdojo:trc-requirements-to-tests-rulebook`（project 側の specdojo には未収録のためバッククォートで記載）
