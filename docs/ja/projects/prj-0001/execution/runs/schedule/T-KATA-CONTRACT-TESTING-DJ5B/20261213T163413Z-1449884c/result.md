---
specdojo:
  id: prj-0001:xer-t-kata-contract-testing-dj5b-20261213t163413z-1449884c
  type: exec-result
  task_id: T-KATA-CONTRACT-TESTING-DJ5B
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-KATA-CONTRACT-TESTING-DJ5B/20261213T163413Z-1449884c/plan.md
  started_at: "2026-12-13T16:34:46.099Z"
  completed_at: "2026-12-13T16:38:02.921Z"
  agent: opus-executor
  execution: agent
  approach: recipe-maintenance
  targets:
    - cli:docs/ja/specdojo/samples/cbt-consistency-sample.md
    - cli:docs/ja/specdojo/recipes/cbt-consistency-recipe.md
---

# Edit Result

## 1. 実施内容

- rulebook が宣言する `cli:docs/ja/specdojo/recipes/cbt-consistency-recipe.md` に recipe を新しく作成しました。
- recipe 記述標準の 8 章構成に従い、rulebook の各章（概要・確かめ方の一覧・人の確認の記録・メモ / 将来課題）に合わせて問いとコツを配置しました。
- rulebook や `cbt-policy` の規則の言い直し、本文での rulebook / sample への参照、および文書の役割の割り当てや承認の進み具合に関する問いは含めていません。
- rulebook と sample は変更していません。
- prettier による整形確認（プロジェクトリポジトリの `npx prettier` を使用）に合格しています。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-consistency-recipe.md`: 契約の整合性の確認（Contract-Based Testing）の作成レシピを新規作成しました。

## 3. 申し送り

- prettier は cli リポジトリの中で直接起動できなかったため、プロジェクトリポジトリの `npx prettier` で `../cli/docs/ja/specdojo/recipes/cbt-consistency-recipe.md` を整形・確認しました。cli とプロジェクトで prettier の設定が違うと、結果が変わる可能性があります。
- prettier は cli リポジトリの中で直接起動できなかったため、プロジェクトリポジトリの `npx prettier` で `../cli/docs/ja/specdojo/recipes/cbt-consistency-recipe.md` を整形・確認した。cli とプロジェクトで prettier の設定が違うと、結果が変わる可能性がある。

## 4. 進め方と型の適用

rulebook と sample に沿い、rulebook が宣言するパスに recipe を新しく作る。問いと作成手順に責務を絞り、rulebook と cbt-policy の規則・定義を言い直さない。rulebook と sample はこの段で変更しない。`docs/ja/specdojo/standards/recipe-authoring-standard.md` に従う。
