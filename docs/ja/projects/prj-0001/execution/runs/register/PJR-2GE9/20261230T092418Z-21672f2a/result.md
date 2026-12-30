---
specdojo:
  id: prj-0001:xer-pjr-2ge9-20261230t092418z-21672f2a
  type: exec-result
  task_id: PJR-2GE9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2GE9/20261230T092418Z-21672f2a/plan.md
  started_at: "2026-12-30T09:24:25.931Z"
  completed_at: "2026-12-30T09:35:00.060Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 版の記載を 0.23.1 に直し、古いログを消すことをお知らせの本文に書きました。旧ファイル run-logs-untracked-0-24.yaml は削除済みで、個票の作業内容と対応結果も更新しました。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-outcome-guide.md`: 変更
- `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-outcome-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:templates/notices/run-logs-untracked-0-24.yaml`: 削除
- `cli:tests/src/notice/notice.test.ts`: 変更
- `cli:templates/notices/run-logs-untracked-0-23-1.yaml`: 追加

## 3. 申し送り

- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-2GE9` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch            | exec branch                       | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------- | --------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-2GE9` | `cli`      | `feature/lighten-run-records` | `feature/lighten-records-in-0231` | merged    | not applicable | `312f44ebd6f5e65884259f3b37b73d66bbc89554` | 2026-12-30T09:35:24.814Z |
| `prj-0001:PJR-2GE9` | `vscode`   | `develop`                     | `feature/lighten-records-in-0231` | unchanged | not applicable | not applicable (no changes)                | 2026-12-30T09:35:24.814Z |

<!-- markdownlint-enable MD013 -->
