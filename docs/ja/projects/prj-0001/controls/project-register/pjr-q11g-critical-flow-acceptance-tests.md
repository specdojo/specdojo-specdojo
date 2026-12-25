---
specdojo:
  id: prj-0001:pjr-q11g-critical-flow-acceptance-tests
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T15:24:08Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T18:58:52Z"
  conclusion: 重要フローの受入条件（競合の後の再開・同時の claim・同時の再開）を直接確かめる統合テスト 5 件を足した（cli の feature/night-1226-code）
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

| No  | 作業                                         | 担当 | 状態 | メモ                                                              |
| --- | -------------------------------------------- | ---- | ---- | ----------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | AC-03 は既存のテストで足りると確かめた                            |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 統合テストを 2 ファイル足した。公開文書に影響する動きの変更はない |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 追加したテストを単独で 3 回続けて通し、対応結果にまとめた         |

## 5. 対応結果

受入条件を満たすかは判断していない。`src`、`CHANGELOG.md`、保護された設定は変えていない。

### 5.1. 穴ごとの対応

| AC    | 対応 | テスト                                                                                                                                                               | 確かめている内容                                                                                                                                                                                                                                         |
| ----- | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AC-02 | 追加 | `cli:tests/src/exec/register-resume-merge-conflict.integration.test.ts`（1 件）                                                                                      | 同じファイルの内容の競合で統合が止まり、成果が worktree と exec branch に残る。解消前の `--resume` は競合したファイルを示して断り、成果を変えない。人が worktree で解消して commit した後の `--resume` は、executor と reporter を動かし直さずに統合する |
| AC-03 | 既存 | `cli:tests/src/exec/register-pipeline-e2e-recovery.integration.test.ts` の releases resumed register bookkeeping when the app1 / app2 / project merge failed（3 件） | 失敗した位置ごとに `pipeline-state.json` の記録を確かめる。失敗したリポジトリは `failed`、それより前は `merged`、後は `pending` になる。全 worktree が残り、再開は統合済みのものを merge し直さない                                                      |
| AC-03 | 既存 | `cli:tests/src/exec/task-repos.integration.test.ts` の does not merge an earlier product when a later repository fails preflight                                     | 後のリポジトリの競合が事前の検査で分かったときは、どのリポジトリも統合しない                                                                                                                                                                             |
| AC-04 | 追加 | `cli:tests/src/exec/concurrent-claims.integration.test.ts` の lets exactly one of the simultaneous claims of the same task through                                   | 3 プロセスが同じ task を同時に claim し、1 つだけ成功する。残りは `task already doing` で断られ、claim の event は 1 件だけ残る                                                                                                                          |
| AC-04 | 追加 | 同じファイルの gives the last run slot to exactly one of the simultaneous joining runs                                                                               | 残り 1 つの run の枠を 4 プロセスが同時に取りに行き、1 つだけ取れる                                                                                                                                                                                      |
| AC-04 | 既存 | `cli:tests/src/exec/run/worker-pool.test.ts` の fills a freed slot as soon as one task completes                                                                     | 1 run の中の枠（`--parallel`）が埋まっている間は、次の task を始めない                                                                                                                                                                                   |
| AC-04 | 既存 | `cli:tests/src/register/multi-developer.integration.test.ts` の refuses the later concurrent claim through exec-events and keeps the winner remotely                 | 別の clone からの競合する claim は、先に公開した 1 つだけが残る                                                                                                                                                                                          |
| AC-05 | 追加 | `cli:tests/src/exec/concurrent-claims.integration.test.ts` の resumes a due task once for simultaneous resumes（2 件）                                               | `exec resume --due` を 2 プロセスで同時に流し、再開は 1 回だけ動く。もう一方は対象なしで正常に終わる。run のロックを待つ場合と、親の run のロックを共有して scheduler lock だけで競う場合の両方を見る                                                    |

### 5.2. 検証

- 追加した 2 ファイルを、それぞれ単独で 3 回続けて流し、すべて通った（1 回あたり 6〜8 秒と 14〜16 秒）。
- 競合は待ち時間で作らず、全プロセスの準備がそろってからロックを放す。期待する結果は、どのプロセスが先に進んでも同じ。
- scheduler lock を一時的にプロセスごとに分けると、claim のテストと、親のロックを共有する再開のテストが失敗した。確かめた後、`src` は元へ戻した。

### 5.3. 受入条件と実際の動きの違い

sysd-critical-flows の AC-03 は register の再採番を扱い、V-03 は「途中失敗の部分適用なし」を求める。PJR-Y2X4 が挙げた穴もこちらで、この個票の AC-03（複数リポジトリの統合）とは対象が違う。再採番の動きも確かめたところ、書き込みの途中で失敗すると部分適用が残った。完了条件に従い、テストは足していない。

再現の手順:

1. PJR-0137 の個票とイベントを置き、その個票を wikilink で参照する文書を別のディレクトリに置く。
2. 参照する文書のディレクトリを書き込み不可（`chmod 555`）にする。
3. `renumberPjrItem` で PJR-0137 を PJR-0140 へ再採番する。`EACCES` で失敗する。
4. PJR-0137 と PJR-0140 の個票が両方残り、イベントと参照は PJR-0137 のままになる。
5. 書き込み不可を解いて同じ再採番をやり直すと、`Target ID already exists: PJR-0140` で断られる。新しい個票を手で消すまで再開できない。

`cli:src/register/renumber.ts` が、計画した書き込みを 1 件ずつ順に適用し、失敗しても戻さないことによる。`retopicPjrItem` も同じ書き方だが、再現は確かめていない。

### 5.4. 残課題

- 再採番の部分適用を直すか、制約として受け入れるかを ARC と PO が判断する。
- sysd-critical-flows の「検証への引渡し」の V-02・V-04・V-05 に、追加したテストのパスを足すかを ARC が判断する。確定済みの文書のため変えていない。

### 5.5. CHANGELOG に書く事項

- なし。テストだけの追加で、利用者から見える動きは変わらない。

### 5.6. 迷った点と決めた理由

- AC-02 は `--resume` を使う register の run で確かめた。schedule の統合の失敗と再開は `pipeline-e2e-resume-integrate.integration.test.ts` が hook による拒否で確かめているが、内容の競合では確かめていない。
- 競合を解く前に、worktree に残る記帳の変更を commit する手順をテストに含めた。commit しないと `git merge` が始まらない。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-y2x4-sysd-critical-flows-conformance]]
