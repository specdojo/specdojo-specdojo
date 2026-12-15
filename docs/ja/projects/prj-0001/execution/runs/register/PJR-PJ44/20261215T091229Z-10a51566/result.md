---
specdojo:
  id: prj-0001:xer-pjr-pj44-20261215t091229z-10a51566
  type: exec-result
  task_id: PJR-PJ44
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PJ44/20261215T091229Z-10a51566/plan.md
  started_at: "2026-12-15T09:14:09.041Z"
  completed_at: "2026-12-15T09:19:57.990Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- tag の書式と検査の意味の正本を cbt-test-code の rulebook へ移し、cbt-consistency・旧型 trc-requirements-to-tests・コマンドリファレンス・recipe を参照へ揃えた。src/test-docs/ は変更していない。個票を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/trc-requirements-to-tests-rulebook.md`: 変更

## 3. 申し送り

- 親の検証（lint-md など）は runner が実行する。型の grade の再実行は run の後にオーケストレーターが行う。
- 旧型 trc-requirements-to-tests の生成手順 2 にある下位項目の規則は、生成手順の一部として残した。正本は cbt-test-code に移した。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-PJ44` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-PJ44` | `cli`      | `develop`          | `exec/prj-0001-PJR-PJ44` | merged    | not applicable | `66f40562ba9836106877aabbfffeea546a476967` | 2026-12-15T09:20:35.176Z |
| `prj-0001:PJR-PJ44` | `vscode`   | `develop`          | `exec/prj-0001-PJR-PJ44` | unchanged | not applicable | not applicable (no changes)                | 2026-12-15T09:20:35.176Z |

<!-- markdownlint-enable MD013 -->
