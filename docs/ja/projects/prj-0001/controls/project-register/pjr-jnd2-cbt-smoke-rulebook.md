---
specdojo:
  id: prj-0001:pjr-jnd2-cbt-smoke-rulebook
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
  registered_at: "2026-12-13T12:25:23Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-13T14:13:06Z"
  conclusion: cbt-smoke の rulebook を cli feature/kata に draft で作った（7 章、cbt-policy を参照し定義を言い直さない、5,000 字以内）。型の grade は sample が要るため、schedule kata-contract-testing の型の grade の段で rulebook と sample の組で行う
  derived_from:
    - PJR-ZQB8
---

# PJR-JND2 Contract-Based Testing の型 cbt-smoke（smoke）の rulebook を作る

## 1. 概要

cbt-policy に沿って、smokeの型の rulebook を作る。中身: 配置した環境で通しで確かめる最小の道筋と、関門の条件・試験のデータの扱いを決める型。stc と atc の一部を引き継ぐ

## 2. 入力

- PJR-878A の決定と、土台の型 cbt-policy（cli の feature/kata、PJR-94D8 で grade 100）の定義・用語・段・関門に従う。型の ID は cbt-smoke（PJR-1D7Y の executor が選んだもの）
- PJR-1D7Y で、カタログの検査が宣言した rulebook の実在を求めるため、新しい型の rulebook は schedule より先に todo で作ることにした（2026-12-13、オーケストレーター）。sample・recipe・template は後の schedule で作る

## 3. 完了条件

- cli の `docs/ja/specdojo/rulebooks/cbt-smoke-rulebook.md` が新しく作られ、ID は `specdojo:cbt-smoke-rulebook`、`status: draft`。frontmatter の `sample` は `specdojo:cbt-smoke-sample`、`recipe`・`template` は `undecided` とする（後の schedule で作る）。
- 中身: 配置した環境で通しで確かめる最小の道筋と、関門の条件・試験のデータの扱いを決める型。stc と atc の一部を引き継ぐ
- cbt-policy の定義・用語・段・関門を言い直さず参照する。出典のない下位の用語を新しく作らない。ケースの一覧を文書に書き写さない。V 字モデルの工程ごとに章を立てない。
- Rulebook 記述標準の章立てに合わせ、記述ガイドに章ごとの判断の基準と良い例・悪い例を書く。今の工程別の型（tsp-index・utc・itc・stc・etc・atc・trc-requirements-to-tests・imp-test）から引き継いだ内容と、引き継がなかった内容とその理由を対応結果に書く。
- grade の数え方（frontmatter と表の区切り行を除き空白を除く）で 5,000 字以内に収まっている。
- `pm-review-viewpoints.yaml` など、新しい rulebook を足すと直す必要のある一覧を直している。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）が通る。
- 型の grade は、run の後にオーケストレーターが流す（executor は行わない）。sample・recipe・template はこの項目では作らない。

## 4. 作業内容

| No  | 作業                                                                                                              | 担当               | 状態 | メモ                                                                                                                               |
| --- | ----------------------------------------------------------------------------------------------------------------- | ------------------ | ---- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 1   | cbt-policy・cbt-contracts と、引き継ぎ元の stc・atc（対象別と index）・tsp-index を読み、smoke の型の範囲を決める | BA                 | done | 引き継いだもの・引き継がなかったものは対応結果に書いた                                                                             |
| 2   | cli に `docs/ja/specdojo/rulebooks/cbt-smoke-rulebook.md` を新しく作る                                            | BA                 | done | `status: draft`、`sample` は `specdojo:cbt-smoke-sample`、`recipe`・`template` は `undecided`                                      |
| 3   | 新しい rulebook を足すと直す一覧を直す                                                                            | BA                 | done | cli の `pm-review-viewpoints.yaml` の `confirmed_default` 2 か所（`vp-ba-business-value`・`vp-arc-single-responsibility`）に足した |
| 4   | 字数を確かめ、整形する                                                                                            | BA                 | done | 空白・frontmatter・表の区切り行を除いて約 3,300 字（上限 5,000 字）。prettier で整形                                               |
| 5   | 型の grade                                                                                                        | オーケストレーター | open | 個票の完了条件どおり run の後にオーケストレーターが流す。executor は行わない                                                       |

## 5. 対応結果

### 5.1. 実施内容

