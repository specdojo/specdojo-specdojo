---
specdojo:
  id: prj-0001:xer-pjr-kwe8-20261228t140136z-a4f97000
  type: exec-result
  task_id: PJR-KWE8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-KWE8/20261228T140136Z-a4f97000/plan.md
  started_at: "2026-12-28T14:01:55.146Z"
  completed_at: "2026-12-28T17:32:27.848Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 個票の dry-run 結果と作業状態を更新した。個票の整形とカタログ検証を確認済み。実データの dry-run はオーケストレーターの実行結果を転記し、CLI のスナップショットと権限テストを含む全件検証は親 runner に委ねる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:src/catalog/build-references.ts`: 変更
- `cli:src/catalog/build.ts`: 変更
- `cli:src/catalog/catalog.ts`: 変更
- `cli:src/catalog/messages/en.ts`: 変更
- `cli:src/catalog/messages/ja.ts`: 変更
- `cli:src/grade/grade.ts`: 変更
- `cli:src/grade/messages/en.ts`: 変更
- `cli:src/grade/messages/ja.ts`: 変更
- `cli:src/shared/agent-role.ts`: 変更
- `cli:tests/repo/cli-verb-taxonomy.test.ts`: 変更
- `cli:tests/src/commands/agent-role-guard.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:src/grade/command-prune.ts`: 追加
- `cli:src/grade/prune.ts`: 追加
- `cli:tests/src/grade/prune.integration.test.ts`: 追加

## 3. 申し送り

- 適用外の検証: `npm run validate:history-links`（project の package.json に該当スクリプトがない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-KWE8` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                         | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ----------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-KWE8` | `cli`      | `feature/next-0230` | `feature/grade-prune-stale-records` | merged    | not applicable | `36807e9c5fb848db37687a6057767180eb87e6cb` | 2026-12-28T17:32:59.025Z |
| `prj-0001:PJR-KWE8` | `vscode`   | `develop`           | `feature/grade-prune-stale-records` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T17:32:59.025Z |

<!-- markdownlint-enable MD013 -->
