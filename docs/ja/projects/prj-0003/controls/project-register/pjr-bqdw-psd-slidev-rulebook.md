---
specdojo:
  id: prj-0003:pjr-bqdw-psd-slidev-rulebook
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0003:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-29T15:40:58Z"
  completed_at: "2026-12-29T16:21:26Z"
  conclusion: シナリオをもとに slides.md を作るときの、置き方・ページの役割・ノート・量・見た目・確かめ方を定めた
  depends_on:
    - PJR-78T7
  approach: rulebook-authoring
  targets:
    - biz:psd-slidev-rulebook
---

# PJR-BQDW スライドの rulebook を作る

## 1. 概要

シナリオから Slidev の `slides.md` を作るときの決まりを `biz:psd-slidev-rulebook` に定める。

## 2. 入力

- `biz` の authority を設け、プレゼンテーションのシナリオを Markdown で作る型を先に整え、それをもとに Slidev の資料を作れるようにする（indie、2026-12-30）。
- 型の名前は、シナリオを `psc`、スライドを `psd-slidev` とする。スライドは、整形の設定の glob に合わせて `-slidev-` を入れる。
- 手本のリポジトリは読めないため、次の知見だけを使う。`slides.md` の最初の Frontmatter は 1 つにし、`specdojo:` と Slidev の設定を同じ階層に並べる。ページの区切りの直後に空行を置くと、ページの設定が本文として扱われる。全ページに効かせる見た目は、隣の `style.css` に置く（ページ内の `style` はそのページだけに効く）。描いて、下切れと重なりを確かめる。1 ページには 1 つのことだけを置く。
- 資料は `specdojo-presentations` の `presentations/<資料の ID>/` に `scenario.md` と `slides.md` を並べて置く（PJR-7H81）。最初のシナリオの下書きは、そこの `specdojo-intro` にある。
- 最初のシナリオ（PJR-EMTT）は確認待ちである。indie が筋を読む前に型を先へ進めるため、待つ相手から PJR-EMTT を外した（indie が夜の作業を任せた、2026-12-30）。

## 3. 完了条件

- `biz:psd-slidev-rulebook` が、`scenario.md` をもとに `slides.md` を作るときの、置き方・ページの役割・記述の決まり・禁止事項を定めている。
- シナリオの場面とページの対応を追える。シナリオに無い主張をスライドで足さず、筋を変えるときはシナリオを先に直すことを定めている。
- 話す内容を発表者ノートに入れる決まりと、1 ページに置く情報の量の目安がある。
- 見た目・図・画像の置き方と、色だけに意味を持たせないなどの読みやすさの決まりがある。
- `slides.md` の Frontmatter を、`specdojo:` と Slidev の設定が共存する形で示している。
- 組み立てと、実際に描いたページでの下切れ・重なりの確かめ方がある。
- recipe の要否は、まだ判断しないことを決まりどおりに表している。
- `status` は `draft` のままにし、`ready` に上げない。
- 自分で変えたファイルに markdownlint と Prettier の検査を流して通す。全体の検査は親の検証で確かめる。
- 判断に迷って決めたことは、理由とともに個票の対応結果に書く。pipeline では報告の `handoff` にも書く。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ |
| --- | -------------------- | ---- | ---- | ---- |
| 1   | 完了条件に沿って作る | DEV  | done | -    |
| 2   | 実物を読んで確かめる | PM   | done | -    |

## 5. 対応結果

`docs/ja/specdojo/rulebooks/biz/psd-slidev-rulebook.md` に `biz:psd-slidev-rulebook` を `draft` で新しく作った。入力の知見、執筆標準、導入済みの Slidev 54.0.0 を根拠にした。

仮の資料を `tmp/` で組み立てて、次を確かめた。`specdojo:` と Slidev の設定は 1 つの Frontmatter に共存できる。区切りの後に空行を置くと、設定が本文に出る。隣の `style.css` は全ページに、ページ内の `<style>` はそのページだけに効く。`images/` の相対参照が通る。発表者ノートと Frontmatter の内容は、組み立てた結果にも入る。

迷って決めたことと理由:

- `deliverable_type` は `ui` とした。シナリオは話の流れなので `flow`、スライドはその見せ方なので、画面・帳票の仕様を表す `ui` が最も近い。
- `recipe` は、要否を判断していないため `undecided` とした。`template` と `sample` は作る個票があるため、必要だが未整備を表す省略とした。
- ID は `psd-<term>` とし、`<term>` をシナリオとそろえた。ID だけで対になるシナリオが分かるためである。`slidev` は型の名前だけに入れる。
- 場面との対応は、ノートの 1 行目の `場面: S-01` で示す。発表者の画面でも見え、画面の見た目を変えず、別の対応表を二重に管理せずに済むためである。
- 1 ページの量と文字の大きさ（本文 20px 以上など）は、Slidev の既定の幅 980px から置いた目安である。実際の資料で合うかは PJR-PHYD で確かめる。

残ること:

- 描いたページでの下切れ・重なりの確かめ方は、手順として書いただけで、試していない。executor にはブラウザを起動する許可が無かった。PJR-X4XJ と PJR-PHYD も描いて確かめることが完了条件なので、先に手段を用意する必要がある。
- `specdojo-presentations` の `npm run build` は、最上位の `slides.md` だけを組み立てる。`presentations/` の資料は親の検証では組み立てられない。PJR-PHYD の前に、対象を渡すか script を変えるかを決める。
- このリポジトリの Prettier と markdownlint には Slidev 用の設定が無い。PJR-X4XJ の template を置くと、ページの設定が崩れるおそれがある。設定の案は [[specdojo:kata-guide|型の活用ガイド]] の「Slidev を自分で入れる」にある。

## 6. 関連ドキュメント

- [[biz:psd-slidev-rulebook|プレゼンテーションのスライド（Slidev） 作成ルール]]
- [[biz:psc-rulebook|プレゼンテーションのシナリオ 作成ルール]]
- [[specdojo:rulebook-authoring-standard|Rulebook 記述標準]]
- [[prj-0003:pjr-x4xj-psd-slidev-template|PJR-X4XJ スライドの template を作る]]
- [[prj-0003:pjr-phyd-specdojo-intro-slides|PJR-PHYD SpecDojo を紹介する資料を Slidev で作る]]
