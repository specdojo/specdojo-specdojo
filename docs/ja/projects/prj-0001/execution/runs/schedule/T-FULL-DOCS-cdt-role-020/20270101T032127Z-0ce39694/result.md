---
specdojo:
  id: prj-0001:xer-t-full-docs-cdt-role-020-20270101t032127z-0ce39694
  type: exec-result
  task_id: T-FULL-DOCS-cdt-role-020
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-cdt-role-020/20270101T032127Z-0ce39694/plan.md
  started_at: "2027-01-01T03:21:43.276Z"
  completed_at: "2027-01-01T03:31:08.374Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/cdt-role.md
---

# Edit Result

## 1. 実施内容

- 分類一覧（ロールコード）を `status: draft` で下書きした。標準ロール8コード（コード表）と独自ロール（動的分類）の2軸で、分類の定義、使い分け、重なる場合の扱い、判断境界の例、関連仕様を記述している。
- 親 runner が実行した検査のうち適用対象のもの（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）はすべて passed で、その他は変更の種類により `not_applicable` だった。executor は対象の Markdown を prettier で整形した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/cdt-role.md`: ロールコードの分類一覧を下書きした。業務目的・対象エンティティ・適用範囲などの概要に続けて、標準ロール8コードと独自ロールの2軸による分類の定義、使い分け、重なる場合の扱い、判断境界の例、関連仕様を記述した。

## 3. 申し送り

- カタログ `dct-data-model-cdt.yaml` の `cdt-role` の `evidence_refs` は `cli:src/exec/role-types.ts` を「8コードの型定義」としているが、実際の `code` は `string` で、8コードの定義は無い。コードの定義は `cli:src/shared/standard-roles.ts`、検査は `cli:src/shared/project-roles.ts` にある。カタログ担当が `evidence_refs` の差し替えを検討する。成果物は実際の定義に合わせた。
- 独自ロールの追加を承認するロールは、参照した標準と実装に定めが無い。本書は「各プロジェクトが決める」と書いた。製品として固定するかは PO が判断する。
- 型の気づき: `specdojo:cdt-rulebook` の「分類定義の要件」と「値の業務的意味と使い分けの要件」は、固定の標準値に利用者が値を足す分類 (ロールコード) の書き方を示していない。今回は2軸に分けた。案として、固定値と追加値が混在する場合は軸を分ける、と rulebook に1行足す。
- 型の気づき: `specdojo:cdt-template` の `frontmatter_template` の `id` は `_PROJECT_ID_:_LOCAL_ID_` で、`specdojo:cdt-rulebook` の「ファイル命名・ID規則」(プロダクト文書は `cdt-&lt;term&gt;`) と食い違う。案として、template 側にプロダクト文書では project 修飾を付けない旨を示す。
- 適用外の検証: `npx specdojo catalog validate`（変更は cli リポジトリの docs/ja/product/ 配下の1ファイルだけで、docs/ja/projects/ には及ばない）
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）

## 4. 進め方と型の適用

任された調査・選定の範囲を指定する `_CONTEXT_` は無かったため、template を骨組みにして rulebook と sample を適用した（recipe は plan 上 `_MISSING_`）。根拠は `cli:src/shared/standard-roles.ts`、`cli:src/shared/project-roles.ts`、人と組織の定義標準、`pm-roles` の schema、`bdd-operations-config`。外部調査と提案値は無く、本文へ反映して消した元の指示も無い。未決事項は独自ロールの追加を承認するロールで、参照した標準と実装に定めが無いため、本書では各プロジェクトが決めると記述した。
