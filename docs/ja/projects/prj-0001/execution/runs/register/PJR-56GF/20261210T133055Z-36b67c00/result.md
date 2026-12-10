---
specdojo:
  id: prj-0001:xer-pjr-56gf-20261210t133055z-36b67c00
  type: exec-result
  task_id: PJR-56GF
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-56GF/20261210T133055Z-36b67c00/plan.md
  started_at: "2026-12-10T13:31:08.830Z"
  completed_at: "2026-12-10T13:46:10.828Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Added a projects-only scope to cli @specdojo/docs-site `(SPECDOJO_DOCS_SCOPE=projects;` SpecDojo and product docs are not staged; wikilinks and links go to docs.specdojo.org or the declared GitHub URLs; private repos are never linked; exec-record source URL is configurable per project). Unit tests show the default build is unchanged. The ticket now has the inclusion and link policy, the full workflow proposal, the package.json and .gitignore proposals, and the GitHub and DNS steps for the user. Work item 2 (local CI-like build) is still open because shell writes are blocked in the executor sandbox; its procedure is in the ticket.

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:packages/docs-site/.vitepress/config.mts`: 変更
- `cli:packages/docs-site/.vitepress/exec-record-links.ts`: 変更
- `cli:packages/docs-site/.vitepress/kata-staging.ts`: 変更
- `cli:packages/docs-site/README.md`: 変更
- `cli:packages/docs-site/.vitepress/site-scope.ts`: 追加
- `cli:tests/packages/docs-site/site-scope.test.ts`: 追加

## 3. 申し送り

- Work item 2 is not done: run the local CI-like build with the procedure in the ticket section 手元の組み立ての手順 and record page count, elapsed time, max RSS, the absence of ja/specdojo and ja/product in the output, and the warning counts in the ticket. The executor sandbox could not run git clone, mkdir, npm ci or the build.
- Release the cli docs-site change as a new @specdojo/docs-site version (probably 0.11.0) before adding it to the project package.json; the published 0.10.1 does not support `SPECDOJO_DOCS_SCOPE.`
- Protected changes to apply after user approval: add .github/workflows/publish-project-docs.yml (full text in the ticket), add the @specdojo/docs-site devDependency, and add the /.vitepress/{dist,cache,mermaid,d2,kata-staging}/ entries to .gitignore. .specdojo/specdojo.config.json does not change; the prj-0002 overlay is only applied inside the CI copy.
- Risk: 5 watch-scan reports under docs/ja/projects/prj-0001/execution/reports/watch-scan/ link to absolute local paths (/workspaces/...). The VitePress dead-link check will probably stop the build; if it does, fix the links and the report generator in a separate item.
- schedule only fires from the workflow on the default branch: to run the daily build, put the same workflow on the default branch too (checkout uses ref project/prj-0001/develop) and allow that branch in the github-pages environment.
- After publishing, point the docs.specdojo.org top-menu project entry at projects.specdojo.org (separate item).
- 適用外の検証: `npm run validate:history-links`（The project package.json has no validate:history-links script）
- 人の確認が必要: `Local CI-like docs site build (clone layout + specdojo build + specdojo-docs-site build with 8 GB heap)`（Shell writes (git clone/mkdir/npm ci/build) are blocked in the executor sandbox. The orchestrator should run the procedure in the ticket section 手元の組み立ての手順 and record the results.）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-56GF` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-56GF` | `cli`      | `feature/project-docs-site` | `exec/prj-0001-PJR-56GF` | merged    | not applicable | `7bbcac76895135d35ba18d35bfe28473ff7d4ab6` | 2026-12-10T13:53:18.816Z |
| `prj-0001:PJR-56GF` | `vscode`   | `develop`                   | `exec/prj-0001-PJR-56GF` | unchanged | not applicable | not applicable (no changes)                | 2026-12-10T13:53:18.816Z |

<!-- markdownlint-enable MD013 -->
