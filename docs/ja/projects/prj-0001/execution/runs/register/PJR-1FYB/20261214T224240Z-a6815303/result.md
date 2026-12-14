---
specdojo:
  id: prj-0001:xer-pjr-1fyb-20261214t224240z-a6815303
  type: exec-result
  task_id: PJR-1FYB
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1FYB/20261214T224240Z-a6815303/plan.md
  started_at: "2026-12-14T22:42:48.590Z"
  completed_at: "2026-12-14T22:48:36.271Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 「テスト」の分類の末尾に小分類「旧試験の型（deprecated）」を設定で追加し、13 種類を並べた。変更は `cli:packages/docs-site/.vitepress/sidebar-kata.ts`、`cli:packages/docs-site/.vitepress/sidebar-kata-config.ts`、`cli:tests/packages/docs-site/sidebar-kata.test.ts` と個票。13 種類には recipe・template が無いため、小分類はルールとサンプルのメニューに出る。テストは executor では実行していない。`cli:tmp/print-kata-menu.ts` は削除に承認が必要だったため `export {};` だけの状態で残っている（commit 対象外）。

## 2. 変更ファイル

- `cli:packages/docs-site/.vitepress/sidebar-kata-config.ts`: 変更
- `cli:packages/docs-site/.vitepress/sidebar-kata.ts`: 変更
- `cli:tests/packages/docs-site/sidebar-kata.test.ts`: 変更

## 3. 申し送り

- `site/next` への公開は本タスクに含めていない。利用者の依頼（CBT の確認のため `site/next` に出す）への対応は、統合後に承認を得て行う。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-1FYB` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-1FYB` | `cli`      | `develop`          | `exec/prj-0001-PJR-1FYB` | merged    | not applicable | `64ff06dfaae7abfba86847d7a4a7df46a2dd070f` | 2026-12-14T22:55:44.936Z |
| `prj-0001:PJR-1FYB` | `vscode`   | `develop`          | `exec/prj-0001-PJR-1FYB` | unchanged | not applicable | not applicable (no changes)                | 2026-12-14T22:55:44.936Z |

<!-- markdownlint-enable MD013 -->
