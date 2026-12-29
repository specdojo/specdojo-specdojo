---
specdojo:
  id: prj-0003:pjr-phyd-specdojo-intro-slides
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0003:pjr-index
  item_type: todo
  item_status: review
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
- 最初の版（2026-12-30、`specdojo-presentations` の `ddf1f5a`）をオーケストレーターが 21 ページとも画像に描いて見た。筋・図・配色はよく、下切れと重なりは無い。次の見た目だけを直す。筋・見出し・ノートの中身は変えない。
- 直す 1: 中身がページの上に寄り、多くのページで下の 3〜4 割が空いている。本文と図の文字を今の 1.2〜1.3 倍に大きくし、図の枠の高さと間を広げ、それでも余るページは中身を上下の中央に置く。目標は、中身が見出しの下の範囲の 7 割以上を使うこと。文字を大きくして 1 行に収まらない所は、文を短くするか、意味の切れ目で折る。
- 直す 2: 不自然な改行を無くす。10 ページの「作業用フォル／ダで」、12 ページの「何を満た／すためだったのか」、5 ページの「記録する」「確定する」だけが次の行に落ちる所。`word-break: auto-phrase` や `text-wrap: balance`、語のまとまりの指定を使う。chromium で効くものを選ぶ。
- 直す 3: 5 ページの 1 枚目の枠の 2 行目だけ、頭に余分な空きがある。空きを消す。
- 直す 4: 7・16 ページは中身が少ない。文字と図を大きくしても空くときは、シナリオの「見せるもの」か「話す内容」にある言葉を 1 つ足す。新しい主張は足さない。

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

| No  | 作業                 | 担当 | 状態 | メモ                                                                                             |
| --- | -------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------ |
| 1   | 資料を作る           | DEV  | done | `psd-specdojo-intro` を `draft` で作り、組み立てを通した。描いた確かめはオーケストレーターが行う |
| 2   | 画面で見て決める     | PO   | open | indie が画面で見て行うため、executor では行えない                                                |
| 3   | 型への指摘をまとめる | PM   | open | 作った側の指摘は対応結果に挙げた。描いた確かめと indie の確認で出た指摘を足してまとめる          |

## 5. 対応結果

`specdojo-presentations` の `presentations/specdojo-intro/` に、`slides.md`（`psd-specdojo-intro`、`draft`）と `style.css` を作った。表紙 1、場面 17（S-01 から順に 3・3・5・2・2・2）、補足 3 の計 21 ページである。図は HTML と CSS で作り、画像のファイルは使っていない。

確かめたこと:

- 一時の置き場への組み立てが通り、21 ページ分が出力された。
- 全ページの発表者ノートの 1 行目に場面があり、場面の順はシナリオと同じである。
- `specdojo-presentations` の Prettier の整形を流し、変更が残らない。

試していないこと: ブラウザで描いた確かめ（下切れ、重なり、改行、発表者の画面）。量は、文字の大きさと行数の計算で見積もっただけである。

迷って決めたことと理由:

- 文字の種類は、機器に入っているものだけを使う設定（`fonts.provider: none`）にした。既定では Google Fonts を読みに行くためである。favicon も、既定では外部の CDN を読むため空にした。
- 配色は明るい側に固定した（`colorSchema: light`）。暗い画面の設定の機器で、文字と背景の組み合わせが変わるのを防ぐためである。
- 判断の記録の採択理由は、Quick Start ガイドの記録の文「保守工数の削減とスパム対策の両立」をそのまま載せた。シナリオの「保守の負荷を抑えて、最短で安全に始めたい」は、ガイドでは人が会話で話した言葉なので、前のページにその言葉として置いた。
- 作業の記録の完了条件は、ガイドにある例を短く言い換えた。
- S-02 の話す順を一部入れ替え、人が行うこと（C-06）を 3 段のページに、登録簿の説明（C-05）を次のページにまとめた。3 段と人の役割を 1 つの図で見せ、削る順 2 の話を 1 ページに分けるためである。
- SpecDojo の名前と型の話は、シナリオの「見せるもの」に無いためノートだけに置いた。
- S-04 の PJR-7H81 の抜粋は、公開のリポジトリで読めるとは書かず、出典に日付を添えた。2026-12-30 に確かめ直しても、公開側の決定内容と採択理由は空だった。
- 補足は、想定される質問から Issue との違い、push、ライセンスと質問の宛先の 3 件を選んだ。資料だけを読む人にも役立つためである。

仮の資料の置き換えの案（保護された設定を含むため、まだ行っていない）:

1. `specdojo-presentations` の `package.json` の script を、次のように変える。`--out` は `slides.md` のあるフォルダからの相対パスなので、最上位の `dist/` に出すには `../../dist` とする。

   ```json
   "dev": "slidev presentations/specdojo-intro/slides.md",
   "dev:host": "slidev presentations/specdojo-intro/slides.md --remote --port 4321",
   "build": "slidev build presentations/specdojo-intro/slides.md --out ../../dist"
   ```

2. 最上位の仮の `slides.md` を消す。
3. `README.md` の「開発の手順」の `slides.md` を、`presentations/specdojo-intro/slides.md` に直す。

それまで親の検証の組み立ては仮の資料だけを対象にし、この資料の崩れを見つけない。

型を使って作りにくかった点（PJR-5J9K と型の手直し向け）:

- 外部への通信: rulebook は外部の画像だけを止めている。既定のテーマの文字の種類と favicon も外部を読むため、止める設定を rulebook か template に足すとよい。
- 先頭の設定: `lang`・`theme`・`title` 以外に、配色の固定（`colorSchema`）を書くかの案内が無い。
- 既定の見た目: 見出しの直後の段落が薄く表示され（`opacity: 0.5`）、明るさの比の決まりを満たしにくい。`style.css` で直す所として挙げるとよい。
- `style.css` の雛形: 文字の大きさの目安を満たすには、どの資料でも最初に全体を書き直す。最小の例が完成例にほしい。
- HTML の図: 流れや対比を HTML で作るときの決まり（中に空行を置かない、Markdown が効かない、代替の文の扱い）が無い。図は画像か Mermaid を前提に読める。
- 表紙の題: シナリオの題と同じにすると長く、2 段に見せるために見出しへ HTML を入れた。副題の扱いの案内がほしい。
- 削る順: ページを消さず短く話すだけの場面で、縮め方と削った後のつなぎをノートのどこに書くかが決まっていない。今回はノートの最後に括弧で書いた。
- 出典とのずれ: シナリオの言い方と出典の記録の文が違うとき、どちらを見せるかの決まりが無い。
- 縦の量: ページの量の目安は種類ごとで、見出しが 2 行のときや、枠・出典を重ねたときの見積もりには使いにくい。

## 6. 関連ドキュメント

- [[prj-0003:pjr-emtt-specdojo-intro-scenario|PJR-EMTT 最初のシナリオ]]
- [[prj-0003:pjr-7h81-presentation-purpose-scope|PJR-7H81 資料の目的・聞き手・範囲を決める]]
- [[prj-0003:pjr-5j9k-psd-slidev-sample|PJR-5J9K 完成例]]
- [[biz:psd-slidev-rulebook|プレゼンテーションのスライド（Slidev） 作成ルール]]
- [[biz:psd-slidev-template]]
