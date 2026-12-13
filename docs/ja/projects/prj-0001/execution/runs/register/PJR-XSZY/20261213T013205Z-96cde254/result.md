---
specdojo:
  id: prj-0001:xer-pjr-xszy-20261213t013205z-96cde254
  type: exec-result
  task_id: PJR-XSZY
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XSZY/20261213T013205Z-96cde254/plan.md
  started_at: "2026-12-13T01:32:12.849Z"
  completed_at: "2026-12-13T01:44:03.564Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Claim results for human tasks and tasks with no plan now go in runs/&lt;origin&gt;/&lt;item&gt;/fixed/, so the T-KATA-...-140 result path drops from 161 to 116 characters. Document IDs and result reuse on re-claim are unchanged. Claim checks the result path before writing and stops with exit 1 if it is over 160 characters. exec shorten-run-dirs moves the old &lt;item&gt;/&lt;item&gt;/ folders to fixed/ and counts them in --dry-run. The migration notice pattern no longer matches fixed/. Tests and docs are updated; the CHANGELOG draft and ticket sections are filled in.

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/exec/commands.ts`: 変更
- `cli:src/exec/core.ts`: 変更
- `cli:src/exec/results.ts`: 変更
- `cli:src/exec/shorten-run-dirs.ts`: 変更
- `cli:src/migrations/migrate-records.ts`: 変更
- `cli:src/shared/run-records.ts`: 変更
- `cli:templates/notices/records-migration-0-15.yaml`: 変更
- `cli:tests/src/exec/run-records.test.ts`: 変更
- `cli:tests/src/exec/shorten-run-dirs.test.ts`: 変更
- `cli:tests/src/migrations/migrate-records.integration.test.ts`: 変更
- `cli:tests/src/exec/fixed-name-run.test.ts`: 追加

## 3. 申し送り

- Folder name chosen: `fixed` (runs/&lt;origin&gt;/&lt;item&gt;/fixed/). Reasons: constant length (5 characters) whatever the task ID length; derived from the task ID alone, so re-claiming reuses the same result; cannot clash with &lt;UTC&gt;-&lt;rand&gt; run folders; matches the existing fixed-name concept. Also written in the ticket's 対応結果 section.
- The folder runs/schedule/T-KATA-WAVE-3-trc-requirements-to-tests-sample-140/20261212T162108Z-human/ that the orchestrator moved by hand matches neither the &lt;UTC&gt;-&lt;rand&gt; pattern nor the PJR-0E58 identifier, so exec shorten-run-dirs will not move it. Claiming that task again would create a separate result under fixed/. Reading by `task_id` still works. Move it to fixed/ by hand if you want them in one place.
- When run through migrate-records.js, the run-dirs stage now moves &lt;item&gt;/&lt;item&gt;/ to fixed/ first, so the item-named-runs stage (PJR-0E58) has nothing left to move. Run on its own, that stage still moves them to &lt;UTC&gt;-&lt;id&gt;. Whether to retire it is a separate decision.
- Existing prj-0001 records (docs/ja/projects/prj-0001/execution/runs/) were not moved. The orchestrator moves them with exec shorten-run-dirs (check the count with --dry-run first).
- CHANGELOG.md is unchanged. The 不具合修正 entry draft is in the ticket section 5.4 'CHANGELOG に書く事項'.
- 適用外の検証: `npm run validate:history-links`（The project repository's package.json has no validate:history-links script (npm run reported a missing script)）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XSZY` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch               | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-XSZY` | `cli`      | `feature/prj-0001/human-run-dir` | `exec/prj-0001-PJR-XSZY` | merged    | not applicable | `6d6b98029ae9bd8b31ce4ebb9802d260917c1233` | 2026-12-13T01:51:19.016Z |
| `prj-0001:PJR-XSZY` | `vscode`   | `develop`                        | `exec/prj-0001-PJR-XSZY` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T01:51:19.016Z |

<!-- markdownlint-enable MD013 -->
