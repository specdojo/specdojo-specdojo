---
specdojo:
  id: prj-0001:pjr-gvtc-nfr-shared-recipe
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T01:40:16Z"
  due_on: null
  block_reason: "executor rate limit reached; rate limit fallback: agy-opus-executor -> carbon-executor at 2026-12-28T04:26:53.391Z"
  derived_from:
    - PJR-SQNJ
  depends_on:
    - PJR-604Y
  commit_type: feat
  commit_scope: kata
---

# PJR-GVTC 非機能要件の分冊 8 種で共通に使う recipe を作る

## 1. 概要

非機能要件で繰り返す抜けを防ぐ、書き方の手引き（recipe）を作る。

## 2. 入力

- 由来: PJR-SQNJ（recipe の要否）と、indie の決定（2026-12-28、R1）。非機能要件の型の確定の後に始める
- 9 本の recipe のうち、最初に作るもの。残りは `sf-index`・`sf`・`opr`・`cop`・`otp`・`opd-index`・`uis`・`clis` の 8 本と、`dmd` の recipe への追加で、この順に別の項目で作る。骨子は PJR-SQNJ の対応結果にある
- 1 つの recipe を複数の rulebook から宣言する前例は、図の記法の型にある
- 入れる版: 0.23.0

### 2.1. 骨子（PJR-SQNJ の写し）

`nfr-recipe`（分冊 8 種で共通）:

1. 守る業務と、満たせないときの業務影響を根拠の文書から集め、分冊の境界（可用性と信頼性、完全性と機密性、保守性と可用性）でどの分冊に書くかを決める。
2. 適用範囲と前提（対象の時間帯、負荷条件、利用者の属性、権限の範囲、体制）を、要件より先に決める。
3. 要件 1 行ごとに、指標と基準（単位・比較の向き・集計の方法・集計の期間）を決める。割合は分子と分母を定義し、分母が 0 になる期間と、再試行・再取得の数え方を決める。
4. 測定方法で、時間の起点と終点、試行の回数と集約（全回・分位・平均）、被験者や試験データの条件、判定者を決める。要件一覧の基準と合格条件が食い違わないかを突き合わせる。
5. 決まっていない値は推測で埋めず、暫定の判定と、判断する時機を書く。
6. 基準値を共有するほかの分冊・受入条件・契約一覧・運用方針と手順を波及先に挙げ、同じ値は参照で持つ。

## 3. 完了条件

- 非機能要件の分冊 8 種で共通に使う recipe が、recipe の記述標準に沿ってある。分冊だけにある章と、分冊ごとの指標の例を含む。
- 採点で繰り返された 3 つの抜け（分母が 0 になる期間、複数回の測定の判定の仕方、時間の起点と数える対象）を、問いで引き出せる。
- 8 つの rulebook から宣言してある。recipe の側に書く rulebook の選び方と理由を対応結果に書いてある。1 つの recipe を複数の rulebook から宣言しても、検査・plan・採点が正しく動くことを確かめてある。
- 2 つの分冊を選び、recipe だけを読んで書き起こし、できた文書に上の抜けが無いことを確かめてある。書き起こした物は残さない。
- 英語版があり、翻訳元のハッシュが合っている。
- 文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
