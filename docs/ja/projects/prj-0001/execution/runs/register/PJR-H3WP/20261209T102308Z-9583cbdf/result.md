---
specdojo:
  id: prj-0001:xer-pjr-h3wp-20261209t102308z-9583cbdf
  type: exec-result
  task_id: PJR-H3WP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-H3WP/20261209T102308Z-9583cbdf/plan.md
  started_at: "2026-12-09T10:23:14.164Z"
  completed_at: "2026-12-09T10:28:31.057Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- guarded-push now accepts single-segment feature/&lt;topic&gt; for declared product repositories (--repo), keeps feature/&lt;project-id&gt;/&lt;topic&gt;, and leaves the project repository scope and safety checks unchanged. Updated the unit and integration tests, command reference, branching standard, two guides and the ticket.

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 変更
- `cli:src/commands/guarded-push.ts`: 変更
- `cli:src/git/guarded-push.ts`: 変更
- `cli:tests/src/git/guarded-push.integration.test.ts`: 変更
- `cli:tests/src/git/guarded-push.test.ts`: 変更

## 3. 申し送り

- Item 4 of the ticket is open: after integration and dist rebuild, the orchestrator runs `npx specdojo guarded-push --project prj-0001 --repo cli --dry-run` on a feature/&lt;topic&gt; branch, and pushes only after user approval.
- Protected docs were not edited. Proposed wording is in ticket section 5.3 for specdojo-specdojo CLAUDE.md, specdojo-cli CLAUDE.md, .github/copilot-instructions.md and the orchestrator definitions (.claude/agents, .github/agents, .agents/specdojo-orchestrator.agent.md, .codex/agents; keep the bodies byte-identical). The orchestrator applies it on a feature branch after user approval.
- Decision: product feature/&lt;topic&gt; uses the hotfix/&lt;topic&gt; emptiness and character rules but must be a single segment without `/`, and feature/&lt;project-id&gt; itself is rejected. This keeps other projects' feature/&lt;other-project-id&gt;/&lt;topic&gt; branches out of scope and follows the standard's ban on a terminal feature/&lt;project-id&gt; branch.
- CHANGELOG draft (category: 変更): guarded-push --repo &lt;name&gt; can also push a product repository's feature/&lt;topic&gt; (single segment); feature/&lt;project-id&gt;/&lt;topic&gt; is still accepted; the project repository scope is unchanged. It is also in ticket section 5.4.
- Optional follow-up: the naming rules in git-branching-standard (the product repository row and the note about existing feature/&lt;topic&gt;) still ask for a project ID in new product feature branches. Changing them is a separate item.
- 適用外の検証: `npm run validate:history-links`（package.json of the project repository has no validate:history-links script (npm reported a missing script)）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-H3WP` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                           | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-H3WP` | `cli`      | `feature/guarded-push-product-feature-topic` | `exec/prj-0001-PJR-H3WP` | merged    | not applicable | `0092c1b10c0208460c724b3c5a69f84f54f51ba4` | 2026-12-09T10:35:03.533Z |
| `prj-0001:PJR-H3WP` | `vscode`   | `develop`                                    | `exec/prj-0001-PJR-H3WP` | unchanged | not applicable | not applicable (no changes)                | 2026-12-09T10:35:03.533Z |

<!-- markdownlint-enable MD013 -->
