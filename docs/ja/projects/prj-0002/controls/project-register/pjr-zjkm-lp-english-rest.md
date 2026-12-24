---
specdojo:
  id: prj-0002:pjr-zjkm-lp-english-rest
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
  registered_at: "2026-12-24T13:21:14Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-Z6NM
  depends_on:
    - PJR-ZH97
---

# PJR-ZJKM LP の残りの節を英訳し、英語のページを日本語のページと同じ構成にする

## 1. 概要

LP の英語のページに残りの節を加え、日本語のページと同じ構成にする。対象は RegisterTypes・Faq・Collaboration・GetStarted・NextSteps・Roadmap・Closing・Supplement（ToolFit を含む）と、GetStarted が使う Tabs である。仕組みと訳し方は、試訳の [[prj-0002:pjr-zh97-lp-english-trial]] に合わせる。原文との照合のレビューは別の項目で行う（親は [[prj-0002:pjr-z6nm-lp-english-version]]）。

## 2. 入力

- 2026-12-24 に利用者が試訳（PJR-ZH97）をこのままでよいと確かめ、英語版が日本語版より短い点を挙げた。残りの節を訳して同じ構成にする
- 公開された英語の文書（0.20.0）の題: Quick Start Guide、Register Operation Guide、CLI Command Reference、Overview Guide、Directory Layout Reference、Orchestrator Operation Guide、Documentation Editing Guide
- 公開された英語の Quick Start の対話式 init の説明: The interactive init asks only three questions: language, provider, and nickname. 承認の聞き方の言い方の例: May I apply this change? / Yes, please.
- 始め方の日本語の原文は PJR-HSWN で 3 問に直す。この項目は、その直しを specdojo-lp の develop に取り込んでから流す

## 3. 完了条件

- 変えるのは specdojo-lp の次のファイルに限る: `src/components/sections/` の `RegisterTypes.astro`・`Faq.astro`・`Collaboration.astro`・`GetStarted.astro`・`NextSteps.astro`・`Roadmap.astro`・`Closing.astro`・`Supplement.astro`・`ToolFit.astro`、`src/components/Tabs.astro`、`src/i18n/` の下、`src/lib/links.ts`、`src/pages/index.astro`、`src/pages/en/index.astro`、`README.md`。`package.json` と `CHANGELOG.md` は変えない。
- 英語のページが、日本語のページと同じ節を同じ順に持つ。節の中の見出し・段落・カード・表の行・手順・会話の発言・質問の数も同じで、省略や要約がない。
- 文言は試訳と同じく日本語と英語の辞書に分け、部品は言語を受け取って描く。画面に出ない文言（`aria-label` など）も含める。英語の辞書のキーが欠けると typecheck が落ちる。日本語の文言は一字も変えずに移す。レイアウトと見た目は変えない。
- 英語のページから文書へのリンクは、すべて `https://docs.specdojo.org/en/` の下の同じ文書へ向ける。日本語のページのリンク先は変えない。Hero のボタンの `#start` と `#run` が、英語のページでも該当の節へ移動する。
- 訳語は、親の個票の対応結果にある訳語の一覧に従い、一覧と 5.5 の節が違う場合は 5.5 に従う。Hero・Problems で使った訳と同じ日本語は同じ訳にする。一覧に無い語は executor が決め、原文・訳・理由を個票の対応結果に書く。
- 訳は原文に足さない・削らない・要約しない。約束の強さ・条件・数値・「できる」「しない」の範囲を変えない。直訳で不自然になる文は、意味を変えない範囲で自然なアメリカ英語にする。
- 始め方の例のうち、利用者が決める文（プロジェクト名、起票のタイトル、結論、commit メッセージ、コードの中のコメント）と会話は英語にする。プロジェクト名は公開された英語の Quick Start と同じ「Landing page improvements」とし、同じ題や結論は、会話とコマンドの両方の手順で同じ英語にする。コマンド名・オプション・ID・パス・topic は変えない。話者名は「You」と「Orchestrator」とする。
- 対話式の init の説明は、言語・provider・ニックネームの 3 問であることが日本語のページと英語のページで一致している。
- `README.md` の「構成」の表に、`src/i18n/` と `src/pages/en/index.astro` の行を足す。
- 訳した文を、原文と訳を並べた表で、節ごとに個票の対応結果に書く。次のレビューの項目で 1 文ずつ照合するのに使う。`CHANGELOG.md` に足す行の区分と文案も対応結果に書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が、親の検証として通る。executor には流させない。
- 統合の後に orchestrator が次を確かめる。日本語のページの HTML が統合の前と同じこと、英語のページに日本語の文字が残っていないこと、節・手順・発言・表の行の数が日本語のページと同じこと、リンク切れがないこと、PC とスマートフォンの幅で崩れがないこと。

## 4. 作業内容

| No  | 作業                                                         | 担当                  | 状態 | メモ |
| --- | ------------------------------------------------------------ | --------------------- | ---- | ---- |
| 1   | 残りの節の文言を辞書に移し、部品が言語を受け取るようにする   | opus-executor         | open | -    |
| 2   | 残りの節を英訳し、英語のページに日本語のページと同じ順で置く | opus-executor         | open | -    |
| 3   | 文書へのリンクと README を直す                               | opus-executor         | open | -    |
| 4   | 統合の後に、両方のページを比べて確かめる                     | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
