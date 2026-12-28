---
specdojo:
  id: prj-0001:pjr-k9zk-remaining-flaky-tests
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: QA
  registered_at: "2026-12-28T19:09:19Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-2YG1
    - PJR-YH30
---

# PJR-K9ZK 混んだ機械やほかのプロセスの影響で落ちうるテストの残りを直す

## 1. 概要

PJR-2YG1 と PJR-YH30 で見つかったが範囲の外だった、置き場に目印の無いテストと、30 秒の上限を個別に持つテスト

## 2. 入力

- 対象は `cli` のテスト。製品のコードは変えない
- 1 つ目: `plans.test.ts` など、目印（`.git` か設定）の無い一時の置き場で plan を作って読み戻すテスト。参照の基準が親へさかのぼるため、ほかのプロセスが `/tmp` に目印を置いた間だけ落ちる。直し方は `plans-generated-kata.test.ts` と `register-plan-escape` の直しにそろえる
- 2 つ目: 混んだときに時間切れになる、30 秒以下の上限を個別に書いた統合テスト。PJR-YH30 と PJR-QSZQ の対応結果に、残したものの説明がある

## 3. 完了条件

- 1 つ目に当たるテストを、探した方法とともに一覧にし、置き場の中に目印を置いてある
- 2 つ目に当たるテストを一覧にし、上限をまとめて決めた値へ寄せるか、寄せない理由を書いてある。確かめる内容は減らさない
- 1 つ目は、親の置き場に一時の目印がある状態でも通ることを、本物の `/tmp` の直下に目印を置かずに確かめてある
- 変えたテストのファイルが通る。全件のテストと lint は親の検証で確かめる
- 対応結果に「CHANGELOG に書く事項」がある（無ければ「なし」）

## 4. 作業内容

| No  | 作業                         | 担当 | 状態 | メモ |
| --- | ---------------------------- | ---- | ---- | ---- |
| 1   | 目印の無いテストを探して直す | QA   | open | -    |
| 2   | 個別の上限を見直す           | QA   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
