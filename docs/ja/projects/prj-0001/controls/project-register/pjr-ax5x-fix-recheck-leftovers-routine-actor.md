---
specdojo:
  id: prj-0001:pjr-ax5x-fix-recheck-leftovers-routine-actor
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-01T15:49:17Z"
  derived_from:
    - PJR-8WP9
  depends_on:
    - PJR-8WP9
---

# PJR-AX5X 見直しで残った 2 文書（定期実行の定義、担当の割当）を直す

## 1. 概要

bps-routine-required に実行サイクルからの戻りの受け口を足し、br-actor-assignment に、実装を調べて足りない 2 つの規則と判定例を足す

## 2. 入力

- PJR-8WP9 の N-01（bps-routine-required のトリガー）
- PJR-BDBK の「判断が要ること」の下の段落: br-actor-assignment の残る 2 点（register の再開で前回の担当の記録が無い場合、直接指定の in-place 実行に適用する規則）は、実装の調査で決まる
- PJR-BDBK が照らしていない br-actor-assignment の R-03・R-07・R-08（指名の優先順）も実装と照らす
- N-02（bac-task-completion）と、PJR-8WP9 の D-01〜D-14 は indie が決めるので、ここでは変えない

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
