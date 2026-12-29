---
specdojo:
  id: prj-0003:pjr-78t7-psc-template
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0003:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-29T15:39:51Z"
  completed_at: "2026-12-29T15:58:27Z"
  conclusion: シナリオの型の template を作った。必須の 6 章と条件付きの 2 章を rulebook と同じ順で持ち、場面の増減と使う形による消し方を案内している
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
| 1   | 完了条件に沿って作る | DEV  | done | -    |
| 2   | 実物を読んで確かめる | PM   | done | -    |

## 5. 対応結果

シナリオの雛形 `biz:psc-template`（`docs/ja/specdojo/templates/biz/psc-template.md`）を作り、`biz:psc-rulebook` の Frontmatter の `template` に ID を書いた。残課題はない。

判断して決めたことと理由は次のとおり。

- 条件付きの章（削る順、未確認事項）はコメントに隠さず本文に置き、消す条件を案内した。必須の章の並びを写した時点で確かめられるようにするため。
- ID の記入欄は、`psc-<term>` 専用の記法を足さず、予約済みの `_LOCAL_ID_` にした。`deliverable scaffold` でそのまま置き換わるため。
- `based_on` は任意だが `_BASED_ON_` として雛形に含め、該当が無ければ行を消すと案内した。
- rulebook が形式を定めていない「話さないこと」「想定される質問と答え」「削る順」「未確認事項」は、項目の書き漏れが分かる表にした。

## 6. 関連ドキュメント

- [[biz:psc-rulebook|プレゼンテーションのシナリオ 作成ルール]]
- [[biz:psc-template]]
