---
specdojo:
  id: prj-0001:pjr-jh5t-align-cleanup-failure-docs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-01T15:59:12Z"
  derived_from:
    - PJR-GVF5
  depends_on:
    - PJR-GVF5
---

# PJR-JH5T 作業場所の片付けに失敗したときの扱いの記述を、実装に合わせる

## 1. 概要

bps-parallel-main-promotion の E-01 と bps-task-judgment-integration の S-06 は「完了を取り消さず警告」と書くが、実装は schedule と登録項目で扱いが違う。帳票仕様の週報の定期実行の記述も古い

## 2. 入力

- PJR-GVF5 の対応結果の「残課題」の 3 つ目と 4 つ目
- schedule で統合だけをやり直す再開が検査を流し直さない件（同じ「残課題」の 2 つ目）は indie が決めるので変えない

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
