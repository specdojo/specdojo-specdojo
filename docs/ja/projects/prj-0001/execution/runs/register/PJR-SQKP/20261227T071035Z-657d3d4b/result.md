---
specdojo:
  id: prj-0001:xer-pjr-sqkp-20261227t071035z-657d3d4b
  type: exec-result
  task_id: PJR-SQKP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SQKP/20261227T071035Z-657d3d4b/plan.md
  started_at: "2026-12-27T07:10:47.319Z"
  completed_at: "2026-12-27T08:01:08.324Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の検証で落ちた 2 件を直した。cli の tests/templates/commit-message-skill.test.ts の表 `SUBJECT_RULES` に、足した指示と skill の決まりの対を 1 行足した。個票の対応結果では、末尾に空白のあるインラインコードを言葉に替え、足したテストの対も記した。実装と skill の本文は変えていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:src/exec/product-commit-subject.ts`: 変更
- `cli:src/exec/register-product-message.ts`: 変更
- `cli:src/exec/repo-integration.ts`: 変更
- `cli:src/exec/run/register-finalize.ts`: 変更
- `cli:src/exec/run/register-resume.ts`: 変更
- `cli:src/exec/run/register-sync.ts`: 変更
- `cli:src/exec/worktree-ops-merge.ts`: 変更
- `cli:src/register/commit-message.ts`: 変更
- `cli:tests/src/exec/product-commit-subject.test.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e-runs.integration.test.ts`: 変更
- `cli:tests/src/exec/register-resume-register-sync.integration.test.ts`: 変更
- `cli:tests/src/exec/worktree-linear-integration.integration.test.ts`: 変更
- `cli:tests/src/register/commit-message.test.ts`: 変更
- `cli:tests/templates/commit-message-skill.test.ts`: 変更
- `cli:src/exec/integration-commit.ts`: 追加
- `cli:src/exec/pre-merge-commit-hook.ts`: 追加
- `cli:tests/src/exec/commit-subject-fallback.test.ts`: 追加
- `cli:tests/src/exec/pre-merge-commit-hook.test.ts`: 追加
- `cli:tests/src/exec/ticket-response-recovery.integration.test.ts`: 追加
- `cli:tests/src/exec/worktree-linear-integration-audit.integration.test.ts`: 追加

## 3. 申し送り

- grade の worktree が作る commit（`cli:src/exec/grade-worktree.ts`）は、`commit.gpgSign` が有効でも署名しない。監査の指摘の外なので変えていない。
- 変更履歴のファイルは変えていない。「移行の注意」の差し替えの文案と、「変更」に足す項は、個票の対応結果の小節「変更履歴に書く事項」に書いた。公開の作業で写す。
- `pre-merge-commit` hook の入口の判定は、同じ形の文を置いたテストで確かめた。実物の lefthook・husky は動かしていない。
- 監査の A-4〜A-8 は、この項目の対象の外である。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-SQKP` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch       | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-SQKP` | `cli`      | `feature/audit-fix-1227` | `exec/prj-0001-PJR-SQKP` | merged    | not applicable | `79cca0639db8adf404eeea948be7507db79ffdb7` | 2026-12-27T08:01:59.839Z |
| `prj-0001:PJR-SQKP` | `vscode`   | `develop`                | `exec/prj-0001-PJR-SQKP` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T08:01:59.839Z |

<!-- markdownlint-enable MD013 -->
