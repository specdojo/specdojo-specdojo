---
specdojo:
  id: prj-0001:xer-pjr-8vwe-20261214t154739z-a3d70271
  type: exec-result
  task_id: PJR-8VWE
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-8VWE/20261214T154739Z-a3d70271/plan.md
  started_at: "2026-12-14T15:47:51.772Z"
  completed_at: "2026-12-14T15:50:46.851Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- CBT 5 文書の major（policy recipe F001、policy sample F001、smoke sample F001〜F003、test-code recipe F002、test-code rulebook F003）を直し、合わせて関連する minor も直した。個票の作業内容と対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-policy-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-policy-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-smoke-sample.md`: 変更

## 3. 申し送り

- prettier の整形コマンドを executor では実行できず、変更した表の桁揃えと 5,000 字以内の確認は未実施。親の検証（lint:md、validate:schema、test）と、オーケストレーターによる型の grade の再実行で確かめる。
- cbt-test-code-recipe は本文から rulebook への参照をすべて除いた。tag の例 `@req:bac-sample:BAC-01` は書式の例示として置いた。
- 型の grade の再実行は個票の作業内容 No 4 を `open` のまま残した。
- 適用外の検証（runner の判定）: `npx prettier --write (cbt-* 5 文書)`（変更に Prettier 対象ファイル（`*.md` / `*.ts` / `*.js` / `*.json` / `*.yaml` / `*.yml`） がない）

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
| `prj-0001:PJR-8VWE` | `cli`      | `develop`          | `exec/prj-0001-PJR-8VWE` | merged    | not applicable | `15e385eb8aa765bde0dc5232dbd7373eeee01fab` | 2026-12-14T15:51:23.241Z |
| `prj-0001:PJR-8VWE` | `vscode`   | `develop`          | `exec/prj-0001-PJR-8VWE` | unchanged | not applicable | not applicable (no changes)                | 2026-12-14T15:51:23.241Z |

<!-- markdownlint-enable MD013 -->
