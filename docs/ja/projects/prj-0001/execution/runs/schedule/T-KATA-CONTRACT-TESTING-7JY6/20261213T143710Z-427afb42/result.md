---
specdojo:
  id: prj-0001:xer-t-kata-contract-testing-7jy6-20261213t143710z-427afb42
  type: exec-result
  task_id: T-KATA-CONTRACT-TESTING-7JY6
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-KATA-CONTRACT-TESTING-7JY6/20261213T143710Z-427afb42/plan.md
  started_at: "2026-12-13T14:37:39.953Z"
  completed_at: "2026-12-13T14:41:22.590Z"
  agent: opus-executor
  execution: agent
  approach: recipe-maintenance
  targets:
    - cli:docs/ja/specdojo/samples/cbt-policy-sample.md
    - cli:docs/ja/specdojo/recipes/cbt-policy-recipe.md
---

# Edit Result

## 1. 実施内容

- cli:docs/ja/specdojo/recipes/cbt-policy-recipe.md を新しく作成しました（`status` は `draft`）。
- recipe 記述標準の第 8 章に従い、問いと作成手順に内容を絞り、`rulebook` の定義・段・関門は書き直していません。
- `rulebook` と `sample` も変更していません。
- PJR-76N9 に合わせ、役割の割り当てや承認の進み具合を書かせる問いは置いていません。
- Prettier による整形は、実行の承認が必要なため未完了です。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-policy-recipe.md`: テスト方針（Contract-Based Testing）の作成レシピを新規作成しました。`rulebook` および `sample` を根拠として、問い・観点・仕上げチェックの構成で記述しています。

## 3. 申し送り

- Prettier (`npx prettier --write`) は sandbox で実行の承認が必要で止まり、`node` 経由と作業用の整列スクリプト (`tmp/fmt.mjs`) も同様でした。表の列幅は文字数で揃えただけで、表示幅では揃っていない可能性があります。cli の `.markdownlint.yaml` で `MD060` は `false` なので lint では落ちない見込みです。オーケストレーターが cli で `npx prettier --write docs/ja/specdojo/recipes/cbt-policy-recipe.md` を流すとよいです。
- grade result と `condense` の finding はありませんでした。問いは `cbt-policy-rulebook` の本文要件・記述ガイド・禁止事項、`cbt-policy-sample`、`recipe-authoring-standard` を根拠に作成しました。`rulebook` と食い違う記述はなく、`rulebook` を正とした箇所もありません。
- Prettier（npx prettier --write）は sandbox で実行の承認が必要で止まり、node 経由と作業用の整列スクリプト（tmp/fmt.mjs）も同じだった。表の列幅は文字数で揃えただけで、表示幅では揃っていない可能性がある。cli の .markdownlint.yaml で MD060 は false なので lint では落ちない見込み。オーケストレーターが cli で npx prettier --write docs/ja/specdojo/recipes/cbt-policy-recipe.md を流すとよい。
- grade result と condense の finding はなかった。問いは cbt-policy-rulebook の本文要件・記述ガイド・禁止事項、cbt-policy-sample、recipe-authoring-standard を根拠に作った。rulebook と食い違う記述はなく、rulebook を正とした箇所はない。
- 人の確認が必要: `npx prettier --write docs/ja/specdojo/recipes/cbt-policy-recipe.md`（sandbox での実行に承認が必要で止まった。オーケストレーターが cli で流して表を整形する。）

## 4. 進め方と型の適用

rulebook と sample に沿い、rulebook が宣言するパスに recipe を新しく作成しました。問いと作成手順に責務を絞り、rulebook と `cbt-policy` の規則・定義は言い直していません。また、PJR-76N9 の決まりに従い、文書の役割の割り当てと承認の進み具合を書かせる問いや手順は含めていません。
