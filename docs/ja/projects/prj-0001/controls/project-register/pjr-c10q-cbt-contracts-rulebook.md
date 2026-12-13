---
specdojo:
  id: prj-0001:pjr-c10q-cbt-contracts-rulebook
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
  registered_at: "2026-12-13T12:24:11Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-13T14:12:37Z"
  conclusion: cbt-contracts の rulebook を cli feature/kata に draft で作った（7 章、cbt-policy を参照し定義を言い直さない、5,000 字以内）。型の grade は sample が要るため、schedule kata-contract-testing の型の grade の段で rulebook と sample の組で行う
  derived_from:
    - PJR-ZQB8
---

# PJR-C10Q Contract-Based Testing の型 cbt-contracts（契約一覧）の rulebook を作る

## 1. 概要

cbt-policy に沿って、契約一覧の型の rulebook を作る。中身: 契約ごとに、自分が保証する契約か相手に前提とする契約か、4 階層のどれか、契約の正本の文書、テストの置き場を一覧にする型。今の utc・itc・etc の対象別の「何を確かめるか」を引き継ぐ

## 2. 入力

- PJR-878A の決定と、土台の型 cbt-policy（cli の feature/kata、PJR-94D8 で grade 100）の定義・用語・段・関門に従う。型の ID は cbt-contracts（PJR-1D7Y の executor が選んだもの）
- PJR-1D7Y で、カタログの検査が宣言した rulebook の実在を求めるため、新しい型の rulebook は schedule より先に todo で作ることにした（2026-12-13、オーケストレーター）。sample・recipe・template は後の schedule で作る

## 3. 完了条件

- cli の `docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md` が新しく作られ、ID は `specdojo:cbt-contracts-rulebook`、`status: draft`。frontmatter の `sample` は `specdojo:cbt-contracts-sample`、`recipe`・`template` は `undecided` とする（後の schedule で作る）。
- 中身: 契約ごとに、自分が保証する契約か相手に前提とする契約か、4 階層のどれか、契約の正本の文書、テストの置き場を一覧にする型。今の utc・itc・etc の対象別の「何を確かめるか」を引き継ぐ
- cbt-policy の定義・用語・段・関門を言い直さず参照する。出典のない下位の用語を新しく作らない。ケースの一覧を文書に書き写さない。V 字モデルの工程ごとに章を立てない。
- Rulebook 記述標準の章立てに合わせ、記述ガイドに章ごとの判断の基準と良い例・悪い例を書く。今の工程別の型（tsp-index・utc・itc・stc・etc・atc・trc-requirements-to-tests・imp-test）から引き継いだ内容と、引き継がなかった内容とその理由を対応結果に書く。
- grade の数え方（frontmatter と表の区切り行を除き空白を除く）で 5,000 字以内に収まっている。
- `pm-review-viewpoints.yaml` など、新しい rulebook を足すと直す必要のある一覧を直している。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。
- 型の grade は、run の後にオーケストレーターが流す（executor は行わない）。sample・recipe・template はこの項目では作らない。

## 4. 作業内容

