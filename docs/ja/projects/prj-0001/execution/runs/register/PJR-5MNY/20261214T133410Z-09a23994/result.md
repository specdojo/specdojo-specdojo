---
specdojo:
  id: prj-0001:xer-pjr-5mny-20261214t133410z-09a23994
  type: exec-result
  task_id: PJR-5MNY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-5MNY/20261214T133410Z-09a23994/plan.md
  started_at: "2026-12-14T13:34:17.202Z"
  completed_at: "2026-12-14T13:49:51.364Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- cli の Contract-Based Testing の型 20 文書・dct-test-specs-template.yaml・imp-interface の rulebook と sample を、一括置換を使わず文書ごとに言い換えた（自分の契約・相手の契約、代役、導通テスト）。cbt-policy の用語定義と用語の対応を書き直し、契約一覧の列と値を『自分か相手か』『自分』『相手』に変えた。改めた章名・H1 を参照する文書も追従させ、個票の作業内容と対応結果を更新した。旧い言い方が残っていないことを grep で確かめた。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-consistency-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-contracts-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-policy-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-smoke-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/references/directory-layout-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/atc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/atc-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-policy-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-smoke-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-interface-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/stc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/stc-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-contracts-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-policy-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-smoke-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-test-code-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/imp-interface-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/pm-orchestrator-playbook-sample.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-contracts-template.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-policy-template.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-smoke-template.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-test-code-template.md`: 変更
- `cli:docs/ja/specdojo/templates/dct-test-specs-template.yaml`: 変更

## 3. 申し送り

- 型の grade の再実行は、完了条件のとおり run の後にオーケストレーターが行う（個票の作業内容 No.5 は open のまま。理由は個票に記載）。
- cli の `docs/ja/specdojo/templates/generated/dct-test-specs-template.md`（gitignore 対象の生成物）に旧い言い方が残っている。yaml-pages build で作り直すと消える。
- 5,000 字以内という条件は、grade の数え方を直接は試せなかった（スクリプトの実行が承認待ち）。空白と表の区切り行を除いた概算では、rulebook・sample はすべて 5,000 字以内。最大は cbt-policy の rulebook で本文約 4,840 字。grade の再実行で size の finding が出ないかを確かめること。
- 対象の 22 文書の外で、章名・H1 の変更に追従した文書: cli の `references/deliverables-reference.md`・`references/directory-layout-reference.md`・`samples/pm-orchestrator-playbook-sample.md`・`rulebooks/atc-rulebook.md`・`rulebooks/atc-index-rulebook.md`・`rulebooks/stc-rulebook.md`・`rulebooks/stc-index-rulebook.md`。
- 非推奨の `itc-index`・`utc-index` の型にある『テストダブル』は対象外として残した。
- 対象 `cli:docs/ja/specdojo/templates/cbt-consistency-template.md` は未変更: 言い換えの対象の語（保証・前提・テストダブル・smoke）を含まない
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links スクリプトが定義されていない（npm error Missing script））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-5MNY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-5MNY` | `cli`      | `develop`          | `exec/prj-0001-PJR-5MNY` | merged    | not applicable | `f2952df949401fcccf0f72b577e7c0b5666240cb` | 2026-12-14T13:57:01.527Z |
| `prj-0001:PJR-5MNY` | `vscode`   | `develop`          | `exec/prj-0001-PJR-5MNY` | unchanged | not applicable | not applicable (no changes)                | 2026-12-14T13:57:01.527Z |

<!-- markdownlint-enable MD013 -->
