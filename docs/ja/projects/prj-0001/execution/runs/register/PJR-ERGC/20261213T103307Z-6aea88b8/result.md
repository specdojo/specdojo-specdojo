---
specdojo:
  id: prj-0001:xer-pjr-ergc-20261213t103307z-6aea88b8
  type: exec-result
  task_id: PJR-ERGC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ERGC/20261213T103307Z-6aea88b8/plan.md
  started_at: "2026-12-13T10:33:18.315Z"
  completed_at: "2026-12-13T10:48:18.742Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-ERGC: add events now record `origin_repository` with `origin_project,` so an item from a project with the same ID in another repository appears in the inbox. Inbox origins are shown by the receiver's `external_projects` alias, or as &lt;project&gt;@&lt;repository&gt; when there is no alias. When delegating, --from/--depends-on refs to the caller's own same-ID project are rewritten to the target's alias for the caller; without such an alias the add stops before writing. The docs site resolves [[&lt;alias&gt;:&lt;id&gt;]] and warns about ambiguous project-qualified wikilinks. Records without `origin_repository` are read as before. The register guide, config reference and command reference are updated, with unit tests and a two-repository integration test. The ticket's response section (including the CHANGELOG draft) is filled in; CHANGELOG.md is unchanged.

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/register-events.schema.yaml`: 変更
- `cli:packages/docs-site/.vitepress/config.mts`: 変更
- `cli:packages/docs-site/.vitepress/external-links.ts`: 変更
- `cli:src/register/create-commands.ts`: 変更
- `cli:src/register/cross-project.ts`: 変更
- `cli:src/register/events.ts`: 変更
- `cli:src/register/external-project.ts`: 変更
- `cli:src/register/inbox.ts`: 変更
- `cli:tests/packages/docs-site/external-links.test.ts`: 変更
- `cli:tests/src/register/inbox.test.ts`: 変更
- `cli:tests/src/register/same-project-id-across-repos.integration.test.ts`: 追加

## 3. 申し送り

- When releasing, decide whether to add a CHANGELOG migration note telling users to update the CLI on every clone of the receiver: an older register-events.schema.yaml (additionalProperties: false) rejects the new `origin_repository` field in schema validation, though older CLI code can still read the events (same handling as `origin_project` in 0.17.0). The proposed CHANGELOG line (category: 不具合修正) is in the ticket's 対応結果 &gt; CHANGELOG に書く事項 subsection.
- PJR-TDCD (already filed from coderdojo-lessons-specdojo without `origin_repository)` still does not appear in the inbox; the user decides whether to fix it retroactively.
- The target's support for --origin-repository is detected by probing its `register add --help` instead of a version constant, because the next release number is not decided yet.
- 適用外の検証: `npm run validate:history-links`（package.json of the project repository has no validate:history-links script）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-ERGC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-ERGC` | `cli`      | `feature/prj-0001/same-project-id-origin` | `exec/prj-0001-PJR-ERGC` | merged    | not applicable | `d640220a7da27f8a7f6e8e3cb6fb1cac11efe0c2` | 2026-12-13T10:55:27.086Z |
| `prj-0001:PJR-ERGC` | `vscode`   | `develop`                                 | `exec/prj-0001-PJR-ERGC` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T10:55:27.086Z |

<!-- markdownlint-enable MD013 -->