| No  | 作業                                                                                   | 担当               | 状態 | メモ                                                                                 |
| --- | -------------------------------------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------ |
| 1   | cbt-policy と今の工程別の型（tsp-index・utc・itc・etc・stc・atc・trc・imp-test）を読む | BA                 | done | 引き継ぐ内容と引き継がない内容は対応結果に書いた                                     |
| 2   | cli の `docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md` を作る                   | BA                 | done | `status: draft`、grade の数え方で 2,763 字                                           |
| 3   | `pm-review-viewpoints.yaml` の 2 つの `confirmed_default` に足す                       | BA                 | done | `vp-ba-business-value`・`vp-arc-single-responsibility`                               |
| 4   | prettier・markdownlint で新しい rulebook を確かめる                                    | BA                 | done | 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test`）は runner が流す |
| 5   | 型の grade                                                                             | オーケストレーター | open | executor は行わない。run の後にオーケストレーターが流す                              |

## 5. 対応結果

### 5.1. 実施内容

- cli に `specdojo:cbt-contracts-rulebook`（`status: draft`、`sample: specdojo:cbt-contracts-sample`、`recipe`・`template` は `undecided`）を作った。章立ては Rulebook 記述標準に合わせ、全体方針・位置づけ・ファイル命名・ID規則・推奨 Frontmatter 項目・本文要件・記述ガイド・禁止事項とした。
- 本文要件は、概要・契約一覧・該当なしの組・メモの 4 章とし、契約一覧の列を「契約・保証か前提か・階層・正本・確かめること・段・テストの置き場」とした。定義・用語・段・関門は [[specdojo:cbt-policy-rulebook|テスト方針（Contract-Based Testing）作成ルール]] を参照し、言い直していない。
- 記述ガイドは、契約一覧と該当なしの組の 2 章に、判断の基準と良い例・悪い例を置いた。
- 文字数は grade の数え方（frontmatter と表の区切り行を除き、空白を除く）で2,763 字で、5,000 字以内に収まる。
- `pm-review-viewpoints.yaml` の `vp-ba-business-value` と `vp-arc-single-responsibility` の `confirmed_default` に、cbt-policy と同じ扱いで足した（cbt-policy を足したときに直した一覧はこの 2 か所だけだった）。生成ページ（`generated/`）は git 管理外のため直していない。

### 5.2. 今の型から引き継いだ内容

- utc・itc・etc の index の対象の表の「根拠仕様」「テストコードの場所」→ 契約一覧の「正本」「テストの置き場」の列。仕様の文書の単位で結び、テストごとに要求の ID を付けない決まり → 契約の行を正本の文書と見出し・要件の ID で識別し、独自の契約 ID を付けない決まり。
- 観点の型（正常・例外・状態遷移・I/F の契約・非機能、永続化の整合、失敗モードのタイムアウト・再送・冪等）→ 記述ガイドの「確かめること」の候補。正本に書かれたものだけを載せる形にした。
- 「1 観点＝1 合否命題」→ 「確かめること」を 1 つの命題で決められる形の要約にする決まり。
- 観点を主担当の term に 1 つ割り当て、テストコードの場所を term の間で重ねない決まり → 1 つの契約のテストを 1 か所にまとめる決まり。
- 採用の根拠（上位仕様の明示要求など）を書く決まり → 正本のある契約だけを載せる決まり。
- 対象外を理由と代替とともに書く決まり → 「該当なしの組」の章（cbt-policy の記述ガイドの「ない組は該当なしと理由」に合わせた）。
- 外部の失敗モード・応答時間などの非機能の観点 → サービスの品質の階層の行と、段の列に流す頻度を添える決まり。

### 5.3. 引き継がなかった内容と理由

- 対象別のテストの一覧・生成したビュー・実行結果のサマリ・生成の手順（utc・itc・etc）: ケースと実行結果の正本はテストコードとレポートで、cbt-policy がケースの一覧を文書に書き写すことを禁じるため。
- 自動化しないテストのケースの表と `case_id`（utc・itc・etc）: 人が確かめるものは cbt-policy の「人が確かめるもの」で扱うため。
- 対象外の表の代替レベル（UT・IT・ET・ST・AT）と工程ごとの対象の括り方・分割の数値の目安: V 字モデルの工程ごとに分けることを PJR-878A と cbt-policy が禁じるため。
- 条件（入力・状態・環境）の立て方と組み合わせの決まり、観点・条件の分配表: ケースの具体に当たり、テストコードの書き方として後の型（テストの実装、cbt-test-code）で扱うため。
- 依存の扱い（実 DB・Stub・Mock の使い分け、実接続と疑似化、秘密情報の扱い）: cbt-policy の「テストダブルと環境」が正本のため。
- テストコードの共通規則（`describe` の観点名・テスト名・`skip` の指定・外部 ID の annotation・レポートの形式）と imp-test の書き方: 後の型（テストの実装）で扱うため。
- 実行運用メモ（etc）: テストの実装か smoke の型で扱う内容のため。
- tsp-index の全体方針・関門、stc・atc のシナリオと通しの確認: cbt-policy と後の型（smoke）で扱うため。
- trc-requirements-to-tests の要求とテストの対応の表: 契約どうしの照合は後の型（契約の整合性の確認）で扱うため。契約一覧の「正本」の列が要求からテストの置き場までを辿る役を担う。

### 5.4. 決めた点（申し送り）

- _ASSUMPTION_: 段の列は cbt-policy の段の名前をそのまま使い、受入のシナリオをどの組（保証か前提か・階層）に置くかは rulebook で決めていない。sample を作る段で迷いが出たら、cbt-policy の契約の分け方の方へ書き足すかを判断する。
- _ASSUMPTION_: 「該当なしの組」は章の名前で、新しい用語ではない（cbt-policy の記述ガイドの「該当なし」に合わせた）。grade で用語の新設と指摘されたら言い方を見直す。
- 型の grade は run の後にオーケストレーターが流す（作業内容の 5 行目）。sample・recipe・template は後の schedule（PJR-1D7Y の track）で作る。

## 6. 関連ドキュメント

- [[prj-0001:pjr-878a-contract-based-testing-kata|PJR-878A]]（Contract-Based Testing で組み直す決定）
- [[prj-0001:pjr-94d8-contract-testing-policy-kata|PJR-94D8]]（土台の型 cbt-policy）
- [[prj-0001:pjr-1d7y-kata-contract-testing-schedule|PJR-1D7Y]]（後続の schedule）
- [[specdojo:cbt-policy-rulebook|テスト方針（Contract-Based Testing）作成ルール]]
- 成果物: `specdojo:cbt-contracts-rulebook`（cli の `docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md`）
