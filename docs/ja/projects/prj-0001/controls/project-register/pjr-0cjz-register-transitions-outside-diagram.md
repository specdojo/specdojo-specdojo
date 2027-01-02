---
specdojo:
  id: prj-0001:pjr-0cjz-register-transitions-outside-diagram
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: low
  owner: PO
  registered_at: "2027-01-02T04:13:48Z"
  derived_from:
    - PJR-69MN
---

# PJR-0CJZ 業務図に無い登録簿の操作を CLI が受け付けることの採否を決める

## 1. 確認事項

CLI は、状態の図に無い遷移も受け付ける。図を業務の規則とし CLI は制限しないか、CLI を制限するかを決める

## 2. 入力

- stsd-register-entry の未決 M-01
- 見直しのお勧め: 図を規則とし、CLI は制限しない（PJR-AE64 の 6、PJR-Q4KD の 8 と同じ考え方）
- 当面は、図の遷移表を業務の基準とする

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
