---
specdojo:
  id: prj-0003:pjr-x4xj-psd-slidev-template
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
  registered_at: "2026-12-29T15:41:19Z"
  completed_at: "2026-12-29T16:36:55Z"
  conclusion: スライドの型の template を作った。表紙・場面・区切り・最後の場面・補足の 5 ページと、ノートの置き場を持つ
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
| 1   | 完了条件に沿って作る | DEV  | done | -    |
| 2   | 実物を読んで確かめる | PM   | done | -    |

## 5. 対応結果

スライドの雛形 `biz:psd-slidev-template`（`docs/ja/specdojo/templates/biz/psd-slidev-template.md`）を `draft` で新しく作り、`biz:psd-slidev-rulebook` の Frontmatter の `template` に ID を書いた。

確かめたこと:

- Frontmatter を `frontmatter_template` の中身に置き換えた写しを、`specdojo-presentations` の Slidev 54 で組み立てた。終了コードは 0 で、表紙・場面・区切り・最後の場面・補足の 5 ページが出た。書く人への案内と、型自身の ID・`type: template` は、組み立てた結果に無い。
- 今の設定の Prettier と markdownlint、`prettier-plugin-slidev` を使う Prettier のどれでも、変更も指摘も無い。

試していないこと:

- 描いたページの下切れと重なりは、見ていない。executor はブラウザを起動できないためである。全 5 ページをオーケストレーターが描いて確かめる。

判断して決めたことと理由:

- ページごとの設定（`layout` など）は使わず、付け方を案内に書いた。今の markdownlint は、区切りの直後の設定を見出しと読み、`MD003` と `MD022` で止めるためである。
- 各ページの `#` が `MD025` で止まるため、先頭に `markdownlint-disable MD025` のコメントを置いた。写した後に消すよう案内した。
- `theme` は `default` を入れた。必須の項目で、空では組み立てられないためである。依存に合わせて替えるよう案内した。
- 任意の区切りと補足もページとして置き、消す条件を案内した。コメントに隠すと、中に発表者ノートのコメントを入れられないためである。
- `style.css` と画像は付けなかった。資料ごとに要否が違い、無いファイルを参照すると組み立てが止まるためである。

要る設定の案（保護されているため、変えていない）:

- ページごとの設定を使う型を置くときは、`docs/ja/specdojo/{samples,templates}/**/*-slidev-*.md` を対象に、Prettier へ `parser: slidev` と `prettier-plugin-slidev` を足す。markdownlint では `MD003`・`MD022`・`MD025` を外すか、`.markdownlintignore` で対象から外す。手順は [[specdojo:kata-guide|型の活用ガイド]] の「Slidev を自分で入れる」にある。ただし、そこで外す規則に `MD003` は無い。

## 6. 関連ドキュメント

- [[biz:psd-slidev-rulebook|プレゼンテーションのスライド（Slidev） 作成ルール]]
- [[biz:psd-slidev-template]]
- [[specdojo:template-authoring-standard|Template 記述標準]]
- [[prj-0003:pjr-phyd-specdojo-intro-slides|PJR-PHYD SpecDojo を紹介する資料を Slidev で作る]]
