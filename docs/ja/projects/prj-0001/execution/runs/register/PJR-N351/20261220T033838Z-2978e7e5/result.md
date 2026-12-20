---
specdojo:
  id: prj-0001:xer-pjr-n351-20261220t033838z-2978e7e5
  type: exec-result
  task_id: PJR-N351
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-N351/20261220T033838Z-2978e7e5/plan.md
  started_at: "2026-12-20T03:39:12.185Z"
  completed_at: "2026-12-20T04:37:07.965Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 文書サイトの型・標準・ガイドのページに specdojo.status と意味の節へのリンクを出す実装、意味の節（ドキュメントメタ情報標準「status の意味」）、単体テスト、個票の対応結果を仕上げた。標準の表を prettier で整形した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/document-metadata-standard.md`: 変更
- `cli:packages/docs-site/.vitepress/config.mts`: 変更
- `cli:packages/docs-site/.vitepress/theme/index.ts`: 変更
- `cli:packages/docs-site/.vitepress/theme/DocStatus.vue`: 追加
- `cli:packages/docs-site/.vitepress/theme/doc-status-view.ts`: 追加
- `cli:tests/packages/docs-site/doc-status-view.test.ts`: 追加

## 3. 申し送り

- status の意味はドキュメントメタ情報標準（specdojo:document-metadata-standard）の「status の意味」の節に書いた。
- cli の `npm run typecheck`・`npm run lint:ts` は親の検証、`npm run docs:build` は親の検証とオーケストレーターの確かめで通す（個票の作業内容 No.4 は open）。
- CHANGELOG 文案（Added）: 文書サイトの型（rulebook・recipe・sample・template）と標準・ガイドのページの冒頭に、文書の status（ready・draft・deprecated）と、その意味の説明（ドキュメントメタ情報標準の「status の意味」）へのリンクを表示するようにした。
- 英語のページ（`en/specdojo/`）のリンク先は日本語の標準の節になる（英語版の標準は無い）。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script が無い（Missing script））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-N351` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                  | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-N351` | `cli`      | `feature/prj-0001/docs-site-status` | `exec/prj-0001-PJR-N351` | merged    | not applicable | `4e0bfdcec32912205ae45c8e1a6cae738eb23683` | 2026-12-20T04:45:14.045Z |
| `prj-0001:PJR-N351` | `vscode`   | `develop`                           | `exec/prj-0001-PJR-N351` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T04:45:14.045Z |

<!-- markdownlint-enable MD013 -->
