---
specdojo:
  id: prj-0003:pjr-78t7-psc-template
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0003:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-29T15:39:51Z"
  block_reason: "parent validation failed: lint-fm-changed"
  depends_on:
    - PJR-EEZ2
  approach: template-authoring
  targets:
    - biz:psc-template
---

# PJR-78T7 シナリオの template を作る

## 1. 概要

`biz:psc-rulebook` に沿って書き始められる、シナリオの雛形 `biz:psc-template` を作る。

## 2. 入力

- `biz` の authority を設け、プレゼンテーションのシナリオを Markdown で作る型を先に整え、それをもとに Slidev の資料を作れるようにする（indie、2026-12-30）。
- 型の名前は、シナリオを `psc`、スライドを `psd-slidev` とする。スライドは、整形の設定の glob に合わせて `-slidev-` を入れる。
- 手本の考え方は、公開の coderdojo-lessons-specdojo にある指導案とスライドの型（`edu-scratch:lpl-*`、`edu-scratch:lsd-slidev-*`）から取る。別のリポジトリのため、executor はこのリポジトリから読めない。要点は下の入力に写した。

## 3. 完了条件

- `biz:psc-template` が、`biz:psc-rulebook` の必須の章と項目をすべて同じ順で持ち、任意の項目には任意と分かる印がある。
- 写した後に残す Frontmatter と、置き換える値が区別でき、型自身の ID や `type: template` がシナリオに残らない書き方になっている。
- 記入欄と書く人への案内の書き方が、本家の template の執筆標準に合っている。
- 場面を増やす・減らすときに、どこを写し、どこを消すかが分かる。
- `biz:psc-rulebook` の Frontmatter の `template` に、この型の ID を書いてある。それ以外の rulebook の本文は変えていない。
- 特定の製品や話の例を書き込んでいない。
- `status` は `draft` のままにし、`ready` に上げない。
- 自分で変えたファイルに markdownlint と Prettier の検査を流して通す。全体の検査は親の検証で確かめる。
- 判断に迷って決めたことは、理由とともに個票の対応結果に書く。pipeline では報告の `handoff` にも書く。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ |
| --- | -------------------- | ---- | ---- | ---- |
| 1   | 完了条件に沿って作る | DEV  | open | -    |
| 2   | 実物を読んで確かめる | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
