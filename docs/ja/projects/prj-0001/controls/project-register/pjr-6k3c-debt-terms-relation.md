---
specdojo:
  id: prj-0001:pjr-6k3c-debt-terms-relation
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-24T10:16:10Z"
  completed_at: "2026-12-24T11:55:27Z"
  conclusion: 理解の負債の章に、cognitive debt は近い言葉、intent debt は理解の負債に含まれる部分と書き、英語版も合わせた。用語と定義は変えていない
---

# PJR-6K3C 理解の負債と cognitive debt・intent debt の関係を philosophy に書く

## 1. 概要

英語圏の読者が近い言葉との違いを読み取れるように、specdojo-philosophy に cognitive debt と intent debt との関係を足す。0.20.0 の公開の後に行う

## 2. 入力

- 用語は comprehension debt のままとする（indie、2026-12-24）
- 0.20.0 は 2026-12-24 に公開したので、着手してよい（indie、2026-12-24）
- オーケストレーターが原文のページを取得して確かめた引用を使う。executor は web を読まなくてよい
- Addy Osmani「Comprehension Debt - the hidden cost of AI generated code」（2026-03-14、<https://addyosmani.com/blog/comprehension-debt/>）: "It's called comprehension debt or cognitive debt."、"Comprehension debt is the growing gap between how much code exists in your system and how much of it any human being genuinely understands."
- Margaret-Anne Storey「From Technical Debt to Cognitive and Intent Debt: Rethinking Software Health in the Age of AI」（2026-03-23 投稿、<https://arxiv.org/abs/2603.22106>）の要旨: cognitive debt は "the erosion of shared understanding across a team"、intent debt は "the absence of externalized rationale that developers and AI agents need to work safely with code"。本文の PDF は読めていないので、要旨の範囲だけを書く

## 3. 完了条件

- `cli:docs/ja/specdojo/philosophy/specdojo-philosophy.md` の近い概念との関係を説明する箇所に、次の 2 点がある。
  - `cognitive debt`（認知の負債）は、ほぼ同じ問題を指す近い言葉である。
  - SpecDojo の理解の負債（comprehension debt）は、決めた理由や意図を記録しないこと、つまり `intent debt`（意図の負債）にあたる部分も含む。
- 言葉の説明は、Addy Osmani の記事と Storey の論文（arXiv 2603.22106）の原文を読んで確かめ、出典の URL を書く。原文で確かめられないことは書かない。
- 理解の負債の定義の文と、`comprehension debt` の訳語は変えない。README も変えない。
- 英語版（`cli:docs/en/`）を合わせ、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。
- 整形・lint が通る。全件のテストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                    |
| --- | -------------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------- |
| 1   | 出典の原文を読み、言葉の違いを確かめる | DEV  | done | 「入力」にある、オーケストレーターが原文から取得した引用で確かめた。Storey は要旨の範囲 |
| 2   | 日本語版に追記する                     | DEV  | done | `近い言葉との関係` の節を追加                                                           |
| 3   | 英語版を合わせる                       | DEV  | done | 同じ節を追加し、`translated_from` を更新                                                |

## 5. 対応結果

- `cli:docs/ja/specdojo/philosophy/specdojo-philosophy.md` の理解の負債の章に `近い言葉との関係` の節を足した。`cognitive debt` はほぼ同じ問題を指す近い言葉、`intent debt` は理解の負債に含まれる部分として書き、出典 2 件の URL を添えた。後ろの `典型的な誤り` は節番号だけを繰り下げた。
- 既存の `近い概念との関係` は CSpE と分野・手法を比べる節なので、負債の言葉は理解の負債の章に置いた。
- `cli:docs/en/specdojo/philosophy/specdojo-philosophy.md` に同じ節を足し、`translated_from` の `source_hash` を今の日本語版に合わせた。`date` は更新日と同じ 2026-12-24 のため値は変わらない。
- 理解の負債の定義の文、`comprehension debt` の訳語、README は変えていない。
- 出典の説明は「入力」の引用の範囲だけで書いた。executor は web の原文を読んでいない。Storey の説明が論文の要旨によることは、両言語版に明記した。
- 残課題: なし。

## 6. 関連ドキュメント

- [[specdojo:specdojo-philosophy|SpecDojo の考え方]]
- [[specdojo:translation-standard|翻訳標準]]
