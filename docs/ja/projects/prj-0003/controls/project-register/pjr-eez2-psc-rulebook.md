---
specdojo:
  id: prj-0003:pjr-eez2-psc-rulebook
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
  registered_at: "2026-12-29T15:39:32Z"
  completed_at: "2026-12-29T15:47:29Z"
  conclusion: シナリオの rulebook を draft で作り、完了条件 12 件と検査の通過を実物で確かめた
  approach: rulebook-authoring
  targets:
    - biz:psc-rulebook
---

# PJR-EEZ2 シナリオの rulebook を作る

## 1. 概要

プレゼンテーションのシナリオに何を書き、何を書かないかを `biz:psc-rulebook` に定める。

## 2. 入力

- `biz` の authority を設け、プレゼンテーションのシナリオを Markdown で作る型を先に整え、それをもとに Slidev の資料を作れるようにする（indie、2026-12-30）。
- 型の名前は、シナリオを `psc`、スライドを `psd-slidev` とする。スライドは、整形の設定の glob に合わせて `-slidev-` を入れる。
- 手本の考え方は、公開の coderdojo-lessons-specdojo にある指導案とスライドの型（`edu-scratch:lpl-*`、`edu-scratch:lsd-slidev-*`）から取る。別のリポジトリのため、executor はこのリポジトリから読めない。要点は下の入力に写した。
- 指導案の型の構成: 概要（対象・時間・ねらい）、位置づけ、完成形（最低・標準・発展）、準備、流れの表、進度差への対応、見取り、つまずきへの対応、まとめ。
- 指導案の型から取る考え方: ねらい・活動・見取りの対応を追える。区間の時間の合計が全体と合う。時間が足りないときに残すものを先に決める。1 件の例の値を、全体の規則にしない。未確認のことを事実として書かない。

## 3. 完了条件

- `biz:psc-rulebook` が、1 回の発表のシナリオを Markdown で書くときの、置き方・章の構成・必須と任意・記述の決まり・禁止事項を定めている。
- 対象は、聞き手の前で話す発表と、資料だけを読んでもらう場面の両方とし、後者で不要になる項目（時間の配分など）の扱いを示している。
- 全体の項目として、聞き手と使う場面、発表の前後で聞き手にどう変わってほしいか、一番伝えたいこと、持ち時間、話さないことを定めている。
- 場面ごとの項目として、時間、ねらい、伝えること、話す内容、見せるもの、次の場面へのつなぎを定めている。
- 補足の項目として、主張の根拠と確かめた日、想定される質問と答え、時間が足りないときに削る順を定めている。
- 一番伝えたいこと・場面・根拠が互いに対応し、場面の時間の合計が持ち時間と合うことを、書いた人が確かめられる。
- シナリオとスライドの受け持ちを分けている。シナリオは話の筋と話す内容の正本、スライドはその見せ方とし、レイアウト・配色・Slidev の書き方はシナリオに書かない。
- 特定の製品・聞き手・持ち時間・場面の数・話の型を、すべての発表に共通する規則にしていない。
- 公開する資料に、公開できない発表先の情報・未確認の数字・根拠のない比較を書かないことを定めている。
- シナリオは、資料ごとのフォルダに `scenario.md` として、`slides.md` と並べて置く。フォルダをどこに作るかは、この rulebook では決めない。
- シナリオの Frontmatter の書き方を、製品の側の文書の ID の決まりと、導入済みの schema に合わせて示している。schema に無い項目を足していない。
- rulebook の Frontmatter の `template`・`sample`・`recipe` は、まだ無いことを決まりどおりに表している。
- `status` は `draft` のままにし、`ready` に上げない。
- 自分で変えたファイルに markdownlint と Prettier の検査を流して通す。全体の検査は親の検証で確かめる。
- 判断に迷って決めたことは、理由とともに個票の対応結果に書く。pipeline では報告の `handoff` にも書く。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ |
| --- | -------------------- | ---- | ---- | ---- |
| 1   | 完了条件に沿って作る | DEV  | done | -    |
| 2   | 実物を読んで確かめる | PM   | done | -    |

## 5. 対応結果

`docs/ja/specdojo/rulebooks/biz/psc-rulebook.md` に `biz:psc-rulebook` を `draft` で新しく作った。手本のファイルは読めないため、入力に写した要点と執筆標準を根拠にした。

迷って決めたことと理由:

- `deliverable_type` は `flow` とした。schema の値に発表の台本に当たるものが無い。`project` はプロジェクトの管理文書に限られ、`ui` は画面の仕様で見せ方の側に当たる。場面の順で聞き手の変化を定める文書なので `flow` が最も近い。シナリオ・sample・template の生成物の `type` もこの値になるため、変えるなら PJR-78T7 の前がよい。
- `template`・`sample`・`recipe` は項目を書かなかった。3 つとも作る個票があり、執筆標準では省略が「必要だが未整備」を表す。
- シナリオの ID は、製品の側の文書の決まりに合わせて `psc-<term>` とし、namespace を付けない。ファイル名は `scenario.md` に固定するため、ID とファイル名は一致しない。
- 質疑・切り替え・余裕は、場面の一覧に ID の無い行として書く。場面だけの合計では、質疑のある発表で持ち時間と合わないためである。
- 時間・ねらいは場面の一覧だけに書き、場面の内容には繰り返さない。2 か所に書くと食い違うためである。
- 主張の ID は、使う側（話す内容・質問の答え）だけに書く。根拠の表に使う場面の列を置くと、二重の管理になるためである。
- 資料だけの場合も、想定される質問と答えは必須とした。読み手はその場で聞けないためである。

残る確認: 実際のシナリオに当てはめて書けるかは、PJR-EMTT で確かめる。

## 6. 関連ドキュメント

- [[biz:psc-rulebook|プレゼンテーションのシナリオ 作成ルール]]
- [[specdojo:rulebook-authoring-standard|Rulebook 記述標準]]
- [[specdojo:id-and-file-naming-standard|ドキュメントIDおよびファイル命名標準]]
- [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]
- [[prj-0003:pjr-78t7-psc-template|PJR-78T7 シナリオの template を作る]]
- [[prj-0003:pjr-emtt-specdojo-intro-scenario|PJR-EMTT SpecDojo を紹介するシナリオを 1 本書く]]
