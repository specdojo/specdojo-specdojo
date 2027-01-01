---
specdojo:
  id: prj-0001:pjr-v8pm-fable-recheck-business-flow-4
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: QA
  registered_at: "2027-01-01T16:00:12Z"
  completed_at: "2027-01-01T16:28:04Z"
  conclusion: 21 文書を見直した。指摘 16 件はすべて直った。今すぐ ready にできる 15、決定の後 5、軽い直しが要る 1。人が決めることを 7 件（J-01〜J-07）にまとめた
  derived_from:
    - PJR-2F91
  depends_on:
    - PJR-GVF5
    - PJR-AX5X
    - PJR-JH5T
  read_only: true
---

# PJR-V8PM 業務の流れの 4 分野目の 13 文書と残りを、直した後に Fable で見直す

## 1. 概要

直した 13 文書と、後から直した文書が ready にできるかを、Fable が確かめ直す。文書は変えない

## 2. 入力

- 対象: PJR-E9MD の 13 文書、PJR-AX5X が直した bps-routine-required・br-actor-assignment、PJR-GVF5 が直した bps-config-change-proposal-approval、PJR-JH5T が直した文書
- 直した内容: PJR-GVF5・PJR-AX5X・PJR-JH5T の対応結果
- 人が決めること（PJR-E9MD の J-01〜J-06、PJR-8WP9 の D-01〜D-14）は indie がまだ決めていない。見直しでも決めない
- 前例と書き方: PJR-8WP9

## 3. 完了条件

- PJR-E9MD の指摘 16 件の 1 件ごとに、直った・直っていない・決定待ちのどれかと、確かめた箇所が表にある。
- PJR-GVF5 が実装と照らして直した所と、PJR-AX5X が足した規則・判定例が、`src/` の実装と合うかを書いてある。
- 直しで変わった章と、その章を参照する文書を読み、新しい誤りや食い違いの有無を書いてある。図は番号と説明の対応も見ている。
- 対象の文書の 1 つごとに、「今すぐ `ready` にできる」「決定の後に `ready` にできる（どの決定か）」「直しが要る」のどれかが表にある。
- PJR-E9MD の J-01〜J-06 と、PJR-GVF5 の残課題（schedule で統合だけをやり直す再開の検査）を、決めること・選べる案・お勧めと理由・決まると `ready` にできる文書の表にしてある。PJR-8WP9 の D-01〜D-14 と重なるものは、そう書いてある。
- 対象の文書は変えていない。

## 4. 作業内容

| No  | 作業                                       | 担当 | 状態 | メモ                                                                                                     |
| --- | ------------------------------------------ | ---- | ---- | -------------------------------------------------------------------------------------------------------- |
| 1   | 指摘が直ったかを確かめる                   | QA   | done | 16 件とも直っている。直っていない指摘は無い。D-02 と P-07 は、残る決定（J-02・J-04）を決めずに残してある |
| 2   | 新しい誤りの有無を見て、文書ごとに判定する | QA   | done | 新しい食い違いは軽い 3 件（N-01〜N-03）。21 文書は、今すぐ 15、決定の後 5、直しが要る 1                  |
| 3   | 人が決めることを表にまとめる               | QA   | done | J-01〜J-06 に、PJR-GVF5 の残課題を J-07 として足した。D-01〜D-14 と同じ論点のものは無い                  |

## 5. 対応結果

### 5.1. 実施内容

