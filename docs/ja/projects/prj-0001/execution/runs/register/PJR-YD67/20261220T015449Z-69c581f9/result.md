---
specdojo:
  id: prj-0001:xer-pjr-yd67-20261220t015449z-69c581f9
  type: exec-result
  task_id: PJR-YD67
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-YD67/20261220T015449Z-69c581f9/plan.md
  started_at: "2026-12-20T01:54:58.445Z"
  completed_at: "2026-12-20T02:04:43.083Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Added the CLI option snapshot test to cli. It collects every command path's options and positional arguments from the commander tree into tests/src/shared/command-shape.snapshot.json. Removing, renaming, or changing the arguments of a stable command fails the test, even with -u. The update procedure and what to do on failure are written at the top of the test file. Updated the ticket's work table and results.

## 2. 変更ファイル

- `cli:tests/helpers/command-shape.ts`: 追加
- `cli:tests/src/shared/command-shape.snapshot.json`: 追加
- `cli:tests/src/shared/command-shape.test.ts`: 追加

## 3. 申し送り

- Not yet written in the command reference: the 'CLI のコマンドとオプション' row of the promises list still lists '--help の印、コマンドの区分の表とのテスト' as the way to check its shape. Adding the snapshot test (cli:tests/src/shared/command-shape.test.ts) and the scope of the promise (human-facing output is not promised) should go there after the question that decides which commands to promote. This is also recorded in the ticket's results.
- The update procedure and the response when a stable change fails are in the comment at the top of cli:tests/src/shared/command-shape.test.ts. Update: `npx vitest run --config vitest.unit.config.ts tests/src/shared/command-shape.test.ts -u`. Breaking changes are allowed only with `SPECDOJO_ALLOW_BREAKING_COMMAND_SHAPE=1` after a decision.
- CHANGELOG: none (test-only change, no user impact). Recorded in the ticket's 'CHANGELOG に書く事項' subsection.
- A scratch stub cli:tmp/gen-command-shape.ts remains (rm was not permitted). tmp/ is excluded from commits; remove it by hand if needed.
- Could not confirm with git status that the cli changes are only the 3 files (permission denied). Expected cli changes: tests/helpers/command-shape.ts, tests/src/shared/command-shape.test.ts, tests/src/shared/command-shape.snapshot.json.
- 適用外の検証: `npm run validate:history-links`（The validate:history-links script does not exist in the project repository's package.json (npm error Missing script)）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-YD67` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                          | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-YD67` | `cli`      | `feature/prj-0001/cli-option-snapshot-test` | `exec/prj-0001-PJR-YD67` | merged    | not applicable | `ea2cd190824391254b29438550c42f7158aa515e` | 2026-12-20T02:12:54.181Z |
| `prj-0001:PJR-YD67` | `vscode`   | `develop`                                   | `exec/prj-0001-PJR-YD67` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T02:12:54.181Z |

<!-- markdownlint-enable MD013 -->
