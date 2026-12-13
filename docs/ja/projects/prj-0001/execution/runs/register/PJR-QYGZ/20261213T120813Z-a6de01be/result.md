---
specdojo:
  id: prj-0001:xer-pjr-qygz-20261213t120813z-a6de01be
  type: exec-result
  task_id: PJR-QYGZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QYGZ/20261213T120813Z-a6de01be/plan.md
  started_at: "2026-12-13T12:10:09.757Z"
  completed_at: "2026-12-13T12:25:25.449Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Added coordinator.manages / `coordinated_by` settings with validation, a shared refs reader, and `coordinator collect` (table/JSON, --status, unreadable rows; dependency and inbox checks reuse the existing logic), with unit and two-repository integration tests. Updated the schema, config reference, command reference, design guide, and the ticket's work table and results.

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/commands/cli-program.ts`: 変更
- `cli:src/register/dependency.ts`: 変更
- `cli:src/register/derivation.ts`: 変更
- `cli:src/register/external-project.ts`: 変更
- `cli:src/register/inbox.ts`: 変更
- `cli:src/shared/command-stability.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:src/commands/coordinator.ts`: 追加
- `cli:src/coordinator/collect.ts`: 追加
- `cli:src/register/ref-snapshot.ts`: 追加
- `cli:src/shared/coordinator-config.ts`: 追加
- `cli:tests/src/coordinator/collect.integration.test.ts`: 追加
- `cli:tests/src/coordinator/collect.test.ts`: 追加
- `cli:tests/src/shared/coordinator-config.test.ts`: 追加

## 3. 申し送り

- Work table row 7 (parent validation including npm test) is left open: it is confirmed by the parent runner's results.
- Proposed CHANGELOG line (category Added): Added `coordinator collect`. It reads the items of every project listed in the coordinator project's `coordinator.manages`, whether in the same repository or another, from Git refs in one shape, and prints them as a table or JSON. Added `projects.&lt;id&gt;.coordinator.manages` and `projects.&lt;id&gt;.coordinated_by.project` to the settings (PJR-QYGZ).
- `_ASSUMPTION_:` the design's `--date` option does not affect what collect reads, so it was not implemented and was removed from the design guide; plan dates belong to `plan draft`.
- `_ASSUMPTION_:` `autopilot.approval_ref` is output as null until the approval-reference entry point (design child todo #4) exists.
- `_ASSUMPTION_:` the repository part of the duplicate-detection key compares the real path of the main working tree, not the directory name; output shows the directory name.
- The command reference chapter was added as chapter 21 `coordinator`, before the related-guides chapter (now 22), to avoid renumbering earlier chapters.
- 適用外の検証: `npm run validate:history-links`（The project repository package.json has no validate:history-links script）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-QYGZ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch    | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-QYGZ` | `cli`      | `feature/coordinator` | `exec/prj-0001-PJR-QYGZ` | merged    | not applicable | `dad2b05ee8c8847dcc01b65cd8e0b83229a5024f` | 2026-12-13T12:33:12.209Z |
| `prj-0001:PJR-QYGZ` | `vscode`   | `develop`             | `exec/prj-0001-PJR-QYGZ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T12:33:12.209Z |

<!-- markdownlint-enable MD013 -->
