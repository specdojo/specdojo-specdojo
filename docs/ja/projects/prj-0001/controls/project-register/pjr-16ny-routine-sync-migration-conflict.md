---
specdojo:
  id: prj-0001:pjr-16ny-routine-sync-migration-conflict
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: high
  owner: indie
  registered_at: "2026-12-11T22:19:23Z"
  due_on: "2026-12-12"
  derived_from:
    - PJR-XZZM
---

# PJR-16NY routine の同期への移行で、手で commit した routine の記録が branch-merge と branch-guard を止める件をどう解くか

## 1. 確認事項

XZZM の取り込みの後、develop に手で commit した routine の記録（8ef46433・ffa84fa2）が sync/routine と add/add で衝突し、guard の範囲の検査も通らない。cli で直す（A）・履歴から外す（B）・今回だけ手で解く（C）を決める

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
