---
specdojo:
  id: prj-0001:xer-pjr-nef5-20261220t024758z-f4cd2811
  type: exec-result
  task_id: PJR-NEF5
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NEF5/20261220T024758Z-f4cd2811/plan.md
  started_at: "2026-12-20T02:48:16.796Z"
  completed_at: "2026-12-20T02:54:02.207Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- command-reference-exec.md にサブコマンドごとの見出し（22）を立て、段落・表・例を移した。他文書の節名参照 13 か所（文書 6 件）を付け替え、個票の対応結果と CHANGELOG 案を記入した。本文の行は行数（570→604、増分は見出しと空行のみ）で確認した。親の検証（lint:md・lint:fm・docs:build）は未実行。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/030-project-management/pm-orchestrator-playbook.md`: 変更、+2 / -2 行
- `cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-exec-commands.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-job-execution.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/use-case-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更

## 3. 申し送り

- 親の検証で npm run lint:md、npm run lint:fm、npm run docs:build を通すこと（executor は未実行）。
- 本文の行の欠落確認は、スクリプトの実行が承認されなかったため行数（570→604）での確認にとどまる。移した段落は元の文を貼り直したため、誤字の混入がないかは差分で確かめること。
- 段落の順番を入れ替えた箇所（章 1 の共通表の前後、exec handoff、章 3 の task.steps、章 4 の使い分けの段落、章 5 の内部用コマンドの表、章 2 の安全条件の参照）は個票の対応結果 5.2 に記載。
- CHANGELOG は変更していない。区分と行の文案は個票の対応結果 5.5 に記載。
- 適用外の検証（runner の判定）: `npm run docs:build`（package.json に npm script 'docs:build' がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-NEF5` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                                 | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-NEF5` | `cli`      | `feature/prj-0001/command-reference-headings-exec` | `exec/prj-0001-PJR-NEF5` | merged    | not applicable | `59fab0c762c776905f1860e8655d897d6f7a7f10` | 2026-12-20T02:54:24.623Z |
| `prj-0001:PJR-NEF5` | `vscode`   | `develop`                                          | `exec/prj-0001-PJR-NEF5` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T02:54:24.623Z |

<!-- markdownlint-enable MD013 -->
