---
specdojo:
  id: prj-0001:xer-t-full-docs-vek9-20261231t200014z-3d79727f
  type: exec-result
  task_id: T-FULL-DOCS-VEK9
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-VEK9/20261231T200014Z-3d79727f/plan.md
  started_at: "2026-12-31T20:00:28.837Z"
  completed_at: "2026-12-31T20:04:08.961Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/cdt-exec-mode.md
---

# Edit Result

## 1. 実施内容

- 成果物カタログの対象 `cdt-exec-mode.md`（分類一覧（実行のmode・execution））を新規に下書きした。`status` は `draft`。
- 作業モード（`edit` / `review`）と実行者区分（`agent` / `human`）を schema と実装を根拠に定義し、使い分け・境界の具体例・関連仕様を記載した。
- executor が実行した対象ファイルへの `prettier` は整形済み、`markdownlint-cli2` は指摘 0 件だった。runner の適用対象の検査（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）はすべて passed で、ほかは変更の種類により非適用だった。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/cdt-exec-mode.md`: 新規に下書きした分類一覧。作業モード（`edit` / `review`）と実行者区分（`agent` / `human`）の定義、使い分け、境界の具体例、関連仕様との関係を記載した。

## 3. 申し送り

- 進め方と型の適用: rulebook `specdojo:cdt-rulebook`、template `specdojo:cdt-template`、sample `specdojo:cdt-sample` を適用した。recipe は未整備。根拠は `cli:src/exec/types.ts`、`cli:src/shared/agent-types.ts`、`cli:src/exec/strategy.ts`、`exec-common.schema.yaml`、`sch-strategy.schema.yaml`。外部調査と提案値はなく、反映した `_CONTEXT_` の指示もない。
- 確認事項（BA / DEV）: `depends_on` の `bdd-schedule-track` の計画タスクには `mode` と `execution` の属性がない。本書は、戦略から解決する値でトラックに保存しない区分として記載した。辞書側に追記するかは辞書の担当が判断する。
- 確認事項（DEV、コードを読んだ範囲の気づきで実行して確かめていない）: `cli:src/exec/run/schedule-prepare.ts` と `cli:src/exec/worktree-command.ts` は `human` のタスクでも agent の指名（`--by`）を許すように読める。一方で `cli:src/exec/plans-generation.ts` は `execution: human` の plan 生成を拒否する。指名での実行が意図どおり動くかを確認する必要がある。本書には指名による実行の可否を書いていない。
- 型の気づき: `specdojo:cdt-rulebook` の「位置づけと用語定義」の分類種別。システム内部の制御に使う固定値（`mode`・`execution` など）は、業務分類とコード表のどちらを選ぶか迷う。本書はコード表とした。直し方の案は、コード表の説明に「ツールの動作を切り替える内部の識別値」を含めるかどうかを明記すること。

## 4. 進め方と型の適用

rulebook `specdojo:cdt-rulebook`、template `specdojo:cdt-template`、sample `specdojo:cdt-sample` を適用した。recipe は未整備である。根拠は `cli:src/exec/types.ts`、`cli:src/shared/agent-types.ts`、`cli:src/exec/strategy.ts`、`exec-common.schema.yaml`、`sch-strategy.schema.yaml`。外部調査と提案値はなく、反映した `_CONTEXT_` の指示もない。未決事項は申し送りに記載した。