- specdojo-cli の `develop`（`27ba9ce6`）で、PJR-GVF5 の commit `a82c234c`、PJR-AX5X の commit `824138cd`、PJR-JH5T の commit `52f5ef82` が変えた 20 文書の差分を読んだ。対象は 21 文書である（PJR-E9MD の 13、PJR-AX5X の 2、PJR-GVF5 の `bps-config-change-proposal-approval`、PJR-JH5T の 5。`bps-parallel-main-promotion` は 13 に含む）。
- 全文を読み直したのは、`cdfd-deprecation`、`bps-deprecation-storage`、`bps-parallel-required`、`bps-parallel-isolation-work`、`bps-parallel-sync-integration`、`bps-parallel-main-promotion`、`br-branch-integration-direction`、`br-actor-assignment` の 8 文書である。
- 直した行とその前後だけを読んだのは、`bps-deprecation-process`（処理・例外・未決事項）、`bps-reporting-monitoring-detection`、`bps-reporting-consistency-delegation`、`bps-config-change-proposal-approval`（`S-02` と例外）、`bps-routine-required`、`bps-task-judgment-integration`、`stsd-task-execution`（`T-06`）、`bds-index`、`bds-progress-report`、`bac-reporting` である。
- 3 つの commit が変えていない `br-deprecation-route-selection`、`bps-reporting-conditional`、`br-agent-config-safety-boundary` は読み直していない。判定は PJR-E9MD を引き継いだ。`br-agent-config-safety-boundary` は、`V-01`〜`V-07` があることだけを確かめた。
- 直した章を参照する文書は、`bac-deprecation`（未決の表）、`bac-multi-project`（BAC-01〜BAC-05 の根拠・前提・期待結果）、`sf-task-execution`（予約と残った予約の要件）、`sf-execution-guard`（引いている段の番号）、`cdfd-overview`（`P-13` の行、データストアの表、図の線）、`cdfd-routine`（`P-05-01` と図の 10）を読んだ。
- 動きの根拠は、specdojo-cli の次のファイルを読んだ。`src/exec/run/change-scope.ts`（`scopeOverlap` から後）、`src/exec/run/change-scope-state.ts`（全文）、`src/exec/run/sync-intake.ts`（全文）、`src/exec/run/register-finalize.ts`（`deferCleanup` と統合済みの再開）、`src/exec/run/register-worktree.ts`（`protectResumableRegisterWorktree` と用意の前半）、`src/exec/worktree-ops-lifecycle.ts`（`removeWorktree`・`pruneOrphanedExecBranches`・`discardStaleExecWorktree`）、`src/exec/run/schedule-task.ts`（統合と片付けの部分）、`src/exec/run/schedule-integrate.ts`、`src/exec/run/in-place.ts`（`resolveInPlaceCommand`・`resolveInPlaceAgentPipeline`・`runInPlaceMode` の前半）、`src/exec/run/register-resume.ts`（再開の担当を決める 2 つの関数）、`src/deliverable/trash.ts`。`src/exec/run/lifecycle-commands.ts`、`src/shared/agent-role.ts`、`src/exec/run/register-mode.ts`、`src/exec/run/schedule-mode.ts`、`src/exec/run/schedule-prepare.ts`、`src/exec/run/job.ts` は検索で該当の行だけを確かめた。
- 確かめていない範囲がある。PJR-GVF5 が「照らしていなかった範囲」で直した所のうち、検査の枠（`ParentValidationGate`）、記述からの再開での検査の流し直し（`refreshParentValidationsForReporterResume`）、統合先を戻す処理（`src/exec/worktree-ops-merge.ts`）、`bps-parallel-isolation-work` の `E-02` の「用意の段からの再開」は、コードを読み直していない。PJR-GVF5 の結果を引き継いだ。実際に run を動かす確かめはしていない。
- J-01〜J-06、D-01〜D-14、PJR-GVF5 の残課題は決めていない。完了条件についての仮説は置いていない。

### 5.2. 指摘 16 件の結果

16 件とも直っている。直っていない指摘、決定待ちのまま手が付いていない指摘は無い。D-02 と P-07 は、指摘の点は直り、残る決定（J-02、J-04）は決めずに残してある。

