---
specdojo:
  id: prj-0001:xer-pjr-6ck8-20261215t091221z-54b79c03
  type: exec-result
  task_id: PJR-6CK8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-6CK8/20261215T091221Z-54b79c03/plan.md
  started_at: "2026-12-15T09:12:32.184Z"
  completed_at: "2026-12-15T09:19:00.711Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- cli:docs/ja/specdojo/standards/test-document-scope-standard.md を deprecated にし、非推奨の理由・時期、CBT の5種類への案内を追加して旧本文を保存した。cli:packages/docs-site/.vitepress/sidebar-config.ts の対象項目を「標準」末尾の「旧（deprecated）」へ移し、ほかの標準の順序・表示を維持した。docs/ja/projects/prj-0001/controls/project-register/pjr-6ck8-test-scope-standard-cbt.md に実施内容・検証結果を記録した。result は編集していない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/test-document-scope-standard.md`: 変更
- `cli:packages/docs-site/.vitepress/sidebar-config.ts`: 変更

## 3. 申し送り

- 適用外の検証: `npm run validate:history-links`（個票を変更した project の package.json に該当 script がない。）
- 適用外の検証: `npm run validate:schema:file`（変更ファイルは Markdown と TypeScript のみで、YAML の変更がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-6CK8` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-6CK8` | `cli`      | `develop`          | `exec/prj-0001-PJR-6CK8` | merged    | not applicable | `60e680006c68a7d6e83f8d3d5bbd7c48173eedca` | 2026-12-15T09:19:46.773Z |
| `prj-0001:PJR-6CK8` | `vscode`   | `develop`          | `exec/prj-0001-PJR-6CK8` | unchanged | not applicable | not applicable (no changes)                | 2026-12-15T09:19:46.773Z |

<!-- markdownlint-enable MD013 -->
