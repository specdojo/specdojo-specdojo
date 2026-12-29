---
specdojo:
  id: prj-0003:pjr-wdz7-psc-recipe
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
  registered_at: "2026-12-29T15:40:39Z"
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
| 1   | 完了条件に沿って作る | DEV  | open | -    |
| 2   | 実物を読んで確かめる | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
