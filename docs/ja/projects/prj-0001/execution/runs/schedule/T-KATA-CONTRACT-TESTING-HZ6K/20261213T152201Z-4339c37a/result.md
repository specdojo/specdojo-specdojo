---
specdojo:
  id: prj-0001:xer-t-kata-contract-testing-hz6k-20261213t152201z-4339c37a
  type: exec-result
  task_id: T-KATA-CONTRACT-TESTING-HZ6K
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-KATA-CONTRACT-TESTING-HZ6K/20261213T152201Z-4339c37a/plan.md
  started_at: "2026-12-13T15:22:34.787Z"
  completed_at: "2026-12-13T15:25:41.030Z"
  agent: opus-executor
  execution: agent
  approach: recipe-maintenance
  targets:
    - cli:docs/ja/specdojo/samples/cbt-test-code-sample.md
    - cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md
---

# Edit Result

## 1. 実施内容

- rulebook が宣言するパス `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md` に recipe を新規作成しました。
- 章立ては `recipe-authoring-standard.md` に従い、各章は rulebook の本文の章（概要、テストの名前と契約、テストダブル、相手に前提とする契約の記録、状態の指定とレポート、メモ / 将来課題）に対応させています。
- rulebook と sample は変更していません。
- PJR-76N9 に基づき、役割の割り当てや承認の進み具合を問う記述は含めていません。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md`: 新しく作成された recipe 文書です。テストの実装（Contract-Based Testing）における、テストの名前、テストダブル、記録と実物の扱い、関門との整合性、および委譲の境界に関する作成手順を定義しています。

## 3. 申し送り

- rulebook が宣言するパス `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md` に recipe を新しく作った。章立ては `recipe-authoring-standard` に従った。各章の書き方は rulebook の本文の章（概要、テストの名前と契約、テストダブル、相手に前提とする契約の記録、状態の指定とレポート、メモ / 将来課題）に対応させた。rulebook とテスト方針の規則・定義は言い直していない。本文から rulebook と sample へのリンクを置かず、役割の割り当てや承認の進み具合を書かせる問い（PJR-76N9）も置いていない。rulebook と sample は変更していない。finding がなかったため、sample と rulebook の記述ガイドに出てくる良い例・悪い例を根拠にした。
- 適用外の検証: `npm run validate:history-links`（plan・result・個票などの履歴ファイルを変更しておらず、変更したのは cli の recipe 1 件だけのため）

## 4. 進め方と型の適用

recipe-maintenance
