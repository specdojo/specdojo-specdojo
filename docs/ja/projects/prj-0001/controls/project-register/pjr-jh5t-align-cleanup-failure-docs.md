---
specdojo:
  id: prj-0001:pjr-jh5t-align-cleanup-failure-docs
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-01T15:59:12Z"
  completed_at: "2027-01-01T16:12:31Z"
  conclusion: 作業場所の片付けと枝の削除の失敗を分けて書き、実装に合わせた。帳票仕様の古い記述も直した
  derived_from:
    - PJR-GVF5
  depends_on:
    - PJR-GVF5
---

# PJR-JH5T 作業場所の片付けに失敗したときの扱いの記述を、実装に合わせる

## 1. 概要

bps-parallel-main-promotion の E-01 と bps-task-judgment-integration の S-06 は「完了を取り消さず警告」と書くが、実装は schedule と登録項目で扱いが違う。帳票仕様の週報の定期実行の記述も古い

## 2. 入力

- PJR-GVF5 の対応結果の「残課題」の 3 つ目と 4 つ目
- schedule で統合だけをやり直す再開が検査を流し直さない件（同じ「残課題」の 2 つ目）は indie が決めるので変えない

## 3. 完了条件

- `bps-parallel-main-promotion` の `E-01` と `bps-task-judgment-integration` の `S-06` が、作業場所の片付けの失敗（schedule と登録項目）と、枝の削除の失敗を分けて書き、`src/` の実装と合う。根拠のファイルが対応結果にある。
- 同じことを書いているほかの文書（CDFD・業務受入条件・状態定義）も合っている。変えた文書と、読んで変えなかった文書が対応結果にある。
- `bds-progress-report` の、削除済みの `rtn-weekly-report` があるように書いた 3 か所が直っている。
- 対象の文書の `status` は変えていない。`catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                       |
| --- | ------------------------------------ | ---- | ---- | ---------------------------------------------------------- |
| 1   | 片付けの失敗の扱いを実装で調べて直す | DEV  | done | 業務プロセス仕様 2 件を直し、ステータス定義 1 件をそろえた |
| 2   | 帳票仕様の古い記述を直す             | DEV  | done | 3 か所を直し、同じことを書く索引と業務受入条件もそろえた   |

## 5. 対応結果

作業場所の片付けの失敗と枝の削除の失敗を分けて書き、`src/` の実装に合わせた。帳票仕様の 3 か所も直した。対象の文書の `status` は変えていない。

### 5.1. 実装で確かめた扱い

どの場合も、成果の統合は取り消さない。

| 失敗したもの           | 実行の種類            | 実装の扱い                                                                             | 根拠（`cli` リポジトリ）                                                                                    |
| ---------------------- | --------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| 作業場所の片付け       | schedule              | 中断を記録して失敗で終える。再開は統合を繰り返さず、片付けと完了の記録だけを行う       | `src/exec/run/schedule-task.ts` の `blockIntegration`、`src/exec/run/schedule-integrate.ts`                 |
| 作業場所の片付け       | 登録項目              | 審査待ちのまま失敗で終える。統合後のレビューは始めない。再開は審査待ちを記録し直さない | `src/exec/run/register-finalize.ts` の `blockedInReview`・`deferCleanup`、`src/exec/run/register-resume.ts` |
| 枝の削除だけ           | schedule と登録項目   | 警告を出して成功として続ける。schedule は完了を記録し、登録項目は審査待ちから進む      | `src/exec/worktree-ops-lifecycle.ts` の `WorktreeRemovedBranchDeletionError` と上の 2 ファイル              |
| プロダクト側の枝の削除 | schedule と登録項目   | 作業場所の片付けの失敗と同じ                                                           | `src/exec/task-repos.ts` の `removeProductWorktrees`                                                        |
| 枝の削除（人の要求）   | `exec worktree prune` | 最初の失敗でエラーにし、残りの枝へ進まない                                             | `src/exec/worktree-ops-lifecycle.ts` の `pruneOrphanedExecBranches`                                         |
| どちらか               | job                   | 区別せずエラーで終える。job run の結果は変えない                                       | `src/exec/run/job.ts`                                                                                       |

### 5.2. 変えた文書

| 文書                              | 直した所                                                        | 内容                                                                                 |
| --------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| [[bps-parallel-main-promotion]]   | 概要の終了点、例外（`E-01` と表の後）、受入観点                 | 失敗したものと実行の種類ごとの扱いを表にした。作業場所の片付けの失敗の観点を足した   |
| [[bps-task-judgment-integration]] | 処理（`S-05`・`S-06` と表の後）、受入観点                       | 「片付けの失敗は警告」を、作業場所と枝に分けて書き直した                             |
| [[stsd-task-execution]]           | 通常系の遷移（`T-06`）                                          | 隔離実行の完了は作業場所の片付けの後で、枝の削除だけの失敗では完了を記録すると足した |
| [[bds-progress-report]]           | 出力の時期と契機（2 か所）、メモ / 将来課題の「定期起動の有無」 | `rtn-weekly-report` の定義は削除済みで、今は手動で起動すると直した                   |
| [[bds-index]]                     | 出力物の一覧（週次進捗報告）                                    | 出力の時期を、要求を受けて作るものに直した                                           |
| [[bac-reporting]]                 | メモ / 将来課題（定期起動）                                     | 帳票仕様が削除前のままという記述を、直したので外した                                 |

`rtn-weekly-report` の定義の削除は、プロジェクトのリポジトリの commit `ada32c755`（2026-12-30）で確かめた。

### 5.3. 読んで変えなかった文書

全文を読んだものと、片付け・統合・状態の遷移に関わる箇所だけを読んだものがある。

| 文書                                                                   | 読んだ範囲           | 変えなかった理由                                                                           |
| ---------------------------------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------ |
| [[bps-parallel-sync-integration]]                                      | 処理から後と該当箇所 | 統合の後の停止で成果を残し、後の処理だけを再開すると書いてあり、実装に合う                 |
| [[br-execution-result-judgment]]                                       | 全文                 | 統合より前の判定だけを扱う                                                                 |
| [[cdfd-exec-cycle]]                                                    | 該当箇所             | 作業場所の片付けを個別に定めていない。`E-07-06` は統合できない場合だけを扱う               |
| [[bac-multi-project]]、[[bac-task-execution]]                          | 該当箇所             | 片付けの失敗の扱いを書いていない。`BAC-05` の統合後の再開は実装に合う                      |
| [[stsd-register-entry]]、[[stsd-job-run]]                              | 該当箇所             | 片付けの失敗で変わる遷移を書いておらず、登録項目が審査待ちのままという実装とも食い違わない |
| [[sf-task-execution]]、[[sysd-critical-flows]]、[[sysd-job-execution]] | 該当箇所             | 片付けの失敗を警告とする記述がない                                                         |
| [[specdojo:exec-worktree-guide]]                                       | 該当箇所             | 枝の削除の失敗を警告とし、作業場所の失敗と分けていて実装に合う                             |

### 5.4. 残課題

- [[bds-progress-report]] の「Job の定義への反映」の行は、`job-weekly-report` に agent の指名と統合前の review が無いと書くが、今の定義にはどちらもある。完了条件の 3 か所ではないので直していない。
- [[prj-0001:pjr-3tmc-weekly-report-enable-routine|PJR-3TMC]] は、`rtn-weekly-report` が無効のまま残っている前提である。定期起動を再び設けるかを PM が決め、個票を更新するか取りやめる必要がある。
- [[specdojo:exec-operation-guide]] の「統合段だけの再開」は、merge 済みの場合の登録項目の完了の記録を `register review` と書くが、実装は審査待ちを記録し直さない。ガイドは対象の外なので直していない。
- schedule で統合だけをやり直す再開が検査を流し直さない件は、入力のとおり変えていない。
- `catalog validate` と lint の結果は親の検証で確かめる。

## 6. 関連ドキュメント

- 起票の元: [[prj-0001:pjr-gvf5-fix-fable-findings-business-flow-4|PJR-GVF5]]
- 直した文書: [[bps-parallel-main-promotion]]、[[bps-task-judgment-integration]]、[[stsd-task-execution]]、[[bds-progress-report]]、[[bds-index]]、[[bac-reporting]]
- 残課題の追跡先: [[prj-0001:pjr-3tmc-weekly-report-enable-routine|PJR-3TMC]]
