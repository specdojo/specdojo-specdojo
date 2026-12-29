---
specdojo:
  id: prj-0003:pjr-emtt-specdojo-intro-scenario
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0003:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-29T15:40:01Z"
  block_reason: "integrate failed: specdojo-presentations: pre-integration check failed (no repository was integrated in this attempt): specdojo-presentations: uncommitted changes outside the commit scope: specdojo-pr…"
  depends_on:
    - PJR-78T7
    - PJR-7H81
---

# PJR-EMTT SpecDojo を紹介するシナリオを 1 本書く

## 1. 概要

決めた目的・聞き手・範囲に合わせ、`biz:psc` の型を使って、最初の資料のシナリオを `specdojo-presentations` に書く。

## 2. 入力

- `biz` の authority を設け、プレゼンテーションのシナリオを Markdown で作る型を先に整え、それをもとに Slidev の資料を作れるようにする（indie、2026-12-30）。
- 最初の資料の目的・聞き手・長さ・話すことと話さないこと・置き方は、PJR-7H81 の決定内容に従う（indie、2026-12-30）。
- シナリオは、製品のリポジトリ `specdojo-presentations` の `presentations/specdojo-intro/scenario.md` に書く。文書の ID は `psc-specdojo-intro` とする。公開のリポジトリに置くため、使う形は「両方」とする。
- SpecDojo についての事実は、導入済みの package の文書（`node_modules/specdojo` の README とガイド）で確かめ、そこに無いことは書かない。効果の数字や、他の道具との優劣は、根拠が無い限り書かない。
- 開発者以外の人が使って効果が出たという実績は、まだ確かめられていない。実例を挙げるときは、SpecDojo 自身の開発で使っていることまでとし、効果を言い切らない。

## 3. 完了条件

- PJR-7H81 で決めた目的・聞き手・範囲・長さ・置き場に合う `scenario.md` が、`specdojo-presentations` にある。
- `biz:psc-rulebook` の必須の項目がすべて埋まり、場面の時間の合計が持ち時間と合う。
- SpecDojo についての主張に、確かめられる根拠と確かめた日がある。根拠のない数字や比較が無い。
- 型を使って書きにくかった点・迷った点・余った項目を、個票の対応結果に挙げてある。
- indie が話の筋を読み、直すところを伝えてある。
- `status` は `draft` のままにし、`ready` に上げない。
- 自分で変えたファイルに markdownlint と Prettier の検査を流して通す。全体の検査は親の検証で確かめる。
- 判断に迷って決めたことは、理由とともに個票の対応結果に書く。pipeline では報告の `handoff` にも書く。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ |
| --- | -------------------- | ---- | ---- | ---- |
| 1   | シナリオを書く       | DEV  | open | -    |
| 2   | 話の筋を読んで決める | PO   | open | -    |
| 3   | 型への指摘をまとめる | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
