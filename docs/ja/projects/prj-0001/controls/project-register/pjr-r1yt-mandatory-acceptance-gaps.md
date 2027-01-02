---
specdojo:
  id: prj-0001:pjr-r1yt-mandatory-acceptance-gaps
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: high
  owner: PO
  registered_at: "2027-01-02T00:34:45Z"
---

# PJR-R1YT 初期公開の必須条件を満たしていない安全性・完全性の 4 条件を、直すか例外とするか

## 1. 確認事項

SAC-SEC-04 と SAC-INT-05・07・08 が不合格か未確認で、初期公開の必須の条件を満たしていない。条件ごとに、直すか例外として認めるかを決める

## 2. 入力

- 条件と今の扱い: sac-security-safety と sac-integrity の「メモ / 将来課題」
- 隔離の環境の設計: PJR-MTKX（実機の試しが残る）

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
