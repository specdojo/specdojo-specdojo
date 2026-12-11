---
specdojo:
  id: prj-0001:pjr-xzzm-routine-sync-branch-lease
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-11T14:37:51Z"
  due_on: "2026-12-12"
  commit_type: feat
  commit_scope: routine
---

# PJR-XZZM routine の記録を sync/routine へ記帳し、同じブランチで実行を取り合って複数のマシンでの二重起動を防ぐ

## 1. 概要

cron の routine の記録（報告・job の実行記録・watch の記録）が作業ツリーに残り続けるため、3 つ目の同期の種類 routine を足して専用ブランチへ記帳する。同じブランチへの fast-forward の push で実行枠を取り合い、複数のマシンで同じ回を二重に実行しない

## 2. 入力

- 利用者の判断（2026-12-11）: 次のリリース（0.16.0）の前に入れる。routine を複数のマシンで起動しないよう、sync/routine で制御する
- 今の同期の種類は register と exec-events（cli:src/shared/specdojo-config.ts の `SYNC_BRANCH_KINDS`）。develop への取り込みは register branch-merge
- 2026-12-08〜12-10 の routine の記録 97 ファイルが commit されずに残っていた（オーケストレーターが 8ef46433 でまとめて commit した）
- watch の生の記録（events・diagnoses）も、今は routine の記録として同じブランチに置く。残すかどうかの見直しは別の項目にする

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
