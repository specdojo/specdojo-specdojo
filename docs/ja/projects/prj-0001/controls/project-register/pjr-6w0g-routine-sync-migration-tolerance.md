---
specdojo:
  id: prj-0001:pjr-6w0g-routine-sync-migration-tolerance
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

- `register branch-merge` は、routine の範囲のファイルが統合ブランチと routine のブランチの両方で変わって衝突したとき（add/add を含む）、routine のブランチの版で解いて取り込みを終える。解いたファイルを出力に出す。register・exec-events の範囲の衝突は今までどおり止まる。
- `register branch-guard --range` は、routine のブランチが初めて統合ブランチへ取り込まれるより前に統合ブランチへ入った commit の、routine の範囲のファイルを違反にしない。取り込みの後の commit の直接の変更は今までどおり違反にする。境目の決め方は executor が実装を読んで決め、理由を対応結果に書く（時刻だけには頼らない。入力の実例を参照）。
- 手元の bare リポジトリを remote にした結合テストで、移行の前に統合ブランチへ commit した routine の記録がある状態から、`branch-merge` が通り、`branch-guard --range`（移行の前からの範囲）が通ることを確かめる。取り込みの後の直接の commit は違反になることも確かめる。
- `cli:docs/ja/specdojo/references/command-reference.md` の `register branch-merge`・`branch-guard` の節と、`cli:CHANGELOG.md` の `[Unreleased]` に、移行の前の記録の扱いを書く。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。
- オーケストレーターが、取り込んだ cli で prj-0001 の `register branch-merge` と `register branch-guard --range 306dada8..HEAD` を流して通ることを確かめる。

## 4. 作業内容

| No  | 作業                                                                      | 担当                  | 状態 | メモ |
| --- | ------------------------------------------------------------------------- | --------------------- | ---- | ---- |
| 1   | branch-merge で routine の範囲の衝突を routine の版で解く                 | executor              | open | -    |
| 2   | branch-guard の範囲の検査で移行の前の commit を外し、結合テストで確かめる | executor              | open | -    |
| 3   | リファレンスと CHANGELOG を書く                                           | executor              | open | -    |
| 4   | cli の develop へ取り込み、prj-0001 で merge と guard を確かめる          | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
