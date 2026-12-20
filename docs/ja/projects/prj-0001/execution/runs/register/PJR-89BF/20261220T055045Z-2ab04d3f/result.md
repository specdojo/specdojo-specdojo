---
specdojo:
  id: prj-0001:xer-pjr-89bf-20261220t055045z-2ab04d3f
  type: exec-result
  task_id: PJR-89BF
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-89BF/20261220T055045Z-2ab04d3f/plan.md
  started_at: "2026-12-20T05:50:54.183Z"
  completed_at: "2026-12-20T05:53:48.161Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- dmd-recipe の成果物型と完成例の H1 を明確化し、個票に対応結果を記録した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/dmd-recipe.md`: 変更

## 3. 申し送り

- 修正後の dmd-recipe の grade を統合後に再実施し、結果を個票に記録する。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-89BF` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch               | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-89BF` | `cli`      | `feature/prj-0001/dmd-undecided` | `exec/prj-0001-PJR-89BF` | merged    | not applicable | `5ce14fc580b4e74ec2bbe0076400ba6b5b0d9db2` | 2026-12-20T05:54:09.282Z |
| `prj-0001:PJR-89BF` | `vscode`   | `develop`                        | `exec/prj-0001-PJR-89BF` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T05:54:09.282Z |

<!-- markdownlint-enable MD013 -->
