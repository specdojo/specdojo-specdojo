---
specdojo:
  id: prj-0001:xer-t-kata-contract-testing-0vqz-20261213t160402z-37827d5a
  type: exec-result
  task_id: T-KATA-CONTRACT-TESTING-0VQZ
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-KATA-CONTRACT-TESTING-0VQZ/20261213T160402Z-37827d5a/plan.md
  started_at: "2026-12-13T16:04:35.658Z"
  completed_at: "2026-12-13T16:07:38.596Z"
  agent: opus-executor
  execution: agent
  approach: recipe-maintenance
  targets:
    - cli:docs/ja/specdojo/samples/cbt-contracts-sample.md
    - cli:docs/ja/specdojo/recipes/cbt-contracts-recipe.md
---

# Edit Result

## 1. 実施内容

- 新しい recipe `cli:docs/ja/specdojo/recipes/cbt-contracts-recipe.md` を作成しました。
- 作成された recipe は 8 章で構成されており、status は `draft` です。
- Prettier による整形および各種静的検査（`lint:md:changed`, `lint:mermaid`, `validate:schema`, `test:docs`）に合格しています。
- rulebook および sample は変更していません。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-contracts-recipe.md`: 新しい recipe を新規作成しました。

## 3. 申し送り

- The rulebook declares `specdojo:cbt-contracts-template`, but `cli:docs/ja/specdojo/templates/cbt-contracts-template.md` does not exist yet. This task did not create it.
- The new recipe asks whether a guarantee row exists for each assumption row when the source document states the own behavior. This check is not in the rulebook; it comes from the 429 and 409 rows of the sample. A reviewer should confirm it belongs in the recipe.
- 適用外の検証: `npm run validate:history-links`（Only `cli:docs/ja/specdojo/recipes/cbt-contracts-recipe.md` changed; no plan, result, or ticket file was changed.）

## 4. 進め方と型の適用

recipe-maintenance
