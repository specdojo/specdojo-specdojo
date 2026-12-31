---
specdojo:
  id: prj-0001:xer-t-full-docs-g0ae-20261231t205100z-02206c0b
  type: exec-result
  task_id: T-FULL-DOCS-G0AE
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-G0AE/20261231T205100Z-02206c0b/plan.md
  started_at: "2026-12-31T20:51:15.646Z"
  completed_at: "2026-12-31T20:55:32.809Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/br-execution-result-judgment.md
---

# Edit Result

## 1. 実施内容

- ビジネスルール（実行結果判定）`br-execution-result-judgment` を新規に下書きした（`status: draft`）。
- 先行の実行結果の維持、review の保留、review 中の対象の変更、記入完了と frontmatter の保持、success の規則を、判定例・出力・例外・未決事項とともに記述した。
- 現行の実装との関係で決まっていない3点は `U-01`〜`U-03` として残した。
- 親の runner の検査は、適用されたもの（Markdown・frontmatter・Mermaid・D2・スキーマ検査）がすべて passed だった。その他は変更の種類により `not_applicable` だった。executor は対象の Markdown を prettier で整形した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/br-execution-result-judgment.md`: 実行結果の success / blocked を導く判定ルールを新規に下書きした。概要（業務価値）、判定規則、判定例、出力、例外、未決事項 `U-01`〜`U-03`、承認の条件を記述した。

## 3. 申し送り

- 本書を `ready` にする前の承認の条件: PO が適用範囲と業務上の妥当性を確認し、`U-01`〜`U-03` を解消するか、現行の動きのまま受け入れると判断する（`lint:fm:changed` の出力に含まれる本書の記述による）。
- 進め方と型の適用: approach は draft。br-rulebook・br-recipe・br-sample・br-template と `depends_on` の bps-task-judgment-integration、プロジェクト概要（BV-01・BV-03）を参照した。外部調査と提案値の選定はなく、反映した `_CONTEXT_` の指示もない。
- 根拠にした実装（読み取りのみ、cli リポジトリ）: src/exec/results.ts の `isResultUnfilled`、src/exec/run/schedule-prepare.ts の `downgradeUnfilledResult`、src/exec/review-completion.ts、src/exec/run の in-place.ts・schedule-task.ts・register-core.ts・register-finalize.ts・job.ts。テストは tests/src/exec/results.test.ts と tests/src/exec/run/downgrade-unfilled.test.ts を参照した。
- U-01（判断依頼先: PM、ARC 助言）: 必須節の見出しや案内の行を削除した result や、「実施した内容」「変更したファイル」以外が未記入の result は success になる。plan の共通規約（必須節をすべて記入し見出し構成を保つ）との乖離で、本書は現行の動きを記述している。
- U-02（判断依頼先: PM、ARC 助言）: review の verdict の行がない、または定義外の値でも blocked にならない。
- U-03（判断依頼先: ARC）: blocked の理由が複数当たる場合、隔離しない実行と schedule 系の隔離実行で残る理由が異なる。
- bps-task-judgment-integration の対象外は、本書を「結果の記述の規則の詳細」の委譲先としている。成果物カタログの overview は success / blocked の判定なので、本書は overview に従った。BPS 側の表現を「結果の判定の規則」へ直すかを確認する。
- br-review-verdict は未作成のため、verdict の値の決め方は本書の対象外とし、ID をコードスパンで仮置きした。
- 型の気づき: なし
- 適用外の検証: `npx specdojo catalog validate`（変更は cli リポジトリの product 文書だけで、docs/ja/projects/ 配下の変更がない）

## 4. 進め方と型の適用

approach は draft。`br-rulebook`・`br-recipe`・`br-sample`・`br-template` と、`depends_on` の `bps-task-judgment-integration`、プロジェクト概要の `BV-01`・`BV-03` を参照した。実装は cli リポジトリの結果判定に関わるソースとテストを読み取りのみで根拠にした（一覧は申し送りを参照）。外部調査と提案値の選定はなく、本文へ反映した `_CONTEXT_` の指示もない。未決事項は `U-01`〜`U-03` として残した。型の気づきはない。
