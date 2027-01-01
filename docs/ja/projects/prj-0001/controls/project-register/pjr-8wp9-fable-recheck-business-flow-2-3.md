---
specdojo:
  id: prj-0001:pjr-8wp9-fable-recheck-business-flow-2-3
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: QA
  registered_at: "2027-01-01T15:30:48Z"
  derived_from:
    - PJR-2F91
  depends_on:
    - PJR-086N
    - PJR-R5J0
  read_only: true
---

# PJR-8WP9 業務の流れの 2・3 分野目の 29 文書を、直した後に Fable で見直す

## 1. 概要

PJR-086N と PJR-R5J0 で直した後の文書が ready にできるかを、Fable が確かめ直す。文書は変えない

## 2. 入力

- 対象: PJR-BDBK の 14 文書と PJR-FG8N の 15 文書（各個票の「文書ごとの判定」の表）
- 直した内容: PJR-086N と PJR-R5J0 の対応結果
- 人が決めること（PJR-BDBK の J-01〜J-08、PJR-FG8N の J-01〜J-06）は indie がまだ決めていない。見直しでも決めない
- 前例: PJR-5MJ5（1 分野目の見直し）

## 3. 完了条件

- 指摘（PJR-BDBK の F-01〜F-18、PJR-FG8N の F-01〜F-17）の 1 件ごとに、直った・直っていない・決定待ちのどれかと、確かめた箇所が表にある。
- 直しで変わった章と、その章を参照する文書を読み、新しい誤りや食い違いの有無を書いてある。図は番号と説明の対応も見ている。
- 承認済みの `bac-task-completion` に PJR-086N が入れた 3 点と、PJR-086N の 2 つの仮説が正しいかを、根拠とともに書いてある。
- 29 文書の 1 つごとに、「今すぐ `ready` にできる」「決定の後に `ready` にできる（どの決定か）」「直しが要る」のどれかが表にある。
- 人が決めることを、重なりをまとめて 1 つの表にしてある（決めること、選べる案、お勧めと理由、決まると `ready` にできる文書）。
- 対象の文書は変えていない。

## 4. 作業内容

| No  | 作業                                       | 担当 | 状態 | メモ |
| --- | ------------------------------------------ | ---- | ---- | ---- |
| 1   | 指摘が直ったかを確かめる                   | QA   | open | -    |
| 2   | 新しい誤りの有無を見て、文書ごとに判定する | QA   | open | -    |
| 3   | 人が決めることを 1 つの表にまとめる        | QA   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
