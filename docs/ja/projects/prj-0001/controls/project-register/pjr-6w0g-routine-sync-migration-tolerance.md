---
specdojo:
  id: prj-0001:pjr-6w0g-routine-sync-migration-tolerance
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-11T22:39:12Z"
  due_on: "2026-12-12"
  derived_from:
    - PJR-16NY
---

# PJR-6W0G routine の同期への移行の前に統合ブランチへ commit した routine の記録で、branch-merge と branch-guard が止まらないようにする

## 1. 概要

sync/routine を使い始める前に develop へ commit した routine の記録が、branch-merge の add/add の衝突と branch-guard --range の失敗を起こす。移行の前の commit を guard から外し、routine の範囲の衝突を routine のブランチの版で解く（16NY の A）

## 2. 入力

- 利用者の決定（2026-12-12）: 16NY の A。cli で直し、specdojo 0.16.0 のリリースの前に入れる。履歴は書き換えない。
- 実例: prj-0001 の develop の 8ef46433・ffa84fa2（routine の記録の手の commit）。ffa84fa2 は routine のブランチの最初の記帳より後に作られたため、時刻だけでは移行の前と判定できない。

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
