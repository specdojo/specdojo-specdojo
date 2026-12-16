---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-8kac-20261216t212633z-18a55b94
  type: exec-result
  task_id: T-DOC-GRADE-1216-8KAC
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-8KAC/20261216T212633Z-18a55b94/plan.md
  started_at: "2026-12-16T21:26:45.265Z"
  completed_at: "2026-12-16T21:40:55.768Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/recipe-authoring-standard.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/specdojo/standards/recipe-authoring-standard.md` の採点指摘 F001〜F007 に対応した。executor の報告では、F001〜F006 は不整合・重複・参照先の誤りの修正、F007 は共通ラベルの記法説明のインラインコード化で対応している。
- executor が対象ファイルに Prettier を実行し、差分がないことを確認した。
- 親 runner の検証では、適用対象となった `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema` が成功した。変更内容の条件に合わない検査は `not_applicable` となった。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/recipe-authoring-standard.md`: 採点指摘を受けて、不整合、重複した記述、参照先の誤りを修正した。共通ラベル `_TODO_` / `_UNDECIDED_` / `_ASSUMPTION_` の記法説明はインラインコードに整え、`禁止事項` 側の重複列挙は `記述ガイド` への参照に置き換えた。差分は 27 行の追加と 39 行の削除。

## 3. 申し送り

- F007（vp-qe-config-validity: 未解決の `_TODO_` / `_ASSUMPTION_`）について: `記述ガイド` の `_TODO_` / `_UNDECIDED_` / `_ASSUMPTION_` は本書の未解決プレースホルダではなく共通ラベルの記法説明であり、`cli/src/grade/plan.ts` の機械判定が本文中の文字列を一律検出したことによる誤指摘である。plan の指示（「誤った指摘は直さず、理由を result に書く」「記法の説明としての `_TODO_` などの目印は残してよい」）に従い記法説明自体は残したうえで、[[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] の `文脈の目印` に従いインラインコード記法へ整えた（`禁止事項` 側の重複列挙は `記述ガイド` への参照に置き換えた）。
- 適用外の検証: `npm --prefix cli run validate:schema:file`（変更対象は Markdown（`cli:docs/ja/specdojo/standards/recipe-authoring-standard.md`）のみであり、`*.yaml` / `*.yml` ファイルを変更していないため。）
- 適用外の検証: `npx specdojo catalog validate`（変更対象は `cli:docs/ja/specdojo/standards/recipe-authoring-standard.md` であり、`docs/ja/projects/` 配下の成果物を変更していないため。）
- 適用外の検証: `npm --prefix cli run validate:history-links`（履歴蓄積ファイル（`pjr-*.md` や既存の `plan.md` / `result.md`）を変更していないため。）
- 適用外の検証: `npx specdojo catalog build`（成果物カタログ（`dct-*.yaml`）を変更していないため。）
- 適用外の検証: `npx specdojo register build`（登録簿索引（`pjr-index.md`）を変更していないため。）
- 適用外の検証: `npx specdojo exec refresh`（Schedule ファイル（`sch-*.yaml`）を変更していないため。）

## 4. 進め方と型の適用

plan では、rulebook、併せて適用する rulebook、recipe、sample はいずれも `_MISSING_` とされている。F007 は、本文の未解決事項ではなく記法説明を機械判定が検出した誤指摘だと executor が判断した。そのため記法説明は残し、インラインコード記法へ整え、重複列挙は章の参照にまとめた。executor evidence には、判断が要るとして残した指摘の報告はない。
