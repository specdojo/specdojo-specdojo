---
specdojo:
  id: prj-0003:pjr-264a-psc-sample
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0003:pjr-index
  item_type: todo
  item_status: review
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

`docs/ja/specdojo/samples/biz/psc-sample.md` に `biz:psc-sample` を `draft` で作成した。rulebook の Frontmatter に `sample: biz:psc-sample` を追加した。

架空の「駄菓子屋きぬや 販売管理システム構築」を題材に、店主代表へ販売記録の時機を提案する完成例とした。4 場面の発話 8 分、質疑 2 分、切り替え 1 分、余裕 1 分で、持ち時間 12 分と一致する。

判断と理由:

- sample の `type` は `flow` とした。sample 記述標準とメタ情報標準では、sample の分類には見本の成果物の型を使うためである。sample の ID・配置と rulebook の `sample` 宣言で完成例と分かるようにした。
- 題材と役割名は sample 記述標準の共通文脈に合わせた。製品の機能や効果を架空の実績として書かず、文書内で再計算できる販売前後の数だけを主張とした。確かめた日は計算を照合した日であり、実測日ではない。
- PJR-EMTT の指摘に対し、発話・短縮時間を見積もりとして未確認事項へ置き、「両方」の見せるものには声が無くても要る前提・条件・依頼を具体化した。意見は話し手の提案として、事実は主張 ID と計算の根拠で分けた。理由を添えた呼びかけ、最後のつなぎ欄の結び、質問ごとの案内先、同じ日に照合した根拠の日付の書き方も示した。
- 質疑を別枠で取る場合の読み替えと、問い合わせ先を章頭だけに置く緩和は採らなかった。現行 rulebook が全体の持ち時間と答えごとの案内を求めており、完成例では規則を変えられないためである。必要なら rulebook の後続検討とする。
- 手本ファイルは指定されていない。執筆標準・rulebook・template を根拠に新規作成し、PJR-EMTT は指摘だけを参照した。成果物カタログの設定も無いため、手本やカタログの参照の付け替えは無い。rulebook 本文、recipe、template、プロダクトリポジトリは変更していない。

未確認事項の章には、実際に発表へ使う前の通し計測と、架空の相談で未決とする端末停止時の運用を例示した。未確認の効果や操作の実績は本文に置いていない。

変更した 3 ファイルは Prettier と、hook と同じ独自ルールを含む markdownlint の検査を通した。全体の検査と Frontmatter 検査は親 runner に委ねる。

## 6. 関連ドキュメント

- [[biz:psc-sample|店番が替わっても、売れた時に記録する]]
- [[biz:psc-rulebook|プレゼンテーションのシナリオ 作成ルール]]
- [[biz:psc-template|プレゼンテーションのシナリオ 雛形]]
- [[prj-0003:pjr-emtt-specdojo-intro-scenario|PJR-EMTT SpecDojo を紹介するシナリオを 1 本書く]]