| ID   | 結果   | 確かめた箇所                                                                                                                                                                                                                                                                                                                      |
| ---- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D-01 | 直った | `bps-deprecation-storage` の前提条件・`S-02`・`E-04`・受入観点（別リポジトリと同じリポジトリに分かれた）。`src/deliverable/trash.ts` の `resolveTrashDestination`（宣言したリポジトリの文書はエラー）、`cdfd-deprecation` の `E-13-05`、ID・ファイル命名標準の「`trash` ディレクトリへの移動」と合う                              |
| D-02 | 直った | `bps-deprecation-process` の未決事項の 1 行目が、残る差（影響分析と追従の管理の担当）だけになり、承認者は一致していると書いている。どちらに合わせるかは J-02 のまま                                                                                                                                                               |
| D-03 | 直った | 同書の未決事項の 2 行目が、`sf-index` の `SF-DEPR-01` の行と、機能一覧の後の文を指している。`Q-03` への参照は残っていない                                                                                                                                                                                                         |
| D-04 | 直った | `cdfd-deprecation` の適用範囲・データストア（登録簿）・図の 4・9・14・入出力の表。2 つの BPS の入力・出力の正本（登録簿）と合う                                                                                                                                                                                                   |
| D-05 | 直った | `cdfd-deprecation` の図の説明と、`cdfd-schedule` への委譲の行（移動の後の索引と表示の再生成）。`bps-deprecation-storage` の `S-04` と合う                                                                                                                                                                                         |
| P-01 | 直った | `bps-parallel-required` の入力・`S-04` と表の後の文・`E-02`・受入観点「止まった先行の予約」の 2 行。`src/exec/run/change-scope.ts` の `remainingOverlap`（持ち主が終わっていれば未統合の変更のファイルで比べ、調べられなければ予約の全体）と、`src/exec/run/change-scope-state.ts` の `remainingChanges` と合う                   |
| P-02 | 直った | 同書の表の後の文（予約が外れる 4 つ目）と `E-02` の処置。`ChangeScopeGate.release`（計画から外れたか何も残していない予約だけ、実行中は断る、作業場所と枝は消さない）、`blockedMessage`、`src/shared/agent-role.ts`（agent は `--release-scope` を使えない）と合う                                                                 |
| P-03 | 直った | 同書の古い予約の条件と受入観点「古い予約の回収」「枝が残る予約」。`releaseAbandoned`、`ownerState`・`taskWork`、終端の判定を渡すのが `src/exec/run/register-mode.ts` だけであることと合う。`bps-parallel-main-promotion` の `S-05` は条件を書かず参照にしている                                                                   |
| P-04 | 直った | 同書の `S-03`・`S-05`・受入観点「調べるだけの項目」。`readOnlyChangeScope` と `scopeOverlap`（どちらかが調べるだけなら重ならない）と合う                                                                                                                                                                                          |
| P-05 | 直った | `bps-parallel-sync-integration` の終了点・`S-05`・表の後の取り込みの時点・出力・`E-04` の到達点の表・受入観点。`DeferredSyncIntake`、`src/exec/run/register-finalize.ts` の `deferCleanup`（統合後のレビューが無ければ見送る）、`src/exec/run/register-mode.ts` の実行の終わりの取り込み、schedule の次の回の始めの取り込みと合う |
| P-06 | 直った | `bps-parallel-main-promotion` の終了点・`T-02`・入力・`S-02` と表の後の文・`E-02`・受入観点の 2 行。取り込みが止まったときの案内（取り込みだけをやり直す）は `DeferredSyncIntake.flush` の文と合う                                                                                                                                |
| P-07 | 直った | `br-branch-integration-direction` の入力（同期の構成）・`R-04`・`R-05`・判定例 4・5。2 つの BPS の「同期先を使わない場合」と合う。`U-01` は枝の間の方向だけになり、未決のまま残っている（J-04）                                                                                                                                   |
| P-08 | 直った | `bps-parallel-isolation-work` の入力・`S-01` と表の後の文・`E-01`・受入観点の 2 行、`bps-parallel-main-promotion` の `S-04`。`protectResumableRegisterWorktree`（再開できれば断る）、`discardStaleExecWorktree`（全リポジトリを退避してから消す）、作り直しの明示では退避しないことと合う                                         |
| R-01 | 直った | `bps-reporting-monitoring-detection` のトリガーの後の文と、復元の根拠。プロジェクトリポジトリの `routines/` に `rtn-weekly-report.yaml` は無く、`jobs/job-weekly-report.yaml` はある                                                                                                                                              |
| R-02 | 直った | `bps-reporting-consistency-delegation` の復元の根拠が「週報の定期実行の定義は無く」になっている                                                                                                                                                                                                                                   |
| S-01 | 直った | `bps-config-change-proposal-approval` の `S-02` が、`br-agent-config-safety-boundary` の `V-01`〜`V-07` を指している。7 つとも同書の判定規則にある                                                                                                                                                                                |

### 5.3. 実装と照らして直した所・足した規則が `src/` と合うか

合わない所は見つからなかった。どれもコードの読みによる。

