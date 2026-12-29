---
specdojo:
  id: prj-0003:pjr-wdz7-psc-recipe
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
  registered_at: "2026-12-29T15:40:39Z"
  completed_at: "2026-12-29T16:22:09Z"
  conclusion: 聞き手の変化から逆に組み立てる手順と、段ごとの問い・対比・書いた後の確かめ方をまとめた
  depends_on:
    - PJR-78T7
  approach: recipe-authoring
  targets:
    - biz:psc-recipe
---

# PJR-WDZ7 シナリオの recipe を作る

## 1. 概要

聞き手から話の筋を組み立て、内容を良くする手順を `biz:psc-recipe` にまとめる。

## 2. 入力

- `biz` の authority を設け、プレゼンテーションのシナリオを Markdown で作る型を先に整え、それをもとに Slidev の資料を作れるようにする（indie、2026-12-30）。
- 型の名前は、シナリオを `psc`、スライドを `psd-slidev` とする。
- 指導案の recipe から取る考え方: 作り方を先に並べず、目標から逆に組み立てる。確かめた事実と、これから確かめることを混ぜない。手本のリポジトリは読めないため、この要点だけを使う。
- 最初のシナリオ（PJR-EMTT）は下書きができて確認待ちである。indie が筋を読む前に型を先へ進めるため、待つ相手から PJR-EMTT を外した（indie が夜の作業を任せた、2026-12-30）。
- 最初のシナリオで書きにくかった点・迷った点は、PJR-EMTT の対応結果の「型を使って分かったこと」にある。手順で答えられるもの（話し手の見方と根拠の要る主張の分け方、「両方」での見せるものの選び方、声に出して測る前の見積もりの扱いなど）を recipe に入れる。

## 3. 完了条件

- `biz:psc-recipe` が、聞き手と変わってほしいことから始めて、一番伝えたいこと、場面、話す内容、質問への備えの順に決める手順を示している。
- 段ごとに、書く人が自分に問うことと、浅くなりやすい書き方・良い書き方の対比がある。
- 読み上げて時間を測る、初めて聞く人に筋を説明してもらうなど、書いた後の確かめ方がある。
- `biz:psc-rulebook` の決まりを書き写さず、参照している。
- `biz:psc-rulebook` の Frontmatter の `recipe` に、この型の ID を書いてある。
- `status` は `draft` のままにし、`ready` に上げない。
- 自分で変えたファイルに markdownlint と Prettier の検査を流して通す。全体の検査は親の検証で確かめる。
- 判断に迷って決めたことは、理由とともに個票の対応結果に書く。pipeline では報告の `handoff` にも書く。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ |
| --- | -------------------- | ---- | ---- | ---- |
| 1   | 完了条件に沿って作る | DEV  | done | -    |
| 2   | 実物を読んで確かめる | PM   | done | -    |

## 5. 対応結果

`docs/ja/specdojo/recipes/biz/psc-recipe.md` に `biz:psc-recipe` を `draft` で新しく作り、`biz:psc-rulebook` の Frontmatter に `recipe: biz:psc-recipe` を足した。

迷って決めたことと理由:

- recipe の記述標準は、本文に rulebook への参照や照合の指示を置かないとしている。完了条件の「参照している」は、Frontmatter の `rulebook` と、決まりの正本はそこに示した型だという本文の 1 行で満たした。wikilink は置いていない。
- 手順は決める順、章は文書に並べる順で違うため、「各章の書き方」は決める順に並べ、文書の並びは「全体の作成手順」に示した。
- 例は、架空の美容室の発表にした。最初のシナリオや rulebook の例を写さず、段ごとの例を 1 つの筋でつなげるためである。
- 一番伝えたいことは、理由か良くなることが読み取れれば、呼びかけの形でもよいとした。
- 質疑を会場が別に取るときは、質疑を除いた時間を持ち時間とし、別に取ると添える書き方にした。
- 資料だけの読み手の問い合わせ先は、共通なら章の頭に 1 回だけ書くとした。答えごとに繰り返すと、答えが読みにくくなるためである。
- `sample` は、`biz:psc-sample` がまだ無いため、Frontmatter に書いていない。

残る確認:

- `biz:psc-rulebook` は、問い合わせ先を「答えに添える」とし、持ち時間を「質疑や準備を含む全体の時間」としている。上の 2 つの扱いを認める文を rulebook に足すかを決める。今回の範囲は `recipe` の追記だけなので、本文は変えていない。
- `biz:psc-sample` ができたら、この recipe の Frontmatter に `sample` を足す。
- この手順で新しいシナリオを書いて試すことは、まだしていない。

## 6. 関連ドキュメント

- [[biz:psc-recipe|プレゼンテーションのシナリオ 作成レシピ]]
- [[biz:psc-rulebook|プレゼンテーションのシナリオ 作成ルール]]
- [[prj-0003:pjr-emtt-specdojo-intro-scenario|PJR-EMTT SpecDojo を紹介するシナリオを 1 本書く]]
