---
specdojo:
  id: prj-0001:pjr-n351-docs-site-kata-status
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T01:14:51Z"
  due_on: "2026-12-24"
  block_reason: executor rate limit reached
  derived_from:
    - PJR-MDBW
---

# PJR-N351 文書サイトの型のページに status（ready・draft・deprecated）と意味を出す

## 1. 概要

文書サイトは型の status を表示しておらず、利用者は draft の型か ready の型かを見分けられない。型のページに status を出し、ready・draft・deprecated の意味（どこまで使ってよいか）を 1 か所で説明して、そこへ辿れるようにする。

## 2. 入力

- 入力元: indie が ChatGPT に文書サイト（<https://docs.specdojo.org/ja/specdojo>）を見せて得たレビュー（specdojo-kata-review-2026-12-20.md、cli develop 1b8c55b 時点）。オーケストレーターが実物と照らして対応要否を決めた（2026-12-20）。
- 今の文書サイト（packages/docs-site）のテーマに status の表示は無い（2026-12-20 に確かめた）。

## 3. 完了条件

- specdojo-cli の文書サイト（`packages/docs-site`）で、型のページ（rulebook・recipe・sample・template）と標準・ガイドのページに、frontmatter の `specdojo.status`（ready・draft・deprecated）を、本文の冒頭の近くに表示する。
- ready・draft・deprecated の意味（どこまで頼ってよいか）を 1 か所の文書に短く書き、表示からそこへ辿れるようにする。意味の文は既存の文書（ドキュメントメタ情報標準など）の定義に合わせ、新しい定義を作らない。どこに書いたかを対応結果に書く。
- status の無いページでは何も表示しない。
- 検査: cli で `npm run typecheck`、`npm run lint:ts` を通し、`npm run docs:build` は親の検証とオーケストレーターの確かめで通す。表示を確かめるテストが足せるなら足す。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