| 直した所・足した規則                                                                                                                  | 合うか                   | 確かめたこと                                                                                                                                                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bps-parallel-sync-integration` の `S-03`・`E-02`（状態と主体の照合は schedule だけ。主体が替わっていれば現在の主体で中断を記録する） | 合う                     | `src/exec/run/schedule-task.ts` は、統合の前に `readCompletionPreflight` を呼び、着手の主体が替わっていたときだけ、その主体で中断を記録する。`src/exec/run/register-finalize.ts` にこの照合は無い                                                                                       |
| 同書の `S-04`（登録項目は個票と審査待ちへの遷移を先に転送し、schedule の完了は片付けの後に記録する）                                  | 合う                     | `src/exec/run/schedule-task.ts` は、作業場所の片付けの後に完了を記録する。登録項目の側は、`src/exec/run/register-finalize.ts` の冒頭の説明（作業場所の側で審査待ちにしてから統合する）まで確かめた                                                                                      |
| 同書の未決事項に足した行（schedule の統合だけの再開は、統合先を取り込むが検査を流し直さない）                                         | 合う                     | `src/exec/run/schedule-integrate.ts` の `commitTaskWorktrees` は、統合だけの再開で統合先を作業場所へ取り込んでから commit する。親の検証を流し直す呼び出しは、翻訳元の版の計算し直しの場合だけにある                                                                                    |
| `bps-parallel-isolation-work` の `S-02` と表の後の文（用意は統合と同じ順番に並ぶ）                                                    | 合う                     | `src/exec/run/register-worktree.ts` は、用意をまとめて同じ順番待ちの中で行う                                                                                                                                                                                                            |
| `bps-parallel-main-promotion` の `E-01` の表、`bps-task-judgment-integration` の `S-05`・`S-06`、`stsd-task-execution` の `T-06`      | 合う                     | 作業場所を片付けられないと、schedule は中断を記録して失敗で終え、登録項目は審査待ちのまま失敗で終えて統合後のレビューを始めない。枝だけを消せないときは警告を出して続ける。プロダクトリポジトリの枝は作業場所の片付けの中で先に消す。人の要求による枝の削除は、最初の失敗でエラーにする |
| `br-actor-assignment` の `R-07` の再開の表、`E-11`、例 22〜26                                                                         | 合う                     | `resolveRegisterResumeExecutor`・`resolveRegisterResumeReporter` は、段の指定、前回の記録の順に採り、どちらも無ければ失敗する。統合の再開は、記録担当の記録、実行担当の記録の順に実行者を採る。`src/exec/run/register-mode.ts` は、再開では難易度別の指定を当てはめない                 |
| 同書の `R-10`、`E-12`、例 27〜31                                                                                                      | 合う                     | `runInPlaceMode` は、成果物の指定では mode を `edit` とし、実行計画の指定では計画の mode だけを持つタスクを組み立てる。`resolveInPlaceAgentPipeline` は、段の指名があれば 2 段にし、`--by` との併用、`task_id` の無い計画への段の指名、段を持つ担当の `--by` を断る                     |
| 同書の `R-03` の job の 2 つの箇条書き、例 32〜34                                                                                     | 合う                     | `src/exec/run/job.ts` は、`--by` が無く実行担当と記録担当の両方が定まるときだけ 2 段にする。単一の場合は段の指名を外して担当を決める。統合前に review する job の子の起動には、`--by` と `--reporter-by` だけを渡す                                                                     |
| 同書の `R-06` の起動コマンドを組み立てられない候補の扱い、`R-08` の `--reporter-by` の禁止（例 35〜37）                               | 引き継いだ               | `src/exec/run/register-core.ts` と `src/job/definition.ts` は読み直していない。PJR-AX5X の確認のままである                                                                                                                                                                              |
| `bps-routine-required` の `T-02`                                                                                                      | 合う（文書どうしの対応） | `cdfd-routine` の `P-05-01` の起動条件・図の 10・入出力の表・委譲の行と合う。実装に当たる処理は無く、人が定義を直す流れである                                                                                                                                                           |

判定例 22〜37 は、`R-03`・`R-06`・`R-07`・`R-08`・`R-10` と名簿の表から一意に導ける。例 28 と例 30 が `E-05` になるのは、名簿に段の指定がない agent と、mode が `review` の実行担当がいないためで、`R-05` の 2 と 5 から導ける。

### 5.4. 直した章と、それを参照する文書で見つけたこと

重い食い違いは無い。軽い食い違いが 3 件ある。ここでは直していない。

| ID   | 文書                            | 章                                         | 何が食い違うか                                                                                                                                                                                                                                                           | 根拠                                                                                                                                       | 直し方                                                                                                                      | 重さ |
| ---- | ------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- | ---- |
| N-01 | `bds-progress-report`           | メモ / 将来課題の「上位の索引」            | 「`bds-index` は未作成」と書くが、`bds-index` はあり、出力物の一覧に週次進捗報告を挙げて本書を詳細の正本としている。PJR-JH5T はこの表の別の行を直したが、この行は前のままである                                                                                          | `bds-index` の「出力物の一覧」                                                                                                             | 行を、索引は作成済みであることと、`part_of` をつなぐかどうかに書き直す。`ready` の文書なので、直すかどうかは indie が決める | 軽い |
| N-02 | `bds-progress-report`           | メモ / 将来課題の「Job の定義への反映」    | 今の `job-weekly-report` に、agent の指名・統合前の review・記録が読めないときに未完了とする指示・登録簿の件数の置き場所が「ない」と書くが、今の定義には 4 つともある。PJR-JH5T が残課題に挙げた点で、実物で確かめた                                                     | プロジェクトリポジトリの `docs/ja/projects/prj-0001/jobs/job-weekly-report.yaml`（`task.agent`・`task.review`・`task.description` の指示） | 行を、定義へ反映済みであることと、残る確認（過ぎた週で 1 回流す）だけに書き直す。PJR-9QKS の状態と合わせる                  | 軽い |
| N-03 | `bps-parallel-sync-integration` | トリガーの後の文（`T-02`）、例外（`E-03`） | 統合先の変更を作業場所へ取り込んだ場合は成果検証からやり直すと書くが、schedule のタスクの統合だけの再開は流し直さない。PJR-GVF5 はこの差を未決事項に足したが、`T-02` と `E-03` の本文は未決事項を指していない。本文だけを読むと、schedule でも検査がやり直されると読める | 同書の未決事項の 2 行目、`src/exec/run/schedule-integrate.ts`                                                                              | J-07 を決める。決めずに `ready` にするなら、`T-02` と `E-03` の該当の文に「schedule のタスクでの扱いは未決事項」と足す      | 軽い |

指摘に数えていない点は次のとおり。

- 図の番号と説明の対応: 図を変えたのは `cdfd-deprecation` だけである。線の番号は 1〜14 の順に並び、図の説明（1〜5 で終える場合、6 を省く場合）、入出力の表（`P-13-01` の出力に 4、`P-13-02` の入力に 9、出力に 14）、データストアの表（登録簿）と合う。ほかの直した文書に図は無い。
- `cdfd-overview` の図は、`P-13` と登録簿の間の線を持たない。データストアの表には登録簿があり、`cdfd-deprecation` の「全体概要のデータストアから、読み書きする行だけを示す」という文は成り立つ。要約の図として読めるので、食い違いにはしていない。J-02 を案 A で決めて `cdfd-overview` を直すときに、線を足すかを一緒に決めるとよい。
- `bac-deprecation`・`bac-multi-project`・`bac-reporting` の直した行は、直した後の BPS と合う。`bac-multi-project` の BAC-01〜BAC-04 と、`sf-task-execution` の予約の要件（4 と V-19）は、変えていないが、直した後の BPS と食い違わない。`sf-execution-guard` が引く段の番号（`S-03`・`S-04`・`S-06`・`T-03`）は、今の `bps-task-judgment-integration` にある。
- `br-actor-assignment` と `bps-routine-required` に足した規則・例外は、番号を後ろに足しただけで、前からある番号は変わっていない。
- PJR-JH5T の残課題のうち、PJR-3TMC が削除済みの定義を前提にしている点と、exec 運用ガイドの「統合段だけの再開」の記述は、対象の外なので見ていない。
- `sysd-job-execution` は、routine から起動する例として `rtn-weekly-report` の定義を載せている。書き方の例で、定義があるとは書いていない。

### 5.5. 文書ごとの判定

今すぐ `ready` にできる 15、決定の後に `ready` にできる 5、直しが要る 1。「今すぐ」は、残る未決の印に当面の扱いがあり、決定を待たなくてよいという意味である（PJR-8WP9 と同じ）。

| 文書                                   | 判定                                                      | 理由                                                                                                                                                                                                                                        |
| -------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cdfd-deprecation`                     | 今すぐ `ready` にできる                                   | D-04・D-05 が直り、図と説明と表が合う。未決の 2 行は今の実装の動きを本文に書いてある。1 行目（J-01）の決定時期は `stsd-deliverable` の確定前で、同書はまだ `draft` である。J-02 を案 A で決めたら `P-13-01` の主な担当を直す                |
| `bps-deprecation-process`              | 今すぐ `ready` にできる                                   | D-02・D-03 が直った。未決の 2 行に当面の扱いがある                                                                                                                                                                                          |
| `bps-deprecation-storage`              | 決定の後（J-01）                                          | D-01 は直った。`E-03` と受入観点「非推奨でない文書」が、実装・CDFD・STSD と逆のまま残る                                                                                                                                                     |
| `br-deprecation-route-selection`       | 決定の後（J-03）                                          | 変わっていない。同書が PO の確認を承認の条件にしている                                                                                                                                                                                      |
| `bps-parallel-required`                | 今すぐ `ready` にできる                                   | P-01〜P-04 が直り、予約の回収・止まった先行の見方・人が予約を解く操作が実装と合う。未決の 2 行に当面の扱いがある                                                                                                                            |
| `bps-parallel-isolation-work`          | 今すぐ `ready` にできる                                   | P-08 が直り、前の実行の残りの扱いが実装と合う。未決の 1 行に当面の扱いがある                                                                                                                                                                |
| `bps-parallel-sync-integration`        | 決定の後（J-07）                                          | P-05 が直り、取り込みの時点と到達点の表が実装と合う。`T-02` と `E-03` の本文に、schedule の実装が満たさない規則（取り込んだら検査をやり直す）が残り、未決事項を指していない（N-03）。決めずに進めるなら、N-03 の軽い直しで `ready` にできる |
| `bps-parallel-main-promotion`          | 今すぐ `ready` にできる                                   | P-06 と PJR-JH5T の `E-01` の表が実装と合う。未決（J-06）は決めなくてよい                                                                                                                                                                   |
| `br-branch-integration-direction`      | 決定の後（J-04）                                          | P-07 が直り、`R-05` と判定例 4 が BPS と合う。同書が `U-01` の解消を承認の条件にしている                                                                                                                                                    |
| `bps-reporting-conditional`            | 今すぐ `ready` にできる                                   | 変わっていない。前回の合格のまま                                                                                                                                                                                                            |
| `bps-reporting-consistency-delegation` | 今すぐ `ready` にできる                                   | R-02 が直った。未決の 2 行に当面の扱いがある                                                                                                                                                                                                |
| `bps-reporting-monitoring-detection`   | 今すぐ `ready` にできる                                   | R-01 が直った。未決（J-05）は、実装との差を本文に書いてある                                                                                                                                                                                 |
| `br-agent-config-safety-boundary`      | 今すぐ `ready` にできる                                   | 変わっていない。前回の合格のまま                                                                                                                                                                                                            |
| `bps-config-change-proposal-approval`  | 今すぐ `ready` にできる                                   | S-01 が直った。ほかの章は変わっておらず、昇格は承認済みである                                                                                                                                                                               |
| `bps-routine-required`                 | 今すぐ `ready` にできる                                   | PJR-8WP9 の N-01 が直り、`T-02` が `cdfd-routine` と合う。未決の 1 行（条件の成立による起動）に当面の扱いがある                                                                                                                             |
| `br-actor-assignment`                  | 決定の後（PJR-8WP9 の D-03・D-04）                        | 足した規則と判定例は実装と合い、一意に導ける。同書が「メモ / 将来課題」の 4 点の解消を承認の条件にしている                                                                                                                                  |
| `bps-task-judgment-integration`        | 今すぐ `ready` にできる                                   | PJR-JH5T の `S-05`・`S-06` と受入観点が実装と合う。未決が無い。PJR-8WP9 の判定のまま                                                                                                                                                        |
| `stsd-task-execution`                  | 今すぐ `ready` にできる（直した `T-06` に限って見た）     | `T-06` の補足が実装と合う。未決の印が無い。ほかの遷移は読み直していない                                                                                                                                                                     |
| `bds-index`                            | 今すぐ `ready` にできる（直した行に限って見た）           | 週次進捗報告の出力の時期が `bds-progress-report` と合う。未決の印が無い。ほかの出力物の行は読み直していない                                                                                                                                 |
| `bac-reporting`                        | 今すぐ `ready` にできる（直した行と未決の表に限って見た） | 定期起動の行が今の状態と合う。未決の 7 行は、受入への影響の欄に当面の扱いがある。シナリオは読み直していない                                                                                                                                 |
| `bds-progress-report`                  | 直しが要る（N-01・N-02）                                  | すでに `ready` である。PJR-JH5T の 3 か所は直っている。「メモ / 将来課題」の 2 行が今の状態と違う。どちらも軽い                                                                                                                             |

