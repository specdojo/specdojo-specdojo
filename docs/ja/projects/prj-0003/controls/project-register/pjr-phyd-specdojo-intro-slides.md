---
specdojo:
  id: prj-0003:pjr-phyd-specdojo-intro-slides
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0003:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-29T15:41:30Z"
  depends_on:
    - PJR-X4XJ
---

# PJR-PHYD SpecDojo を紹介する資料を Slidev で作る

## 1. 概要

最初のシナリオをもとに、`biz:psd-slidev` の型を使って、公開する資料を仕上げる。

## 2. 入力

- `biz` の authority を設け、プレゼンテーションのシナリオを Markdown で作る型を先に整え、それをもとに Slidev の資料を作れるようにする（indie、2026-12-30）。
- 型の名前は、シナリオを `psc`、スライドを `psd-slidev` とする。スライドは、整形の設定の glob に合わせて `-slidev-` を入れる。

## 3. 完了条件

- 最初のシナリオの場面がすべて `slides.md` にあり、話す内容が発表者ノートに入っている。
- `specdojo-presentations` の整形の検査と組み立てが通り、全ページを描いて、下切れと重なりが無いことを確かめてある。
- 動作を確かめるための仮の資料を、置き換えるか消してある。
- 型を使って作りにくかった点を、個票の対応結果に挙げてある。
- indie が画面で見て、直すところを伝えてある。
- `status` は `draft` のままにし、`ready` に上げない。
- 自分で変えたファイルに markdownlint と Prettier の検査を流して通す。全体の検査は親の検証で確かめる。
- 判断に迷って決めたことは、理由とともに個票の対応結果に書く。pipeline では報告の `handoff` にも書く。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ |
| --- | -------------------- | ---- | ---- | ---- |
| 1   | 資料を作る           | DEV  | open | -    |
| 2   | 画面で見て決める     | PO   | open | -    |
| 3   | 型への指摘をまとめる | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
