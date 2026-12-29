---
specdojo:
  id: prj-0003:pjr-5j9k-psd-slidev-sample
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
  registered_at: "2026-12-29T15:41:55Z"
  block_reason: "executor reported incomplete: 完成例 `biz:psd-slidev-sample`（11 ページ）と付属の CSS を作り、rulebook の `sample` に ID を書いた。Slidev の組み立て、Prettier、markdownlint は通った。組み立てで `docs/ja/specdojo/samples/biz/node_modules/` に…"
  depends_on:
    - PJR-264A
    - PJR-88Z5
  approach: sample-authoring
  targets:
    - biz:psd-slidev-sample
---

# PJR-5J9K スライドの sample を作る

## 1. 概要

最初の資料で分かったことを型に反映し、完成例 `biz:psd-slidev-sample` を作る。

## 2. 入力

- `biz` の authority を設け、プレゼンテーションのシナリオを Markdown で作る型を先に整え、それをもとに Slidev の資料を作れるようにする（indie、2026-12-30）。
- 型の名前は、シナリオを `psc`、スライドを `psd-slidev` とする。スライドは、整形の設定の glob に合わせて `-slidev-` を入れる。
- スライドの型から取る知見: `slides.md` の最初の Frontmatter は 1 つにし、`specdojo:` と Slidev の設定を同じ階層に並べる。ページの区切りの直後に空行を置くと、ページの設定が本文として扱われる。全ページに効かせる見た目は、隣の `style.css` に置く（ページ内の `style` はそのページだけに効く）。描いて、下切れと重なりを確かめる。1 ページには 1 つのことだけを置く。

## 3. 完了条件

- `biz:psd-slidev-sample` が、`biz:psc-sample` のシナリオをもとにした完成例で、場面とページの対応を追える。
- Slidev で組み立てられ、描いたページに下切れと重なりが無い。確かめた方法を対応結果に書いてある。
- 最初の資料で見つかった型への指摘のうち、完成例で答えられるものを反映してある。
- `biz:psd-slidev-rulebook` の Frontmatter の `sample` に、この型の ID を書いてある。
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
