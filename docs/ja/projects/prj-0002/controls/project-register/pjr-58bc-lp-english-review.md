---
specdojo:
  id: prj-0002:pjr-58bc-lp-english-review
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: fable-executor
  registered_at: "2026-12-24T13:47:49Z"
  due_on: "2026-12-31"
  block_reason: executor rate limit reached
  derived_from:
    - PJR-Z6NM
  depends_on:
    - PJR-ZJKM
---

# PJR-58BC LP の英語のページをレビューし、文字の大きさと init の言語の指定を直す

## 1. 概要

LP の英語のページを公開できる状態にする。訳した agent とは別の agent が、原文と 1 文ずつ照合して訳を直す。あわせて、英語のページの本文の文字を一段大きくし、始め方のコマンドに言語の指定を足す（親は [[prj-0002:pjr-z6nm-lp-english-version]]、訳は [[prj-0002:pjr-zh97-lp-english-trial]] と [[prj-0002:pjr-zjkm-lp-english-rest]]）。

## 2. 入力

- 2026-12-24 に利用者が、英語のページの文字が小さいと指摘し、英語のページだけ本文を一段大きくする案を承認した。日本語のページは、英語版の結果を見てから別に決める
- 0.20.0 の init --yes は、英語の端末でも画面と型が日本語になる。--kata-locale en を付けると、画面（`output_locale`）も型も英語になることを orchestrator が試して確かめた

## 3. 完了条件

- 変えるのは specdojo-lp の `src/i18n/en.ts`、`src/styles/global.css`、`src/components/sections/GetStarted.astro` に限る。コマンドを言語で分けるために要る場合だけ、`src/i18n/ja.ts` にキーを足してよい。日本語の文言・`package.json`・`CHANGELOG.md` は変えない。
- 照合: 英語の辞書のすべての文を、日本語の辞書の同じキーの文と 1 文ずつ照合する。見る観点は、主体・動作・強さ・条件・例外・数値・範囲・抜け・足しすぎである。その後、英語だけを通して読み、不自然な文と訳語のばらつきを直す。最後に、直した文を原文ともう一度照合する。
- 訳語は、親の個票の対応結果にある訳語の一覧に従い、一覧と 5.5 の節が違う場合は 5.5 に従う。利用者が確かめた売り文句（一覧の C1〜C12）は変えない。変えたほうがよいものは、変えずに案と理由を個票の対応結果に書く。
- 訳した agent が迷ったと書いた点（「判断の経緯と成果物のつながり」「空の projects」「規模と依存関係の管理」）について、原文の読みを確かめ、結論を書く。原文だけでは決まらない場合は、そのように書く。
- 記録: 意味の誤りは「原文・直す前・直した訳・理由」の表に、言い回しだけの直しは別の表に、節ごとに個票の対応結果に書く。照合した文の数も節ごとに書く。
- 言語の指定: 英語のページの「Start with commands」の `npx specdojo init --yes` の例に `--kata-locale en` を足し、日本語のページの例は変えない。説明の文に、画面と型を英語にするための指定だと分かる短い 1 文を足す。日本語の原文に無い文を足すのは、この 1 文だけとする。
- 文字の大きさ: 英語のページだけ、次のとおりにする（`html` の `lang` で分ける）。body-large は 1.125rem（行の高さ 1.75rem）、body-medium は 1rem（1.5rem）、body-small は 0.875rem（1.25rem）、label-medium は 0.875rem（1.25rem）。見出し・ボタンなど、ほかの大きさは変えない。日本語のページの大きさは変えない。
- `CHANGELOG.md` に足す行の区分と文案を、個票の対応結果に書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が、親の検証として通る。executor には流させない。
- 統合の後に orchestrator が次を確かめる。日本語のページの HTML と表示が変わらないこと、両方のページの節・手順・発言・表の行の数が一致すること、英語のページに日本語の文字が残っていないこと、幅 1280px・390px・320px の全体（コマンドのタブを含む）で崩れがないこと、英語のページの始め方のコマンドが 0.20.0 で英語の画面で動くこと。

## 4. 作業内容

| No  | 作業                                                 | 担当                  | 状態 | メモ |
| --- | ---------------------------------------------------- | --------------------- | ---- | ---- |
| 1   | 原文と 1 文ずつ照合し、訳を直して記録する            | fable-executor        | open | -    |
| 2   | 始め方のコマンドに言語の指定を足す                   | fable-executor        | open | -    |
| 3   | 英語のページの本文の文字を大きくする                 | fable-executor        | open | -    |
| 4   | 統合の後に、表示・日本語のページ・コマンドを確かめる | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
