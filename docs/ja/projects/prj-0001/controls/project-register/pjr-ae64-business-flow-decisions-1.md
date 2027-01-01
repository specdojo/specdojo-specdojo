---
specdojo:
  id: prj-0001:pjr-ae64-business-flow-decisions-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: high
  owner: PO
  registered_at: "2027-01-01T13:12:06Z"
  derived_from:
    - PJR-5MJ5
---

# PJR-AE64 業務の流れの文書を確定するための 7 つの判断

## 1. 確認事項

Fable のレビュー（PJR-5MJ5）で人の判断に分けた点のうち、確定の妨げになる 7 点を決める

## 2. 入力

- PJR-5MJ5 の対応結果の「判断が要ること」。J-07 の残り（検証の既定、ID が重複したときに移す側、「プロジェクトの追加」のプロセス ID）は、当面の扱いを書いて未決のまま残す

## 3. 背景

_TODO_: この確認が必要になった背景、前提、制約を記載する。

## 4. 回答候補

| 候補 | 内容   | 利点   | 懸念   |
| ---- | ------ | ------ | ------ |
| A    | _TODO_ | _TODO_ | _TODO_ |

## 5. 回答・結論

_TODO_: 回答または採択した方針を記載する。未回答の場合は `-` とする。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 回答者   | _TODO_ |
| 回答日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
