---
specdojo:
  id: prj-0001:pjr-sqnj-kata-recipe-necessity
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T00:25:57Z"
  due_on: null
  commit_type: docs
  commit_scope: kata
---

# PJR-SQNJ recipe が無い型の全部で、recipe の要否を Fable で確かめる

## 1. 概要

型の確定の前に、recipe が要る型・共通にできる型・要らない型を分け、作る順番を決める。

## 2. 入力

- 由来: 2026-12-28、indie が「recipe は要否を確かめて、必要に応じて追加したい。template は、rulebook と sample が確定した時点で、無いものに追加したほうがよい」と述べた
- 対象: 廃止した型を除き、対応する recipe が無い型の全部（rulebook の `recipe` が `not-needed`・省略・`undecided` のもの。2026-12-28 の時点で、確定前 43 種・確定済み 11 種）
- 要否の基準の正本: [[specdojo:kata-guide]] の、recipe を作る条件（書き手による品質差、浅い内容になりやすい、レビューで同じ指摘が繰り返される）
- 型は、specdojo-cli の日本語の型のフォルダにある。採点の結果は、project の実行記録の `grade/results/cli` のフォルダにある。どちらも読むだけで、変えない
- template は全部に足す方針のため、この項目では、足さないほうがよい型だけを挙げる

## 3. 完了条件

- 対象の型を 1 つずつ読み、recipe が「要る」「要らない」「indie が決める」のどれかに分け、1〜2 文の理由を付けてある。
- 理由は型の中身に基づく。書く人がどこで迷うか、何が浅くなりやすいかを、具体的に書く。採点やレビューで同じ指摘が続いた事実があれば示す。
- 似た型で共通にできる recipe があれば、組を示してある（例: 非機能要件の 9 種で 1 つ）。型の決まりの上で共通にできるかも確かめてある。
- 要る型に、作る順番と、recipe に書く手順の骨子（3〜6 行）がある。
- template を足さないほうがよい型があれば、理由とともに挙げてある。図の記法の型のように、それ自身の成果物が無いものを区別する。
- 今ある recipe の重なりや、使われていない recipe に気づいた場合は、別に挙げてある。
- 調べるだけで、個票のほかのファイルは変えない。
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
