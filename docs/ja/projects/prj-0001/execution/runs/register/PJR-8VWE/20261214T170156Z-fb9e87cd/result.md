---
specdojo:
  id: prj-0001:xer-pjr-8vwe-20261214t170156z-fb9e87cd
  type: exec-result
  task_id: PJR-8VWE
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-8VWE/20261214T170156Z-fb9e87cd/plan.md
  started_at: "2026-12-14T17:02:04.060Z"
  completed_at: "2026-12-14T17:13:38.850Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 3 回目の完了条件（cbt-test-code の recipe の F001）に対応した。相手の契約の記録の判断を「各章の書き方」の問いに集め、作成手順・深掘り手順・レビュー観点・仕上げチェックは問いを指す形にした。個票の作業内容と対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md`: 変更

## 3. 申し送り

- 型の grade の再実行はオーケストレーターが行う（個票の作業内容の 4 行目は `open` のまま）。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script がない（Missing script））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-8VWE` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-8VWE` | `cli`      | `develop`          | `exec/prj-0001-PJR-8VWE` | merged    | not applicable | `9dc56b08670fc7659e941a9400daa3400ca3b149` | 2026-12-14T17:14:12.715Z |
| `prj-0001:PJR-8VWE` | `vscode`   | `develop`          | `exec/prj-0001-PJR-8VWE` | unchanged | not applicable | not applicable (no changes)                | 2026-12-14T17:14:12.715Z |

<!-- markdownlint-enable MD013 -->
