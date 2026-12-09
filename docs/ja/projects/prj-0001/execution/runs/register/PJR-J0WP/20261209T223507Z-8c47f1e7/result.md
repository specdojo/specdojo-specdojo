---
specdojo:
  id: prj-0001:xer-pjr-j0wp-20261209t223507z-8c47f1e7
  type: exec-result
  task_id: PJR-J0WP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-J0WP/20261209T223507Z-8c47f1e7/plan.md
  started_at: "2026-12-09T22:41:46.603Z"
  completed_at: "2026-12-09T22:50:59.784Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Added `repos[].preview_branch` and guarded-push fast-forward pushes of a product integration branch tip to the declared preview branch, with --from refusing any other source. Added unit/integration tests and updated the command/config references, branching standard, orchestrator guide and CHANGELOG. Wrote proposals for the protected settings (config, CLAUDE.md, playbook) in the ticket's results section.

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/commands/guarded-push.ts`: 変更
- `cli:src/git/guarded-push.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:tests/src/git/guarded-push.integration.test.ts`: 変更
- `cli:tests/src/git/guarded-push.test.ts`: 変更
- `cli:tests/src/shared/specdojo-config-repos.test.ts`: 変更
- `cli:src/shared/preview-branch.ts`: 追加

## 3. 申し送り

- Not changed by the executor (protected): add `"preview_branch": "site/next"` to the `cli` element of `projects.prj-0001.repos` in `.specdojo/specdojo.config.json`.
- Not changed by the executor (protected): in the CLAUDE.md Safety push sentence, add 'and the publishing branch declared in the config (`repos[].preview_branch`, receiving the integration branch tip by fast-forward)' to the product-repository scope. The proposed wording is in the ticket's results section.
- Not changed by the executor: in the playbook section 'two versions of the docs site', replace `git push origin develop:site/next` with `npx specdojo guarded-push --project prj-0001 --repo cli --branch site/next --dry-run`, then run the same arguments with `--expect &lt;Tip SHA&gt;` after approval. Replace 'the user pushes' with 'the orchestrator pushes via guarded-push with approval each time; stable (tags, main) and npm publishing stay with the user'.
- Work item 4 (merge into cli develop, apply the settings, rules and playbook changes, confirm with `--dry-run`) remains open for specdojo-orchestrator.
- 適用外の検証: `npm run validate:history-links`（The project repository package.json does not define validate:history-links）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-J0WP` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                    | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-J0WP` | `cli`      | `feature/guarded-push-preview-branch` | `exec/prj-0001-PJR-J0WP` | merged    | not applicable | `42c38351a9ec57c6e5de0acfd98c1fc832f20125` | 2026-12-09T22:57:34.168Z |
| `prj-0001:PJR-J0WP` | `vscode`   | `develop`                             | `exec/prj-0001-PJR-J0WP` | unchanged | not applicable | not applicable (no changes)                | 2026-12-09T22:57:34.168Z |

<!-- markdownlint-enable MD013 -->
