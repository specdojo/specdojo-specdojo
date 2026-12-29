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

- もとにするシナリオは `specdojo-presentations` の `presentations/specdojo-intro/scenario.md`。同じフォルダに `slides.md` を作る。文書の ID は `psd-specdojo-intro` とする。シナリオは indie の確認待ちの下書きである（indie が夜の作業を任せた、2026-12-30）。シナリオの筋と主張は変えない。
- 決まりは `biz:psd-slidev-rulebook`、雛形は `biz:psd-slidev-template` に従う。ページの `layout` などの設定は使ってよい。`specdojo-presentations` には Slidev 用の整形の設定がある。
- 見た目は `style.css` を同じフォルダに置いて整える。落ち着いた配色で、文字は大きく、余白を取る。見出しだけを読んで筋が追えるようにする。流れや対比は、箇条書きに頼らず図や対比の形で見せる。図は `images/` の SVG か、HTML と CSS で作る。外部の画像と通信が要る文字の種類は使わない。
- S-04 で見せる判断の記録と S-03 の記録の抜粋は、実物か Quick Start ガイドにある内容だけを短く抜き出す。Quick Start の例は説明用と分かるようにする。
- `package.json` などの設定は保護されているため変えない。最上位の仮の `slides.md` は、組み立ての対象になっているため今回は残す。置き換えと script の変更の案を、対応結果と `handoff` に書く。
- executor はブラウザを起動できない。`npx slidev build presentations/specdojo-intro/slides.md --out` で一時の置き場へ組み立てて通ることを確かめ、描いたページの確かめは試していないと書く。描いて確かめ、直しを伝えるのはオーケストレーターが行う。
- 型を使って作りにくかった点を、PJR-5J9K（完成例）と型の手直しに使えるように書く。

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
