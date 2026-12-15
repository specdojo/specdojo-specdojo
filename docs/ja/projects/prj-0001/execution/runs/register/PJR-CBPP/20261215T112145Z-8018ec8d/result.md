---
specdojo:
  id: prj-0001:xer-pjr-cbpp-20261215t112145z-8018ec8d
  type: exec-result
  task_id: PJR-CBPP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CBPP/20261215T112145Z-8018ec8d/plan.md
  started_at: "2026-12-15T11:21:54.143Z"
  completed_at: "2026-12-15T11:25:50.799Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- K-03・K-05・K-06・K-09 と PJR-6FRM の D4 を、cli の CBT の policy・test-code・contracts・smoke の rulebook・recipe・sample・template に足し、個票の作業内容と対応結果を更新した。K-01・K-02・K-04・K-07・K-08 は既に入っていたため触れていない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-contracts-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-policy-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-smoke-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-policy-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-smoke-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-policy-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-test-code-sample.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-contracts-template.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-policy-template.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-smoke-template.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-test-code-template.md`: 変更

## 3. 申し送り

- policy・contracts・test-code の rulebook と sample は、この変更の前から 5,000 字を超えていた（policy の rulebook は約 1 万字）。今回の追加は最小限にとどめた。字数の削減は別の項目で扱う。
- contracts の sample には K-09 の行を足していない。sample の正本に該当する約束がなく、正本に書かれたものだけを載せる決まりに反するため。
- 親の検証は runner が流す。型の grade の再実行は run の後にオーケストレーターが行う。executor は流していない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CBPP` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CBPP` | `cli`      | `develop`          | `exec/prj-0001-PJR-CBPP` | merged    | not applicable | `28757004727c8c799b25f14ed7cf17a4079deca5` | 2026-12-15T11:33:12.088Z |
| `prj-0001:PJR-CBPP` | `vscode`   | `develop`          | `exec/prj-0001-PJR-CBPP` | unchanged | not applicable | not applicable (no changes)                | 2026-12-15T11:33:12.088Z |

<!-- markdownlint-enable MD013 -->