- cli に `specdojo:cbt-smoke-rulebook`（`docs/ja/specdojo/rulebooks/cbt-smoke-rulebook.md`、`status: draft`）を新しく作った。章は Rulebook 記述標準の標準章構成（全体方針・位置づけ・ファイル命名・ID規則・推奨 Frontmatter 項目・本文要件・記述ガイド・禁止事項）に合わせた。
- 成果物 `cbt-smoke` の本文は、概要・道筋・関門の条件・環境とテストのデータ・メモ / 将来課題とした。道筋は 1 行 1 本の表（道筋・通る部品と相手・観測点・根拠の契約・テストの置き場）で、主要な業務の成果ごとに最短の 1 本、配置した部品と相手を全体で 1 回以上通すことを最小の基準にした。
- 契約・段・関門・smoke テストの定義は cbt-policy を参照し、言い直していない。下位の用語は新しく作らず、ケースの一覧を書き写さず、工程ごとの章を立てていない。記述ガイドは本文の 3 つの章（道筋・関門の条件・環境とテストのデータ）ごとに判断の基準と良い例・悪い例を置いた。
- cli の `docs/ja/specdojo/defaults/pm-review-viewpoints.yaml` の `confirmed_default` 2 か所に `specdojo:cbt-smoke-rulebook` を足した。cbt を参照するほかの一覧（成果物カタログ・テストなど）は cli に無いことを確かめた。

### 5.2. 引き継いだ内容

- stc-index の「総合テスト共通の境界/環境の扱い」から: 環境の版と設定の固定、テストのデータの namespace・初期化・後始末の共通化、DB の状態・ログの相関 ID などの観測点、CI run・レポートの証跡。
- atc-index の「受入テストの環境/データ/外部依存の扱い」から: リリース候補の版（ビルド番号・タグ）と結果の紐づけ、値の列挙をデータセットの ID の参照へ寄せること、本番の業務記録への影響を排除すること。atc の「未実施・判定保留を pass に数えない」を、`skip`・未実行・再実行で通ったテストを合格に数えない関門の条件にした。
- atc-index の条件の立て方の「代表（業務成果が成立する最短経路）」を、道筋を主要な業務の成果ごとに最短の 1 本にする基準にした。
- tsp-index のスモークの定義（基本動作の成立を確かめる簡易テスト）は、cbt-policy が ISTQB の定義を参照するため、そちらに従った。

### 5.3. 引き継がなかった内容と理由

- stc・atc の生成したビュー（テストの一覧・実行結果のサマリ・生成の手順、`test-docs generate`）: ケースと結果の正本はテストコードとレポートで、smoke の文書は道筋の要約だけを持つため。
- stc・atc の優先度（P0〜P2）と優先度別の合格基準: smoke の関門は cbt-policy の既定で失敗 0 件のため、優先度で分けない。
- stc・atc の要求の tag（`@req:`）と `relations.verifies`・utc・itc・etc の対象の表・trc-requirements-to-tests: 契約と正本の対応は契約一覧と契約の整合性の確認の型が扱う。smoke は「根拠の契約」の列で参照するだけにした。
- stc・atc の自動化しないケース（`case_id`・手順・証跡）と atc の判定の流れ・条件付き受入: 人が確かめるものは cbt-policy の「人が確かめるもの」が扱い、受入はシナリオの契約のテストの段（PJR-878A の決定で smoke と分けた）のため。
- stc・atc の観点・条件の立て方、分割の基準、対象外の表、テストコードの共通規則と imp-test: 分岐・異常・境界は前の段で確かめ smoke に入れないため、またテストコードの書き方はテストの実装の型（PJR-6M34）が扱うため。
- stc の外部依存の sandbox・スタブでの再現: smoke は配置した環境が実際につなぐ先で確かめるため、テストダブルで流すことを禁止事項にした。

### 5.4. 残課題

- 型の grade は run の後にオーケストレーターが流す。sample（`specdojo:cbt-smoke-sample`）・recipe・template は PJR-1D7Y の schedule で作る。
- cli の `docs/ja/specdojo/defaults/generated/pm-review-viewpoints.md` は git 管理外の生成物のため直していない。表示を合わせるには yaml-pages を作り直す。
- 親の検証（`npm run lint:md`・`npm run validate:schema`・`npm test` を含む）は runner が流す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-878a-contract-based-testing-kata|PJR-878A]]（Contract-Based Testing を採る決定）
- [[prj-0001:pjr-1d7y-kata-contract-testing-schedule|PJR-1D7Y]]（型の schedule）
- cli の `specdojo:cbt-policy-rulebook`・`specdojo:cbt-contracts-rulebook`・`specdojo:cbt-smoke-rulebook`（project 側の specdojo には未収録のためバッククォートで記載）
