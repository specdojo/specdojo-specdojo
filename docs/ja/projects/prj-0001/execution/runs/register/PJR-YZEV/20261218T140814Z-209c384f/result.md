---
specdojo:
  id: prj-0001:xer-pjr-yzev-20261218t140814z-209c384f
  type: exec-result
  task_id: PJR-YZEV
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-YZEV/20261218T140814Z-209c384f/plan.md
  started_at: "2026-12-18T14:08:24.868Z"
  completed_at: "2026-12-18T14:27:56.757Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Reworked specdojo update in cli. Update now evaluates `before_update` migration notices before installing and stops with steps and a rollback command (set on `register-sync-removal-0-19`). init, config scaffold, devcontainer scaffold and update record distributed copies in `.specdojo/distributed-files.json`, which update and doctor use to tell untouched copies from edited ones at the same version. Added `update --files-only` and `--apply-unmodified`, a one-line doctor warning, and a `Next steps:` summary. Added unit and integration tests and updated command-reference, the quick-start guide and the schema versioning standard. The ticket's work table and results are filled in, with release-note and CHANGELOG drafts. The real 0.18.0 → 0.19.0 trial could not run in the sandbox (`tsc`, `npm` and `cp` needed approval). It is recorded as a human handoff with a code-based prediction and a procedure, and the ticket row stays open.

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/standards/schema-versioning-standard.md`: 変更
- `cli:docs/specdojo/schemas/v1/notice.schema.yaml`: 変更
- `cli:src/commands/update.ts`: 変更
- `cli:src/devcontainer/scaffold.ts`: 変更
- `cli:src/doctor/doctor.ts`: 変更
- `cli:src/notice/command.ts`: 変更
- `cli:src/notice/notice.ts`: 変更
- `cli:src/shared/github-actions-scaffold.ts`: 変更
- `cli:src/shared/lefthook-scaffold.ts`: 変更
- `cli:src/shared/provider-scaffold.ts`: 変更
- `cli:src/update/command.ts`: 変更
- `cli:src/update/generated-drift.ts`: 変更
- `cli:src/update/run.ts`: 変更
- `cli:src/update/scaffold-drift.ts`: 変更
- `cli:templates/notices/register-sync-removal-0-19.yaml`: 変更
- `cli:tests/src/devcontainer/scaffold.test.ts`: 変更
- `cli:tests/src/doctor/doctor.test.ts`: 変更
- `cli:tests/src/notice/notice.integration.test.ts`: 変更
- `cli:tests/src/notice/notice.test.ts`: 変更
- `cli:tests/src/shared/provider-scaffold.test.ts`: 変更
- `cli:tests/src/update/run.test.ts`: 変更
- `cli:src/shared/distributed-files.ts`: 追加
- `cli:src/update/distributed-status.ts`: 追加
- `cli:tests/src/shared/distributed-files.test.ts`: 追加

## 3. 申し送り

- Not done: the real 0.18.0 → 0.19.0 trial (ticket work row No.7). In the executor sandbox, `tsc`, `npm` and `cp` needed approval, so no 0.19.0 candidate tarball could be built. Follow the procedure in ticket section 5.3: pack the cli worktree as 0.19.0; in an empty repo install specdojo@0.18.0, add `register_sync` to the config, and run `config scaffold --provider claude`; run 0.18.0 `update --to &lt;tarball&gt;` with `--dry-run` and with `--no-interactive`; then run the 0.19.0 update through npx and check that it stops before installing. Write the results into section 5.3 and revise the release-note draft in 5.4 if they differ.
- Section 5.3 is a prediction from reading the released 0.18.0 dist code (`project/node_modules/specdojo` is 0.18.0), not an executed result. Prediction: 0.18.0 `update` installs 0.19.0 without checking and only lists `register-sync-removal-0-19` afterwards; 0.19.0 then cannot load the config and `notice apply` cannot file the notice. The command reference and the release-note draft recommend `npx specdojo@0.19.0 update --dry-run` from 0.18.x; confirm it in the trial.
- Decisions recorded in ticket section 5.1: flag `before_update: true` in the notice schema; record file `.specdojo/distributed-files.json` (`version`, `files.&lt;path&gt;.sha256`, `files.&lt;path&gt;.specdojo_version`); options `update --files-only` and `--apply-unmodified`; repositories without a record keep today's handling (`unknown` at the same version) and get a record on their next update.
- Behavior change: a non-dry-run `update` now writes `.specdojo/distributed-files.json` and lists it in the changed files to commit. It is under `.specdojo/`, so it counts as protected config for agents and humans commit it.
- Not recorded or compared: `.vscode/extensions.json` and the markdownlint settings (`.markdownlintignore` etc.) written by init. Listed as a remaining issue in ticket section 5.6.
- `CHANGELOG.md` is unchanged; the CHANGELOG entry text is in ticket section 5.5 and the release-note draft in 5.4.
- Scratch file left under the worktree `tmp/` (excluded from commits): `tmp/yzev-scripts/build-pkg.sh`, an unexecuted helper for building the 0.19.0 candidate package.
- 適用外の検証: `npm run validate:history-links`（The project repository package.json has no validate:history-links script (only lint:md, lint:fm, lint:mermaid, lint:d2, format); the ticket uses only wikilinks）
- 人の確認が必要: `0.18.0 → 0.19.0 update trial on a repository with register_sync (0.18.0 update with --dry-run and without, then 0.19.0 update via npx)`（Building the 0.19.0 candidate tarball and the trial repo needed approval for tsc, npm and cp in the sandbox; follow the procedure in ticket section 5.3 and record the results there）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-YZEV` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch               | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-YZEV` | `cli`      | `feature/prj-0001/update-review` | `exec/prj-0001-PJR-YZEV` | merged    | not applicable | `ba7128391ee630dfec85b9806bfdd112c3598471` | 2026-12-18T14:36:00.683Z |
| `prj-0001:PJR-YZEV` | `vscode`   | `develop`                        | `exec/prj-0001-PJR-YZEV` | unchanged | not applicable | not applicable (no changes)                | 2026-12-18T14:36:00.683Z |

<!-- markdownlint-enable MD013 -->
