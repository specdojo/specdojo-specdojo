---
specdojo:
  id: prj-0001:xer-pjr-2tqs-20261211t115551z-655621d5
  type: exec-result
  task_id: PJR-2TQS
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2TQS/20261211T115551Z-655621d5/plan.md
  started_at: "2026-12-11T11:55:59.331Z"
  completed_at: "2026-12-11T12:09:11.456Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- docs-site に `SPECDOJO_DOCS_PRODUCT_REPOS`・`SPECDOJO_DOCS_PRODUCT_LABEL`・`SPECDOJO_DOCS_PROJECT_SITE_URL` を足し、specdojo-lp の取り込み・プロダクトごとのサイドバーの区画・projects.specdojo.org への入口と wikilink を実装した（未設定時は既定・projects の組み立てとも従来どおりで、ユニットテストで確認）。ifd-specdojo・opr-docs-site-publishing・docs-site の README を合わせ、deploy.yml の変える段の全文の案を個票の対応結果に書いた。作業 3（deploy.yml の反映と /next/ の確かめ）はオーケストレーターに残る。

## 2. 変更ファイル

- `cli:docs/ja/product/030-architecture/020-infrastructure/ifd-specdojo.md`: 変更
- `cli:docs/ja/product/090-operations/opr-docs-site-publishing.md`: 変更
- `cli:packages/docs-site/.vitepress/config.mts`: 変更
- `cli:packages/docs-site/.vitepress/external-links.ts`: 変更
- `cli:packages/docs-site/.vitepress/product-repos.ts`: 変更
- `cli:packages/docs-site/README.md`: 変更
- `cli:tests/packages/docs-site/external-links.test.ts`: 変更
- `cli:tests/packages/docs-site/product-repos.test.ts`: 変更

## 3. 申し送り

- 作業 3（オーケストレーター）: 個票の「`deploy.yml` の案」を利用者の承認のもとで `cli:.github/workflows/deploy.yml` へ反映する（prj-0002 を重ねる段と、設定の `projects` に prj-0002 を足す書き換えを外す。checkout の段で specdojo-lp を `$RUNNER_TEMP/specdojo-lp` へ取り出す。stable と next の `env` に `SPECDOJO_DOCS_PRODUCT_REPOS`・`SPECDOJO_DOCS_PRODUCT_LABEL`・`SPECDOJO_DOCS_PROJECT_SITE_URL` を足す）。その後 `site/next` を進めて `/next/` を組み立て、opr-docs-site-publishing の「公開した後の確かめ」の 5 を行う（`/next/ja/projects/prj-0002/` が 404、`/next/ja/product/specdojo-lp/` がある、サイドバーが「プロダクト: cli」「プロダクト: lp」、上のメニューと wikilink が projects.specdojo.org）。
- 判断（個票の対応結果にも記載）: 製品のリポジトリの宣言は docs-site の環境変数 `SPECDOJO_DOCS_PRODUCT_REPOS` にした。cli の設定に project が無く、`repos` は project の下にしか書けず、新しいトップレベルの項目を足すと CLI の設定の型・検査に影響するため。`source_url` は変えず、docs-site で `SPECDOJO_DOCS_PROJECT_SITE_URL` によって読み替える。CLI 内で `source_url` を読むのは設定の検査だけだが、サイトのページの URL の形が「リポジトリ相対のパスを足す」の契約に合わず、サイトに載らない実行記録・trash・YAML の中の id は GitHub へ向け続ける必要があるため。
- stable の組み立ては、リリースのタグの docs-site がこれらの変数を持つまで無視して従来どおりになる（タグを切った後に stable にも lp の区画と projects.specdojo.org への向き先が出る）。
- executor の sandbox で `tests/packages/docs-site` 全体を流したところ、cwd 依存の 4 件（`d2`・`layout-top-height`・`sidebar-kata`）が project リポジトリの cwd で失敗した。今回の変更とは無関係で、親の `test:unit`（cli）の結果を正とする。
- 適用外の検証: `npm run validate:history-links`（The project repository package.json has no validate:history-links script (npm reported a missing script)）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-2TQS` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-2TQS` | `cli`      | `feature/docs-site-products-only` | `exec/prj-0001-PJR-2TQS` | merged    | not applicable | `d987b48ace454e4831d7ebe886558e7913208fc7` | 2026-12-11T12:16:17.707Z |
| `prj-0001:PJR-2TQS` | `vscode`   | `develop`                         | `exec/prj-0001-PJR-2TQS` | unchanged | not applicable | not applicable (no changes)                | 2026-12-11T12:16:17.707Z |

<!-- markdownlint-enable MD013 -->
