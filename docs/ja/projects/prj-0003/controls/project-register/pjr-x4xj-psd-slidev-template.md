---
specdojo:
  id: prj-0003:pjr-x4xj-psd-slidev-template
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
  registered_at: "2026-12-29T15:41:19Z"
  depends_on:
    - PJR-BQDW
  approach: template-authoring
  targets:
    - biz:psd-slidev-template
---

# PJR-X4XJ スライドの template を作る

## 1. 概要

`biz:psd-slidev-rulebook` に沿って書き始められる、`slides.md` の雛形 `biz:psd-slidev-template` を作る。

## 2. 入力

- `biz` の authority を設け、プレゼンテーションのシナリオを Markdown で作る型を先に整え、それをもとに Slidev の資料を作れるようにする（indie、2026-12-30）。
- 型の名前は `psd-slidev` とする。整形の設定の glob に合わせて `-slidev-` を入れる。決まりの正本は `biz:psd-slidev-rulebook` である。
- このリポジトリの Prettier と markdownlint には、まだ Slidev 用の設定が無い。設定は保護されているため変えない。今の設定のまま崩れない書き方（ページごとの設定を使わない、など）でできる範囲を作り、足りない所は、要る設定の案を対応結果と `handoff` に書く。
- executor はブラウザを起動できない。組み立てまでを確かめ、描いたページの確かめは「試していない」と書いて残す。描いて確かめるのはオーケストレーターが行う。
- HTML コメントの中にも、山括弧の目印を素のまま書かない。検査で止まる。

## 3. 完了条件

- `biz:psd-slidev-template` が、`biz:psd-slidev-rulebook` のページの役割と発表者ノートの置き場を持つ。
- `slides.md` に写して Slidev で組み立てられ、描いたページに下切れと重なりが無い。確かめた方法を対応結果に書いてある。
- 写した後に、型自身の ID や `type: template` が残らない書き方になっている。
- Prettier・markdownlint で、Slidev のページの設定が崩れない。設定の変更が要るときは、変えずに案を対応結果と `handoff` に書いてある。
- `biz:psd-slidev-rulebook` の Frontmatter の `template` に、この型の ID を書いてある。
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
