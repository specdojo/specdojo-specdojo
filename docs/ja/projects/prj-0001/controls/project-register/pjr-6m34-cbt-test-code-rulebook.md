---
specdojo:
  id: prj-0001:pjr-6m34-cbt-test-code-rulebook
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
  registered_at: "2026-12-13T12:26:01Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-13T14:13:21Z"
  conclusion: cbt-test-code の rulebook を cli feature/kata に draft で作った（7 章、cbt-policy を参照し定義を言い直さない、5,000 字以内）。型の grade は sample が要るため、schedule kata-contract-testing の型の grade の段で rulebook と sample の組で行う
  derived_from:
    - PJR-ZQB8
---

# PJR-6M34 Contract-Based Testing の型 cbt-test-code（テストの実装）の rulebook を作る

## 1. 概要

cbt-policy に沿って、テストの実装の型の rulebook を作る。中身: vitest などのテストコードの書き方の決まり（テストの名前と契約の対応、テストダブルの扱い、相手に前提とする契約の記録の更新、レポートの出し方）を決める型。imp-test と各 index の「テストコードの共通規則」を引き継ぐ

## 2. 入力

- PJR-878A の決定と、土台の型 cbt-policy（cli の feature/kata、PJR-94D8 で grade 100）の定義・用語・段・関門に従う。型の ID は cbt-test-code（PJR-1D7Y の executor が選んだもの）
- PJR-1D7Y で、カタログの検査が宣言した rulebook の実在を求めるため、新しい型の rulebook は schedule より先に todo で作ることにした（2026-12-13、オーケストレーター）。sample・recipe・template は後の schedule で作る

## 3. 完了条件

- cli の `docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md` が新しく作られ、ID は `specdojo:cbt-test-code-rulebook`、`status: draft`。frontmatter の `sample` は `specdojo:cbt-test-code-sample`、`recipe`・`template` は `undecided` とする（後の schedule で作る）。
- 中身: vitest などのテストコードの書き方の決まり（テストの名前と契約の対応、テストダブルの扱い、相手に前提とする契約の記録の更新、レポートの出し方）を決める型。imp-test と各 index の「テストコードの共通規則」を引き継ぐ
- cbt-policy の定義・用語・段・関門を言い直さず参照する。出典のない下位の用語を新しく作らない。ケースの一覧を文書に書き写さない。V 字モデルの工程ごとに章を立てない。
- Rulebook 記述標準の章立てに合わせ、記述ガイドに章ごとの判断の基準と良い例・悪い例を書く。今の工程別の型（tsp-index・utc・itc・stc・etc・atc・trc-requirements-to-tests・imp-test）から引き継いだ内容と、引き継がなかった内容とその理由を対応結果に書く。
- grade の数え方（frontmatter と表の区切り行を除き空白を除く）で 5,000 字以内に収まっている。
- `pm-review-viewpoints.yaml` など、新しい rulebook を足すと直す必要のある一覧を直している。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。
- 型の grade は、run の後にオーケストレーターが流す（executor は行わない）。sample・recipe・template はこの項目では作らない。

## 4. 作業内容

