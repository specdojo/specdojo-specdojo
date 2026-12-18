---
specdojo:
  id: prj-0001:pjr-9bpa-triage-pjr-1y83-question-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: decided
  priority: high
  registered_at: "2026-12-18T13:29:16Z"
  completed_at: "2026-12-18T13:31:04Z"
  conclusion: 担当は DEV、期限は 2026-12-24。0.19.0 のリリースの作業の一部として、公開の直前に照合する
  derived_from:
    - PJR-1Y83
---

# PJR-9BPA 照合の担当と期限

## 1. 確認事項

個票には「担当と期限は prj-0001 側で決める」とあります。誰が、いつまでに照合しますか。0.19.0 のリリース日との前後関係も合わせて決めてください。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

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
