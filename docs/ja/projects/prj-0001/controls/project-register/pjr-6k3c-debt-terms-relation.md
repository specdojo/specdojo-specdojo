---
specdojo:
  id: prj-0001:pjr-6k3c-debt-terms-relation
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-24T10:16:10Z"
---

# PJR-6K3C 理解の負債と cognitive debt・intent debt の関係を philosophy に書く

## 1. 概要

英語圏の読者が近い言葉との違いを読み取れるように、specdojo-philosophy に cognitive debt と intent debt との関係を足す。0.20.0 の公開の後に行う

## 2. 入力

- 用語は comprehension debt のままとする（indie、2026-12-24）
- 0.20.0 の公開の後に着手する
- 出典の候補: <https://addyosmani.com/blog/comprehension-debt/>、<https://arxiv.org/abs/2603.22106>。検索結果の要約で確かめただけで、原文は未読

## 3. 完了条件

- `cli:docs/ja/specdojo/philosophy/specdojo-philosophy.md` の近い概念との関係を説明する箇所に、次の 2 点がある。
  - `cognitive debt`（認知の負債）は、ほぼ同じ問題を指す近い言葉である。
  - SpecDojo の理解の負債（comprehension debt）は、決めた理由や意図を記録しないこと、つまり `intent debt`（意図の負債）にあたる部分も含む。
- 言葉の説明は、Addy Osmani の記事と Storey の論文（arXiv 2603.22106）の原文を読んで確かめ、出典の URL を書く。原文で確かめられないことは書かない。
- 理解の負債の定義の文と、`comprehension debt` の訳語は変えない。README も変えない。
- 英語版（`cli:docs/en/`）を合わせ、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。
- 整形・lint が通る。全件のテストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 出典の原文を読み、言葉の違いを確かめる | DEV  | open | -    |
| 2   | 日本語版に追記する                     | DEV  | open | -    |
| 3   | 英語版を合わせる                       | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
