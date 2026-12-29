---
specdojo:
  id: prj-0003:pjr-264a-psc-sample
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0003:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-29T15:40:20Z"
  depends_on:
    - PJR-78T7
  approach: sample-authoring
  targets:
    - biz:psc-sample
---

# PJR-264A シナリオの sample を作る

## 1. 概要

書いたシナリオで分かったことを型に反映し、完成例 `biz:psc-sample` を作る。

## 2. 入力

- `biz` の authority を設け、プレゼンテーションのシナリオを Markdown で作る型を先に整え、それをもとに Slidev の資料を作れるようにする（indie、2026-12-30）。
- 型の名前は、シナリオを `psc`、スライドを `psd-slidev` とする。スライドは、整形の設定の glob に合わせて `-slidev-` を入れる。
- 最初のシナリオ（PJR-EMTT）は下書きができて確認待ちである。indie が筋を読む前に型を先へ進めるため、待つ相手から PJR-EMTT を外した（indie が夜の作業を任せた、2026-12-30）。
- 最初のシナリオで見つかった型への指摘は、PJR-EMTT の対応結果の「型を使って分かったこと」にある。rulebook の本文は変えず、完成例で示せるものだけを反映する。
- HTML コメントの中に山括弧の目印を素のまま書くと検査で止まる。書くときは、コメントの外に出すか、山括弧を使わない。

## 3. 完了条件

- `biz:psc-sample` が、`biz:psc-rulebook` の必須の項目をすべて満たす完成例で、場面の時間の合計が持ち時間と合う。
- 題材は架空の製品か組織とし、SpecDojo を紹介するシナリオの写しにしない。実在の人や組織の名前、確かめられない数字を書かない。
- 最初のシナリオで見つかった型への指摘のうち、完成例で答えられるものを反映してある。
- `biz:psc-rulebook` の Frontmatter の `sample` に、この型の ID を書いてある。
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