未決の印の数は、PJR-E9MD の表から 1 点だけ変わった。`bps-parallel-sync-integration` が 2 から 3 になった（J-07 の行）。`_TODO_`・`_ASSUMPTION_`・`_CONTEXT_` は、対象の 21 文書のどれにも無い。

### 5.6. 人が決めること

PJR-E9MD の J-01〜J-06 に、PJR-GVF5 の残課題を J-07 として足した。代わりに決めていない。お勧めは案である。PJR-8WP9 の D-01〜D-14 と同じ論点のものは無い。関係だけがあるものは「D との関係」の列に書いた。

| ID   | 決めること                                                                                                           | 選べる案                                                                                                                                                                                                      | お勧めと理由                                                                                                                                                                                                                           | 決まると `ready` にできる文書                                                                                                          | D との関係                                                                                                   |
| ---- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| J-01 | 状態が廃止でない文書の保管を止めるか                                                                                 | A: 警告だけで続ける（今の実装）。`bps-deprecation-storage` の `E-03` を「警告を受けて人が非推奨化へ戻す」に直す。B: 止める。実装を直す項目を起票し、`cdfd-deprecation`・`stsd-deliverable`・`sf-index` を直す | A。CDFD・STSD・システム化機能・実装がそろっており、直す文書が 1 つで済む。条件を CLI で強制しないという決定（PJR-Q4KD の 8）と同じ考え方である                                                                                         | `bps-deprecation-storage`（案 A では `E-03`・前提条件・受入観点を直した後）。`bac-deprecation` の BAC-05 の保留も解ける                | 重ならない                                                                                                   |
| J-02 | 非推奨化の影響分析と追従の管理の担当                                                                                 | A: メタ情報標準に合わせ、影響分析は BA、追従の管理は PM とし、`cdfd-deprecation` と `cdfd-overview` の `P-13` の主な担当を直す。B: CDFD の PM・ARC に合わせ、BPS とメタ情報標準を直す                         | A。メタ情報標準は型の文書で、ほかのプロジェクトにも効く。BPS はすでにこの分担で書いてある                                                                                                                                              | 決めなくても `cdfd-deprecation`・`bps-deprecation-process` は `ready` にできる。決めると `bps-deprecation-process` の未決が 1 行消える | 重ならない。`cdfd-overview` を `ready` にする前に決めると、後で直さずに済む                                  |
| J-03 | 一部を別の文書へ切り出して旧 ID を残す場合の扱いと、内容の改訂と再定義を分ける基準                                   | A: 切り出しは内容の改訂とし、切り出し先は通常の新規作成とする。分ける基準は決めず、PO の判断に任せると明記する。B: 同じ文書とみなす条件を決めてから承認する                                                   | A。文書が自分で示している解釈で、判定例は変更の種類を与えた後の規則だけを試す                                                                                                                                                          | `br-deprecation-route-selection`                                                                                                       | 重ならない                                                                                                   |
| J-04 | 枝の間の一般的な方向（`br-branch-integration-direction` の `U-01`）                                                  | A: この BR の範囲を作業用の枝・統合先・同期先に限り、`U-01` を対象外へ移す。B: feature・project develop・main の方向をこの BR で決める                                                                        | A。昇格はどの BPS にも置かないと 2 つの BPS が書いている。B では、ブランチワークフローガイドの「project developをmainへ統合する」と、プロジェクトリポジトリの運用（project の develop を main へ取り込まない）を先にそろえる必要がある | `br-branch-integration-direction`（案 A では `R-04`・判定例 5・`E-02` を直した後）                                                     | 重ならない                                                                                                   |
| J-05 | 要対応の元になる記録を読めないとき、報告に欠落を示すか                                                               | A: 示す。`cdfd-schedule` の未決を閉じ、ダッシュボードが空で表示する箇所を直す項目を起票する。B: 未決のまま残す                                                                                                | A。`bps-reporting-monitoring-detection` はすでに、読み取りの失敗を「該当なし」としないと書いている                                                                                                                                     | 決めなくても `ready` にできる。決めると `bps-reporting-monitoring-detection` と `cdfd-schedule` の未決が 1 行ずつ消える                | 論点は重ならない。同じ `cdfd-schedule` の未決事項に D-09 と D-13 の行があり、同書の `ready` には D-09 が要る |
| J-06 | 文書 ID と中身の食い違い（`bps-parallel-main-promotion` は昇格を扱わない。報告の 3 文書の ID も名称と合わない）      | A: ID はそのままにし、食い違いを残すと決めて未決を閉じる。B: ID を変える（置換の手順が要る）                                                                                                                  | A。ID を変えると、カタログ・Schedule・過去の実行記録の対応まで直すことになる                                                                                                                                                           | 決めなくても `ready` にできる。決めると `bps-parallel-main-promotion` と `bps-parallel-sync-integration` の未決が 1 行ずつ消える       | 重ならない                                                                                                   |
| J-07 | schedule のタスクで統合だけをやり直す再開が、統合先の変更を取り込んだ後に検査を流し直さないこと（PJR-GVF5 の残課題） | A: 実装をそろえる。登録項目の再開と同じく、取り込むものがあれば親の検証を流し直す項目を起票する。B: schedule では流し直さないと認め、`bps-parallel-sync-integration` の `T-02`・`E-03` に例外として書く       | A。同書の業務目的は「検証に通った成果だけが入る」ことで、`bps-task-verification` も取り込んだら全検査をやり直すと定める。今の schedule では、取り込んだ内容が commit の hook だけを通って統合される                                    | `bps-parallel-sync-integration`（案 A では未決の行を、実装を直す項目への参照に書き換えた後）                                           | 重ならない。D-05 の `U-03`（検査の順）とは別の論点である                                                     |

