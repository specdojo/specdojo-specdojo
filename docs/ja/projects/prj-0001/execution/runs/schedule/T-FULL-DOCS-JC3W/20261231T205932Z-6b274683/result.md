---
specdojo:
  id: prj-0001:xer-t-full-docs-jc3w-20261231t205932z-6b274683
  type: exec-result
  task_id: T-FULL-DOCS-JC3W
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-JC3W/20261231T205932Z-6b274683/plan.md
  started_at: "2026-12-31T20:59:45.371Z"
  completed_at: "2027-01-01T02:43:54.080Z"
  agent: carbon-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/cdt-routine-action-kind.md
---

# Edit Result

## 1. 実施内容

- 定期処理の action kind の分類一覧（下書き）を、実装、schema、業務データ辞書と照合して作成しました。照合で2点を補正し、Prettier で整形しています。
- 分類の値は現行の `job` / `specdojo` の2値です。plan の `overview` にある旧区分（register、exec-auto、exec-resume、exec-cycle）は廃止済みとして扱いました。
- 親 runner の検査のうち、変更内容に適用されるもの（Markdown、frontmatter、Mermaid、D2、schema の各検査）はすべて通過しました。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/cdt-routine-action-kind.md`: 定期処理の action kind の分類一覧を `draft` の下書きとして新規に作成しました。PM と OPS が、各段の処理をジョブ実行への委譲（`job`）とするか、実行ロックを取らないサブコマンドの直接起動（`specdojo`）とするかを選ぶための基準を定義しています。概要、分類定義、値の使い分け、関連仕様の章で構成し、`based_on` に `bdd-routine-definition` を指定しています。

## 3. 申し送り

- 進め方と型の適用: `cdt-rulebook` の章構成（概要・分類定義・値の使い分け・関連仕様）に従い、正本参照あり方式・種別はコード表とした。根拠は `routine.schema.yaml`、`src/routine/definition.ts`、`src/routine/routine.ts`、`bdd-routine-definition`、routine 運用ガイド、PJR-78MQ、PJR-2JYE。外部調査と選定した提案値はなく、反映対象の `_CONTEXT_` もない。recipe と併用 rulebook は未宣言。
- 成果物カタログの `overview` と `evidence_refs` の説明が、廃止済みの `register` / `exec-auto` / `exec-resume` / `exec-cycle` を含む5区分のまま。`job` / `specdojo` の2値へ直すことを、カタログの担当者に提案する。許容値の定義位置は `cli:src/routine/routine.ts` ではなく `cli:src/routine/definition.ts` と `routine.schema.yaml` なので、`evidence_refs` への追加も提案する。
- `routine.schema.yaml` の `specdojoAction` の説明と業務データ辞書は、直接実行を読み取り・派生生成のコマンドに限るとしている。一方、運用中の `rtn-reports-publish` は `routine publish`（公開の送信を伴う）を直接実行する。本文は運用に合わせて日次報告の公開を含めた。説明の文言を揃えるかは DEV の判断が要る。
- `rtn-dashboard-refresh` の実定義は互換の入口 `dashboard build` を使うが、本文は運用ガイドが新規向けに示す `build --only dashboard` を例にした。実定義の書き換えは本タスクの対象外。
- 型の気づき: なし
- 適用外の検証: `npm run validate:catalog`（成果物の変更は `cli` リポジトリの `docs/ja/product/` のみで、`docs/ja/projects/` に及ばない）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T02:41:57.093Z に再開

## 4. 進め方と型の適用

`draft` の進め方で、`cdt-rulebook` の章構成（概要、分類定義、値の使い分け、関連仕様）に従いました。正本参照ありの方式とし、種別はコード表です。根拠は `routine.schema.yaml`、`src/routine/definition.ts`、`src/routine/routine.ts`、`bdd-routine-definition`、routine 運用ガイド、PJR-78MQ、PJR-2JYE です。外部調査と選定した提案値はなく、反映対象の `_CONTEXT_` もありません。recipe と併用する rulebook は未宣言です。
