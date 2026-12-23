---
specdojo:
  id: prj-0002:xer-pjr-zh97-20261223t125654z-59cbc645
  type: exec-result
  task_id: PJR-ZH97
  mode: edit
  status: complete
  project_id: prj-0002
  origin: register
  plan_ref: runs/register/PJR-ZH97/20261223T125654Z-59cbc645/plan.md
  started_at: "2026-12-23T12:57:03.966Z"
  completed_at: "2026-12-23T13:02:15.946Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- LP の文言を日本語と英語の辞書に分け、部品と BaseLayout が言語を受け取る仕組み、英語のページ（/en/）、言語の切り替え、hreflang の alternate を作り、Hero・Problems・ヘッダー・フッター・title と description を英訳した。原文と訳の対照表と判断の記録は個票の対応結果に書いた。

## 2. 変更ファイル

- `specdojo-lp:astro.config.mjs`: 変更
- `specdojo-lp:src/components/SiteFooter.astro`: 変更
- `specdojo-lp:src/components/SiteHeader.astro`: 変更
- `specdojo-lp:src/components/sections/Hero.astro`: 変更
- `specdojo-lp:src/components/sections/Problems.astro`: 変更
- `specdojo-lp:src/layouts/BaseLayout.astro`: 変更
- `specdojo-lp:src/pages/index.astro`: 変更
- `specdojo-lp:src/i18n/en.ts`: 追加
- `specdojo-lp:src/i18n/index.ts`: 追加
- `specdojo-lp:src/i18n/ja.ts`: 追加
- `specdojo-lp:src/pages/en/index.astro`: 追加

## 3. 申し送り

- 公開の注意: develop を main へ取り込むと、英語のページとヘッダーの「English」のリンクも本番に出る。英語版の公開を待つ間（PJR-BQAT の決定）に LP をリリースする場合は、先にこの変更の扱いを決める。
- 日本語の文言は元のソースとの目視の見比べだけで、機械的な照合はコマンドの実行が許可されず行えなかった。統合の前後の日本語のページの HTML の比較で必ず確かめる。差分は、言語の切り替え（ヘッダーの 2 つのリンクを囲む div を含む）と alternate のリンクだけになる見込みである。
- 判断: 英語のページの言語の切り替えは「Japanese」と表示した。「日本語」のほうが見つけやすいが、親の個票の「英語版に日本語の文字が残っていない」という条件を優先した。変えるときは `header.switchLanguage` の 1 語を直す。
- 判断: 英語のページの「Start in 5 steps」と「Run the cycle in 4 steps」は、指す先の始め方の節が未訳で無いため、今は押しても移動しない。残りの節を訳すと動くため、日本語のページと同じリンクのままにした。
- 判断: Hero の Quick Start のリンクも日本語の文書を指すため「(Japanese)」と添えた。
- レビューで確かめる点: 「判断の経緯と成果物のつながりが失われる」は、経緯と成果物の間のつながりと読んで訳した。
- 一覧に無い語の訳を決めた: 要求／要件は needs / requirements、気づきは insight、愛称は nickname、引き継ぎは handover、回すは run the cycle、道着は dojo uniform。理由は個票の対応結果にある。
- `astro.config.mjs` に `site` として <https://specdojo.org> を設定した。hreflang を絶対 URL で書くためである。
- マスコットの画像の中の文字は英字の「SPEC」だけで、日本語の文字は無い。
- CHANGELOG の文案（区分は「追加」）: 英語のページ（`/en/`）の土台を加えました。ヘッダーから日本語と英語のページを行き来できます。英語のページには、まずヒーローと「理解の負債とは」から「SpecDojo の答え」までの節を載せ、文書へのリンクには日本語の文書であることを「(Japanese)」と添えました。
- 次の作業: specdojo-lp の README.md の「構成」の表に `src/i18n/` と `src/pages/en/index.astro` の行を足す。この項目では変えられないため、残りの節を訳す項目に含める。
- 表示の確認: 320px ほどの狭い幅では、ヘッダーの 2 つのリンクが 2 段に折り返す見込みである。
- 作業用の `tmp/zh97/check.mjs` と `tmp/zh97/types.ts` は、削除のコマンドが許可されず project の worktree に残っている。`tmp/` は commit の対象外である。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links の script が無い）
- 適用外の検証: `specdojo catalog validate`（prj-0002 の設定に `catalog_path` が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0002:PJR-ZH97` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository        | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ----------------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0002:PJR-ZH97` | `specdojo-lp`     | `develop`          | `exec/prj-0002-PJR-ZH97` | merged    | not applicable | `fe404a49f8a1f3368738e6ef210b86f001de2f7f` | 2026-12-23T13:03:41.316Z |
| `prj-0002:PJR-ZH97` | `specdojo-assets` | `develop`          | `exec/prj-0002-PJR-ZH97` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T13:03:41.316Z |

<!-- markdownlint-enable MD013 -->