| No  | 作業                                                                      | 担当               | 状態 | メモ                                                                |
| --- | ------------------------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------- |
| 1   | cli に `cbt-test-code-rulebook.md` を作る                                 | BA                 | done | `status: draft`、sample は宣言のみ、recipe・template は `undecided` |
| 2   | `pm-review-viewpoints.yaml` の `confirmed_default` に足す                 | BA                 | done | `vp-ba-business-value`・`vp-arc-single-responsibility` の 2 か所    |
| 3   | 大きさを grade の数え方で測る                                             | BA                 | done | 4,163 字                                                            |
| 4   | 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` など） | runner             | open | executor は流さない。run の後に親の runner が流す                   |
| 5   | 型の grade                                                                | オーケストレーター | open | run の後にオーケストレーターが流す（executor は行わない）           |

## 5. 対応結果

実施内容（2026-12-13、executor。cli リポジトリの task worktree で編集）:

- 成果物: `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`（[[specdojo:cbt-test-code-rulebook|テストの実装（Contract-Based Testing）作成ルール]]）を新しく作った。`status: draft`、`deliverable_type` は `test`、`sample` は `specdojo:cbt-test-code-sample`、`recipe`・`template` は `undecided`。
- 章立て: Rulebook 記述標準の全体方針・位置づけ・ファイル命名・ID規則・推奨 Frontmatter 項目・本文要件・記述ガイド・禁止事項。成果物の本文は「概要・テストの名前と契約・テストダブル・相手に前提とする契約の記録・状態の指定とレポート・メモ / 将来課題」とし、記述ガイドに必須の 4 章ごとの判断基準と良い例・悪い例（きぬやの販売管理 CLI・本部 API・`receipt-print`）を置いた。
- cbt-policy との関係: 契約・4 階層・保証と前提・段・関門・テストダブルの定義は全体方針で [[specdojo:cbt-policy-rulebook|テスト方針（Contract-Based Testing）作成ルール]] を参照し、言い直していない。Only mock types you own も cbt-policy のテストダブルと環境を正本とし、本書では依存ごとの代役の種類の決め方だけを置いた。新しい下位の用語は作っていない（「契約の記録」は cbt-policy の語）。ケースの一覧は文書に書き写さず、工程ごとの章も立てていない（禁止事項に置いた）。
- 付随の変更: `cli:docs/ja/specdojo/defaults/pm-review-viewpoints.yaml` の `vp-ba-business-value` と `vp-arc-single-responsibility` の `confirmed_default` に `specdojo:cbt-test-code-rulebook` を足した（どちらも既定どおり適用。index ではない 1 つの主題の文書のため単一責務の観点の除外に入れない。cbt-policy・cbt-contracts・cbt-smoke と同じ判断）。src・tests・成果物カタログに cbt の型の一覧はなく、ほかに直す一覧はなかった（grep で確認）。
- 大きさ: grade の数え方（frontmatter と表の区切り行を除き、空白を除く）で 4,163 字。

引き継いだ内容:

- 各 index（`utc-index`・`itc-index`・`etc-index`・`stc-index`・`atc-index`）の「テストコードの共通規則」から: 最上位の `describe` に観点名を付け外にテストを置かない（観点名を契約一覧の「契約」列に置き換えた）、1 テスト 1 条件×期待値のテスト名と表駆動の行名、`skip`・`todo`・`fixme` で止めて理由を書きコメントアウトしない、JUnit XML（vitest）・Playwright JSON のレポートを CI run ごとに保存、外部 ID・相関キーを annotation でレポートに残す、`case_id`・`trace_key` を付けない、属さないテストを検査で見つけて置き場を直す。
- `stc-index`・`atc-index` と [[specdojo:trc-requirements-to-tests-rulebook|トレーサビリティ（要求→テスト）作成ルール]] から: `@req:<要求文書ID>:<項目ID>` の tag はシナリオの契約のテストにだけ付け、ほかの段は仕様（契約一覧の行）の単位で結ぶ。書式と検査は trc を参照した。
- `utc-index` の「単体テスト共通の境界/依存の扱い」から: 依存（時刻・乱数・ファイル・DB・外部 API・画面の部品の API と状態とルーター）ごとに代役を決める、時刻・乱数を固定する、fake・stub・mock の使い分け。
- `cbt-smoke` から: `skip`・未実行・再実行で通ったテストを関門の合格に数えない（smoke 以外の段にも適用）。
- `imp-test` から: 契約の正本の変更をテストに追従させる考え方を、全体方針の追従対象（変えた契約の `describe` と記録を直し、見送るテストは状態の指定で止める）に置いた。

引き継がなかった内容と理由:

- 各 index の観点・条件の立て方、採用基準と対象別への分配、対象外・除外理由、優先度の tag（`@p0` など）: 何を確かめるかと段の割り当ては cbt-policy・cbt-contracts が扱い、テストの実装の決まりではないため。優先度は関門の条件（cbt-policy）で決める。
- 各 index の「自動化しない理由」: 人が確かめるものは cbt-policy の「人が確かめるもの」が正本で、言い直さないため。
- `<level>c-<term>` をテストコードとレポートから生成する前提と生成のコマンド（PJR-32BZ）: ケースの一覧を文書に持たない方針（PJR-878A）のため。レポートは関門の判定に使う。
- `itc-index`・`etc-index` の環境（DB・Queue の起動、namespace の分離、タイムアウト・再送の規定値）、`stc-index`・`atc-index` の証跡と受入環境: 環境とテストのデータの扱いは cbt-policy のテストダブルと環境・cbt-smoke の範囲で、テストコードの書き方ではないため。
- `imp-test` の影響度の尺度・影響詳細一覧・対応方針・未解決事項の表: 変更要求の影響調査というプロジェクト管理の文書で、テストコードの書き方の決まりに当たらないため。
- `tsp-index`: テストレベルと品質ゲートはテスト方針（cbt-policy）へ移っており、テストの実装の型に引き継ぐ内容はない。

残課題・次の作業:

- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）は、run の後に親の runner が流す。
- 型の grade は、run の後にオーケストレーターが流す（executor は行わない）。sample・recipe・template はこの項目では作らず、後の schedule（PJR-1D7Y）で作る。
- `_ASSUMPTION_`: 成果物の型の範囲を、cbt-smoke と同じくすべての段のテストコードに共通の書き方とした（smoke に固有の環境とデータは cbt-smoke に従う）。段ごとに型を分けたい場合は sample の段の前に見直す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-878a-contract-based-testing-kata|PJR-878A]]（Contract-Based Testing で試験の型を組み直す決定）
- [[prj-0001:pjr-94d8-contract-testing-policy-kata|PJR-94D8]]（土台の型 cbt-policy）
- [[prj-0001:pjr-1d7y-kata-contract-testing-schedule|PJR-1D7Y]]（sample・recipe・template を作る schedule）
- [[specdojo:cbt-policy-rulebook|テスト方針（Contract-Based Testing）作成ルール]]
- [[specdojo:cbt-test-code-rulebook|テストの実装（Contract-Based Testing）作成ルール]]
