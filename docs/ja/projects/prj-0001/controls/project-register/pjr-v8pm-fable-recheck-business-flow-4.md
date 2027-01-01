---
specdojo:
  id: prj-0001:pjr-v8pm-fable-recheck-business-flow-4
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
  registered_at: "2027-01-01T16:00:12Z"
  derived_from:
    - PJR-2F91
  depends_on:
    - PJR-GVF5
    - PJR-AX5X
    - PJR-JH5T
  read_only: true
---

# PJR-V8PM 業務の流れの 4 分野目の 13 文書と残りを、直した後に Fable で見直す

## 1. 概要

直した 13 文書と、後から直した文書が ready にできるかを、Fable が確かめ直す。文書は変えない

## 2. 入力

- 対象: PJR-E9MD の 13 文書、PJR-AX5X が直した bps-routine-required・br-actor-assignment、PJR-GVF5 が直した bps-config-change-proposal-approval、PJR-JH5T が直した文書
- 直した内容: PJR-GVF5・PJR-AX5X・PJR-JH5T の対応結果
- 人が決めること（PJR-E9MD の J-01〜J-06、PJR-8WP9 の D-01〜D-14）は indie がまだ決めていない。見直しでも決めない
- 前例と書き方: PJR-8WP9

## 3. 完了条件

- PJR-E9MD の指摘 16 件の 1 件ごとに、直った・直っていない・決定待ちのどれかと、確かめた箇所が表にある。
- PJR-GVF5 が実装と照らして直した所と、PJR-AX5X が足した規則・判定例が、`src/` の実装と合うかを書いてある。
- 直しで変わった章と、その章を参照する文書を読み、新しい誤りや食い違いの有無を書いてある。図は番号と説明の対応も見ている。
- 対象の文書の 1 つごとに、「今すぐ `ready` にできる」「決定の後に `ready` にできる（どの決定か）」「直しが要る」のどれかが表にある。
- PJR-E9MD の J-01〜J-06 と、PJR-GVF5 の残課題（schedule で統合だけをやり直す再開の検査）を、決めること・選べる案・お勧めと理由・決まると `ready` にできる文書の表にしてある。PJR-8WP9 の D-01〜D-14 と重なるものは、そう書いてある。
- 対象の文書は変えていない。

## 4. 作業内容

| No  | 作業                                       | 担当 | 状態 | メモ |
| --- | ------------------------------------------ | ---- | ---- | ---- |
| 1   | 指摘が直ったかを確かめる                   | QA   | open | -    |
| 2   | 新しい誤りの有無を見て、文書ごとに判定する | QA   | open | -    |
| 3   | 人が決めることを表にまとめる               | QA   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
