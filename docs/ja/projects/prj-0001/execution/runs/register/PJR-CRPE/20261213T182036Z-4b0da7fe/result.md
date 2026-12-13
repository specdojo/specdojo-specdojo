---
specdojo:
  id: prj-0001:xer-pjr-crpe-20261213t182036z-4b0da7fe
  type: exec-result
  task_id: PJR-CRPE
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CRPE/20261213T182036Z-4b0da7fe/plan.md
  started_at: "2026-12-13T18:20:45.641Z"
  completed_at: "2026-12-13T18:23:11.249Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- cbt-policy の recipe（F001〜F003）と sample（F001・F002）を直し、個票の作業内容・対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-policy-recipe.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-policy-sample.md`: 変更

## 3. 申し送り

- 型の grade の再実行は、run の後にオーケストレーターが行う（executor は行わない）。
- sample の第 6 章の追跡先は「PJR 登録候補（未同梱）」とした。実際の PJR の起票はオーケストレーターに任せる。
- 適用外の検証（runner の判定）: `npm run lint:md`（変更に Markdown ファイル（`*.md`） がない）
- 適用外の検証（runner の判定）: `npx prettier --check`（変更に Prettier 対象ファイル（`*.md` / `*.ts` / `*.js` / `*.json` / `*.yaml` / `*.yml`） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CRPE` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CRPE` | `cli`      | `develop`          | `exec/prj-0001-PJR-CRPE` | merged    | not applicable | `36f639ba2aaf1cb1d6a0674e87510fee845661ae` | 2026-12-13T18:23:42.461Z |
| `prj-0001:PJR-CRPE` | `vscode`   | `develop`          | `exec/prj-0001-PJR-CRPE` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T18:23:42.461Z |

<!-- markdownlint-enable MD013 -->
