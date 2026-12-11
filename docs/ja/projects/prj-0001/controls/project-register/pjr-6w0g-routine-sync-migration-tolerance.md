---
specdojo:
  id: prj-0001:pjr-6w0g-routine-sync-migration-tolerance
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-11T22:39:12Z"
  due_on: "2026-12-12"
  completed_at: "2026-12-11T23:58:59Z"
  conclusion: branch-merge は routine の範囲の衝突を routine の版で解き、branch-guard は routine のブランチを初めて取り込む前の commit の routine の記録を違反にしない（cli 991a3ae、未 push）。prj-0001 の guard と merge が通った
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

| No  | 作業                                                                      | 担当                  | 状態 | メモ                                                                                                                                                                                                                          |
| --- | ------------------------------------------------------------------------- | --------------------- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | branch-merge で routine の範囲の衝突を routine の版で解く                 | executor              | done | `cli:src/shared/register-merge.ts` の `resolveRoutineConflicts`                                                                                                                                                               |
| 2   | branch-guard の範囲の検査で移行の前の commit を外し、結合テストで確かめる | executor              | done | `routineIntakeDetector` と `cli:tests/src/register/register-routine-migration.integration.test.ts`                                                                                                                            |
| 3   | リファレンスと CHANGELOG を書く                                           | executor              | done | command-reference の branch-merge・branch-guard の段落と `[Unreleased]` の不具合修正                                                                                                                                          |
| 4   | cli の develop へ取り込み、prj-0001 で merge と guard を確かめる          | specdojo-orchestrator | done | 差分（境目は履歴で判定・routine の範囲の衝突だけを routine の版で解く）と結合テスト 2 件を確かめ、cli の develop へ 991a3ae で取り込んだ（未 push）。prj-0001 で branch-guard --range 306dada8..HEAD と branch-merge が通った |

## 5. 対応結果

- `register branch-merge`: routine のブランチの merge が衝突し、衝突したファイルがすべて routine の範囲なら、routine のブランチの版（routine 側で消していれば削除）で解き、merge の commit を作って取り込みを終える。解いたファイルは `Resolved conflicts with the <sync-branch> version ...` の行に出す。register・exec-events の衝突と範囲の外の衝突は従来どおり中止して止まる。衝突のない merge が pre-commit hook を通らないのに合わせ、解いた merge の commit も `--no-verify` で作る（prettier の `stage_fixed` が routine の版を書き換えると、guard が直接の変更と見なすため）。
- `register branch-guard --range`: commit ごとに、その履歴に routine のブランチの取り込みの merge を含むかで境目を決めた。含まない commit（初めての取り込みより前に統合ブランチへ入った commit）は、routine の範囲のファイルを違反にしない。register・exec-events の範囲は従来どおり検査する。
- 境目の決め方の理由: 時刻では、routine のブランチが最初の記録を受け取った後に手で commit した記録（実例の ffa84fa2）を移行の前と判定できない。履歴なら、取り込みの merge より前の commit は時刻に関係なく外れ、取り込みの merge を祖先に持つ commit だけが検査される。取り込みの merge は、2 つ目以降の親が routine のブランチ自身の commit で、かつ 1 つ目の親の祖先でない merge とした。routine のブランチ自身の commit は、routine の ref の first-parent の連なりのうち、検査する commit 自身の first-parent の連なりに合流する点（ブランチを作った元）より上とした。合流点より下を外すのは、feature へ develop を取り込んだ merge を取り込みと誤認しないためである。取り込みの merge 自身は検査の対象のままで、内容が routine のブランチの版と一致するため通る。
- 取り込みがまだ一度も無い間は、range の検査は routine の範囲を見ない（完了条件の「初めて取り込まれるより前」のとおり）。その間の新しい直接の変更は、`--staged` の pre-commit の検査が従来どおり止める。
- 結合テスト `cli:tests/src/register/register-routine-migration.integration.test.ts`（手元の bare リポジトリを remote にする）を足した。routine の最初の記録の前と後に develop へ手で commit した記録がある状態で、取り込みの前の guard、`branch-merge`（add/add を routine の版で解き、解いたファイルを出力）、移行の前からの範囲の guard が通り、取り込みの後の直接の commit だけが違反になることを確かめた。register の範囲の衝突が従来どおり止まることも確かめた。
- 成果物: `cli:src/shared/register-merge.ts`、`cli:src/register/branch-commands.ts`、`cli:tests/src/register/register-routine-migration.integration.test.ts`、`cli:docs/ja/specdojo/references/command-reference.md`、`cli:CHANGELOG.md`。
- 残課題: 作業内容の 4（cli の develop への取り込みと、prj-0001 での `register branch-merge`・`register branch-guard --range 306dada8..HEAD` の確認）はオーケストレーターが行う。

## 6. 関連ドキュメント

- [[prj-0001:pjr-16ny-routine-sync-migration-conflict]]（決定の元）
- [[specdojo:command-reference]]（`register branch-merge`・`register branch-guard` の節）
