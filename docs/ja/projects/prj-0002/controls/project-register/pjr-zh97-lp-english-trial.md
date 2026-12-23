---
specdojo:
  id: prj-0002:pjr-zh97-lp-english-trial
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: opus-executor
  registered_at: "2026-12-23T12:55:07Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-Z6NM
---

# PJR-ZH97 LP の英語版の土台を作り、Hero と Problems を試しに訳す

## 1. 概要

LP の英語版の土台として、文言を日本語と英語の辞書に分け、部品が言語を受け取って描く仕組みと、英語のページ（`/en/`）・言語の切り替えを作る。その上で Hero と Problems の 2 節を試しに英訳し、利用者に見てもらう。残りの節の訳とレビューは、利用者の確認の後に別の項目で行う（親は [[prj-0002:pjr-z6nm-lp-english-version]]）。

## 2. 入力

- 2026-12-23 に collab-a が、英語版の組み立て方を「文言を言語ごとの辞書に分け、部品は言語を受け取って描く。日本語は /、英語は /en/」（案 A）に決めた。英語の部品を複製する案は、レイアウトの直しが 2 か所になり両言語がずれやすいため見送った
- 訳語は PJR-Z6NM の対応結果の訳語の一覧に従う。売り文句 12 文の訳は collab-a が確かめ済み。用語集と翻訳標準の正本は specdojo-cli の feature/v0.20.0-i18n（afe34db）にあり、この項目の executor からは見えないため、必要な訳語は一覧に書き写してある
- PJR-BQAT の決定: 英語版から文書へのリンクは当面、日本語の文書へ向けて (Japanese) と添える。LP の英語版の公開は英語の文書の公開（0.20.0 の見込み）まで待つ
- 翻訳標準の要点: 原文に足さない・削らない・要約しない。規則や約束の強さを変えない。アメリカ英語。コマンド・オプション・種類名・状態名・製品名は訳さない。売り文句は約束の中身を変えない範囲で自然な英語にしてよい

## 3. 完了条件

- 変えるのは specdojo-lp の次のファイルに限る: `src/pages/index.astro`、新しく作る `src/pages/en/index.astro`、`src/layouts/BaseLayout.astro`、`src/components/SiteHeader.astro`、`src/components/SiteFooter.astro`、`src/components/sections/Hero.astro`、`src/components/sections/Problems.astro`、新しく作る言語の辞書のファイル（`src/i18n/` の下。分け方は executor が決める）、言語の設定が要る場合の `astro.config.mjs`。`package.json`・`CHANGELOG.md`・`src/lib/links.ts` のリンク先と、ほかの節の部品は変えない。
- 辞書: Hero と Problems の文言、ページの title と description、ヘッダーとフッターの文言、画像の代替テキストを、日本語と英語の辞書に分ける。英語の辞書が日本語の辞書と同じキーをすべて持つことを型で保証し、キーが欠けると typecheck が落ちる。日本語の文言は一字も変えずに辞書へ移す。
- 部品は表示する言語を受け取り、その言語の辞書の文言を描く。`BaseLayout` は言語を受け取り、`html` の `lang` をその値にする。
- 英語のページ（`/en/`）は、`lang` が `en` で、英語の title と description を持ち、ヘッダー・Hero・Problems・フッターを英語で表示する。まだ訳していない節（RegisterTypes 以降）は英語のページに置かない。
- 言語の切り替え: ヘッダーに、日本語のページでは英語のページへ、英語のページでは日本語のページへのリンクを置く。両方のページの head に、互いを指す `hreflang` の alternate のリンクを置く。
- 英語のページから文書へのリンク（ヘッダーとフッター）は、日本語の文書へ向けたまま「(Japanese)」と添える（PJR-BQAT の決定）。
- 訳語は、親の個票の対応結果にある訳語の一覧に従う。一覧に無い語は executor が決め、原文と訳を個票の対応結果に書く。
- 訳は原文に足さない・削らない・要約しない。約束の強さ・条件・数値を変えない。Hero の「人類最大の借金」が比喩であるという注記を、同じ強さで残す。売り文句は一覧の訳を使う。アメリカ英語で書く。
- マスコットの画像は変えない。画像の中に日本語の文字があるかを確かめ、結果を個票の対応結果に書く。
- 訳した文を、原文と訳を並べた表で個票の対応結果に書く。次のレビューの項目で原文と 1 文ずつ照合するのに使う。
- `CHANGELOG.md` は変えない。追加する行の区分と文案を個票の対応結果に書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が、親の検証として通る。executor には流させない。
- 日本語のページの表示が変わらないことは、統合の後に orchestrator が確かめる。統合の前後で build した日本語のページの HTML を比べ、差分が言語の切り替えと alternate のリンクだけであることを確かめる。

## 4. 作業内容

| No  | 作業                                                                   | 担当                  | 状態 | メモ                         |
| --- | ---------------------------------------------------------------------- | --------------------- | ---- | ---------------------------- |
| 1   | 文言の辞書と、部品・BaseLayout が言語を受け取る仕組みを作る            | opus-executor         | open | -                            |
| 2   | Hero と Problems、ヘッダーとフッター、title と description を英訳する  | opus-executor         | open | -                            |
| 3   | 英語のページと言語の切り替え、alternate のリンクを作る                 | opus-executor         | open | -                            |
| 4   | 統合の後に、日本語のページの差分と英語のページの日本語の残りを確かめる | specdojo-orchestrator | open | -                            |
| 5   | 試訳を利用者に見てもらう                                               | BA                    | open | 直す点は次の項目の入力にする |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
