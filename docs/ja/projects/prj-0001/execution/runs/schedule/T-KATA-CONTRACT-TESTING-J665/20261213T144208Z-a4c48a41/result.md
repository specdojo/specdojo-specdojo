---
specdojo:
  id: prj-0001:xer-t-kata-contract-testing-j665-20261213t144208z-a4c48a41
  type: exec-result
  task_id: T-KATA-CONTRACT-TESTING-J665
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-KATA-CONTRACT-TESTING-J665/20261213T144208Z-a4c48a41/plan.md
  started_at: "2026-12-13T14:42:40.801Z"
  completed_at: "2026-12-13T15:48:36.552Z"
  agent: opus-executor
  execution: agent
  approach: template-maintenance
  targets:
    - cli:docs/ja/specdojo/samples/cbt-policy-sample.md
    - cli:docs/ja/specdojo/templates/cbt-policy-template.md
---

# Edit Result

## 1. 実施内容

- rulebook と sample に基づき、`docs/ja/specdojo/templates/cbt-policy-template.md` を新規作成しました。
- 作成した template は、rulebook が定める 6 つの章構成に従い、契約（contract）の表および 5 ステージのゲート表を、sample の列名を維持したままプレースホルダを用いて構成しています。
- PJR-76N9 の規定に従い、文書の役割の割り当てと承認の進み具合の記入欄は含めていません。
- template の `status` は `draft` としています。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/templates/cbt-policy-template.md`: rulebook の章構成に従い、契約の表と 5 ステージのゲート表をプレースホルダを用いて含む template を新規作成しました。

## 3. 申し送り

- The `prettier --check` run on the template needed approval and was not executed. The runner's `cli:lint-md-changed` result is the formatting check of record.
- git status in the `cli` worktree needed approval and was not run, so the executor did not confirm that `cbt-policy-template.md` is present in the cumulative `cli` diff. The runner should confirm this when it collects changes.
- The prettier --check run on the template needed approval and was not executed. The runner's cli:lint-md-changed result is the formatting check of record.
- git status in the cli worktree needed approval and was not run, so the executor did not confirm that cbt-policy-template.md is present in the cumulative cli diff. The runner should confirm this when it collects changes.
- 対象 `cli:docs/ja/specdojo/samples/cbt-policy-sample.md` は未変更: The sample is the basis for the template, and the plan says the rulebook, sample and recipe are not changed in this phase.

## 4. 進め方と型の適用

rulebook と sample に沿い、rulebook が宣言するパスに template を新しく作る。骨組みに責務を絞り、必須の章・項目・表の列名をそろえ、説明や sample の値を写さない。PJR-76N9 の決まりに従い、文書の役割の割り当てと承認の進み具合の記入欄を置かない。
