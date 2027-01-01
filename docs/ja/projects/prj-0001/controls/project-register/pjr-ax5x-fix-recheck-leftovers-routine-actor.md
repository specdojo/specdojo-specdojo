---
specdojo:
  id: prj-0001:pjr-ax5x-fix-recheck-leftovers-routine-actor
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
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

- `bps-routine-required` のトリガーと開始点に「実行サイクルから、参照できない対象 Job が返された」場合があり、どの段から直す流れに入るかが書いてある。`cdfd-routine` の `P-05-01`・`cdfd-uc-routine` の「例外時の戻り」と合う。
- `br-actor-assignment` に、register の再開で前回の担当の記録が無い場合と、直接指定の in-place 実行に適用する規則と判定例がある。根拠の `src/` のファイルが対応結果に書いてある。調べて規則が一意に決まらない点は、決めずに未決として残してある。
- `br-actor-assignment` の `R-03`・`R-07`・`R-08` を `src/` と照らした結果（合う・違って直した）が対応結果にある。
- 判定例は、規則から一意に導ける。
- D-01〜D-14 に当たる未決は、決めずに残してある。対象の文書の `status` は変えていない。
- `catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ |
| --- | ---------------------------------- | ---- | ---- | ---- |
| 1   | 定期実行の定義に戻りの受け口を足す | DEV  | open | -    |
| 2   | 担当の割当の規則を実装で調べて足す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
