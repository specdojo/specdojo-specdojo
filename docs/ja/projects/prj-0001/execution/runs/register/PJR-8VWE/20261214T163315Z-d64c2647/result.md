---
specdojo:
  id: prj-0001:xer-pjr-8vwe-20261214t163315z-d64c2647
  type: exec-result
  task_id: PJR-8VWE
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-8VWE/20261214T163315Z-d64c2647/plan.md
  started_at: "2026-12-14T16:33:28.146Z"
  completed_at: "2026-12-14T16:37:33.627Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 2 回目の完了条件に対応した。cbt-policy-recipe F001 の判断の重複を「各章の書き方」の問いに集約し、cbt-test-code の rulebook・recipe・sample・template を、導通テストは道筋の表、ほかは契約一覧で照合する形にそろえた。個票の作業内容と対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-policy-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-test-code-sample.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-test-code-template.md`: 変更

## 3. 申し送り

- 型の grade の再実行は run の後にオーケストレーターが行う。rulebook と sample が grade の数え方で 5,000 字以内かは、そのときに確かめる。
- cbt-test-code-template の F001（minor、「次の表は」の文の重複）は今回の指摘の箇所ではないため直していない。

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
| `prj-0001:PJR-8VWE` | `cli`      | `develop`          | `exec/prj-0001-PJR-8VWE` | merged    | not applicable | `2a5cde044520c7f52cb84a07f0354c613a3651b6` | 2026-12-14T16:45:10.487Z |
| `prj-0001:PJR-8VWE` | `vscode`   | `develop`          | `exec/prj-0001-PJR-8VWE` | unchanged | not applicable | not applicable (no changes)                | 2026-12-14T16:45:10.487Z |

<!-- markdownlint-enable MD013 -->
