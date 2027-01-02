---
specdojo:
  id: prj-0001:pjr-5xvr-derived-and-report-identity
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: low
  owner: PO
  registered_at: "2027-01-02T04:13:18Z"
  derived_from:
    - PJR-69MN
---

# PJR-5XVR 派生情報と報告の識別・対応づけを決める

## 1. 確認事項

派生情報と生成元の対応、成果物と報告の識別、報告のリスク課題事項の持ち方の 3 点が、データモデルの文書で未決のまま残っている

## 2. 入力

- ccd-sharing の「未解決事項」と、bdd-report-record のリスク課題事項の仮定
- 当面は、文書に書いた仮定のまま使う。報告の作り方を変えるときか、初めて公開の報告を作る前に決める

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
