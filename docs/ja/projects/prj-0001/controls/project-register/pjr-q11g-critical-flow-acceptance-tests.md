---
specdojo:
  id: prj-0001:pjr-q11g-critical-flow-acceptance-tests
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T15:24:08Z"
  due_on: "2027-01-05"
  block_reason: "executor reported incomplete: AC-02・AC-04・AC-05 を直接確かめる統合テストを 2 ファイル（5 件）足し、それぞれ単独で 3 回続けて通ることを確かめた。AC-03（複数リポジトリの統合の途中失敗）は既存のテストが確かめているため足していない。調査用の一時ファイル cli:tests/src/register/zz-repro.test.ts の削除に…"
  derived_from:
    - PJR-Y2X4
  commit_type: test
  commit_scope: exec
---

# PJR-Q11G 重要フローの受入条件を直接確かめるテストを足す

## 1. 概要

統合の競合・途中の失敗・競合する claim・同時の再開を、直接確かめるテストの穴を埋める

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- PJR-Y2X4 の調べで、受入条件 AC-02〜05 を直接確かめるテストが見つからなかった

## 3. 完了条件

- PJR-Y2X4 の対応結果にある次の穴を、1 つずつ直接確かめるテストを足してある。
  - AC-02: 統合が競合して止まったときに worktree の成果が保たれ、`--resume` で続きから統合できる。
  - AC-03: 複数のリポジトリの統合が途中で失敗したとき、どの状態で止まり、何が統合済みと記録されるか。
  - AC-04: 全体の枠を超える並列と、同じ task への競合する claim が、1 つだけ通る。
  - AC-05: 同時に期限が来た再開が、1 つだけ動く。
- 既にあるテストが同じことを確かめているものは、足さずに、テストの名前と確かめている内容を対応結果に書く。
- 受入条件と実際の動きが違うときは、テストを通すために `src` を変えない。違いを再現の手順とともに対応結果に書き、そのテストは足さない。
- テストは時刻や負荷に左右されない書き方にする。統合テストは単独で 3 回続けて通ることを確かめる。
- 受入条件を満たすかの判断はしない（ARC と PO の判断）。`CHANGELOG.md` と保護された設定は変えない。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-y2x4-sysd-critical-flows-conformance]]