PJR-8WP9 の D-01〜D-14 のうち、この見直しの対象に効くのは D-03・D-04 だけである。2 つが決まると `br-actor-assignment` を `ready` にできる。

決める順のお勧めは、J-01・J-03・J-04・J-07 を先にする。4 つとも、決まると文書が 1 つずつ動く。J-02・J-05・J-06 は、決めなくても `ready` にできる。

### 5.7. 変えていないものと残課題

- 対象の 21 文書と、その `status` は変えていない。変えたのは、この個票の作業内容・対応結果・関連ドキュメントだけである。
- 必要な変更（ここでは変えていない）: N-01・N-02（`ready` の `bds-progress-report` の 2 行）、N-03（J-07 を決めない場合の、`bps-parallel-sync-integration` の 2 か所の補い）、J-01・J-03・J-04・J-07 の決定の後の直し。直す項目は起票していない。
- `ready` にする人が知っておくとよい点は 3 つある。`stsd-deliverable` を `ready` にすると、`cdfd-deprecation` の未決（J-01）の決定時期が来る。`stsd-task-execution`・`bds-index`・`bac-reporting` は、直した箇所だけを見ており、文書の全体はこの見直しで読んでいない。実装との照合はすべてコードの読みで、run を動かしていない。
- PJR-AX5X の「確かめてほしい点」（job で、2 段にならない場合の `--executor-by` / `--reporter-by` と、統合前に review する job の `--executor-by` が、表示なく無視される）は、コードでそのとおりであることを確かめた。意図した動きかどうかは決めていない。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-e9md-fable-review-business-flow-4|PJR-E9MD]]、[[prj-0001:pjr-gvf5-fix-fable-findings-business-flow-4|PJR-GVF5]]、[[prj-0001:pjr-ax5x-fix-recheck-leftovers-routine-actor|PJR-AX5X]]、[[prj-0001:pjr-jh5t-align-cleanup-failure-docs|PJR-JH5T]]、[[prj-0001:pjr-8wp9-fable-recheck-business-flow-2-3|PJR-8WP9]]
- 見直した文書（PJR-E9MD の 13）: [[cdfd-deprecation]]、[[bps-deprecation-process]]、[[bps-deprecation-storage]]、[[br-deprecation-route-selection]]、[[bps-parallel-required]]、[[bps-parallel-isolation-work]]、[[bps-parallel-sync-integration]]、[[bps-parallel-main-promotion]]、[[br-branch-integration-direction]]、[[bps-reporting-conditional]]、[[bps-reporting-consistency-delegation]]、[[bps-reporting-monitoring-detection]]、[[br-agent-config-safety-boundary]]
- 見直した文書（後から直したもの）: [[bps-config-change-proposal-approval]]、[[bps-routine-required]]、[[br-actor-assignment]]、[[bps-task-judgment-integration]]、[[stsd-task-execution]]、[[bds-index]]、[[bds-progress-report]]、[[bac-reporting]]
- 相手として確かめた文書: [[bac-deprecation]]、[[bac-multi-project]]、[[sf-task-execution]]、[[sf-execution-guard]]、[[cdfd-overview]]、[[cdfd-routine]]、[[specdojo:id-and-file-naming-standard]]、[[specdojo:exec-operation-guide]]
- 追跡先: [[prj-0001:pjr-2f91-fable-review-to-ready]]、[[prj-0001:pjr-3tmc-weekly-report-enable-routine|PJR-3TMC]]、[[prj-0001:pjr-9qks-weekly-report-decisions-apply|PJR-9QKS]]
