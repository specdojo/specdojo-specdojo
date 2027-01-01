---
specdojo:
  id: prj-0001:pjr-ax5x-fix-recheck-leftovers-routine-actor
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
  registered_at: "2027-01-01T15:49:17Z"
  completed_at: "2027-01-01T16:01:55Z"
  conclusion: 戻りの受け口と、担当の割当の 2 つの規則・判定例を足し、既存の規則の違い 3 点も直した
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

| No  | 作業                               | 担当 | 状態 | メモ                                                               |
| --- | ---------------------------------- | ---- | ---- | ------------------------------------------------------------------ |
| 1   | 定期実行の定義に戻りの受け口を足す | DEV  | done | `T-02` を足し、`S-01` から直す流れに入ると書いた                   |
| 2   | 担当の割当の規則を実装で調べて足す | DEV  | done | `R-07` の再開の表と `R-10`、`E-11`・`E-12`、判定例 22〜37 を足した |

## 5. 対応結果

変えた文書は specdojo-cli の `bps-routine-required` と `br-actor-assignment` の 2 つである。どちらも `status` は `draft` のまま変えていない。実装は変えていない。根拠はコードの読みで、実際の run を動かす確かめはしていない。

### 5.1. 定期実行の定義（N-01）

`T-02`「実行サイクルから、参照できない対象 Job が返された」を足し、開始点・前提条件・入力・`S-01`・出力・受入観点を合わせた。返された段の対象を `S-01` から直し、`S-04` で検証して実行サイクルへ返す。`cdfd-routine` の `P-05-01` の起動条件と図の 10（6 からやり直す）、`cdfd-uc-routine` の「例外時の戻り」の 2 本の線と合う。

### 5.2. 足した 2 つの規則

| 規則                                                                 | 決まったこと                                                                                                                                                   | 根拠                                                                                                                                                                                                                        |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| register の再開で前回の担当の記録がない（`R-07`、`E-11`、例 22〜26） | 段の指定がなければ再開を断り、難易度別の指定や自動選択で補わない。統合だけの再開は agent を起動せず、記録担当の記録がなければ実行担当の記録を実行者に使う      | `src/exec/run/register-resume.ts`（`resolveRegisterResumeExecutor`・`resolveRegisterResumeReporter`・`resumeSingleRegisterItemWorktree`）、`src/exec/run/register-mode.ts`（`optsForItem`）、`src/exec/register-resume.ts`  |
| 直接指定の in-place 実行（`R-10`、`E-12`、例 27〜31）                | 段の指名があれば 2 段、なければ単一の agent。足りない段は自動選択する。元のタスクの実行区分・必要能力・熟練度・定義の指名は読まず、`R-02`・`R-09` は適用しない | `src/exec/run/in-place.ts`（`resolveInPlaceAgentPipeline`・`resolveInPlaceCommand`・`runInPlaceMode`）、`src/exec/plans-storage.ts`（`parsePlanTaskIdentity`）、`src/exec/run/agent.ts`（`resolveReporterAgentCandidates`） |

どちらも実装から一意に決まり、新しい未決は残っていない。

### 5.3. 既存の規則を実装と照らした結果

| 規則   | 結果                                                                 | 内容                                                                                                                                                                                                                  | 根拠                                                                                                                                                                                                                                          |
| ------ | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `R-03` | schedule は合う。job は違って直した                                  | job は executor と reporter の両方が定まる場合だけ 2 段になり、`--by` は単一の agent を選ぶ。単一の場合の `--executor-by` / `--reporter-by` と、統合前に review する job の `--executor-by` は使われない（例 32〜34） | `src/exec/run/schedule-prepare.ts`、`src/exec/run/schedule-mode.ts`（`resolveClaimingActor`）、`src/exec/run/shared.ts`（`resolveAgentOverride`）、`src/exec/run/in-place.ts`、`src/exec/run/job.ts`（`runJobModeUnchecked`・`jobChildArgs`） |
| `R-07` | 指名の優先順と事後レビューは合う。自動選択の失敗の条件が足りず直した | register の自動選択は、候補に起動コマンドを組み立てられないものが 1 つでもあれば失敗する。経路ごとの違いを `R-06` と `E-01` に書いた（例 36・37）                                                                     | `src/exec/run/register-core.ts`（`applyRegisterDifficultyRouting`・`resolveRegisterPipelineCommand`・`autoSelectRegisterPipelineAgents`）、`src/exec/run/register-post-review.ts`                                                             |
| `R-08` | 指名の優先順は合う。禁止の条件が足りず直した                         | `task.analysis` のない command の job に `--reporter-by` を指定すると失敗する。`E-09` に足した（例 35）                                                                                                               | `src/job/definition.ts`（`resolveJobReviewAgentNominations`）、`src/exec/run/job.ts`（`resolveJobReviewAgents`）、`src/exec/run/job-command.ts`                                                                                               |

### 5.4. 残したこと

- `br-actor-assignment` の「メモ / 将来課題」の 4 点（D-03・D-04）は決めずに残した。同書はこの 4 点が決まるまで `ready` にできない。N-02 とほかの D の未決も変えていない。
- 確かめてほしい点: job では、2 段にならない場合の `--executor-by` / `--reporter-by` と、統合前に review する job の `--executor-by` が、エラーも表示もなく無視される。文書は今の動きのまま書いた。意図した動きでなければ、別の項目で実装を直す。

## 6. 関連ドキュメント

- 直した文書: [[bps-routine-required]]、[[br-actor-assignment]]
- 合わせた文書: [[cdfd-routine]]、[[cdfd-uc-routine]]
- 起点の見直し: [[prj-0001:pjr-8wp9-fable-recheck-business-flow-2-3]]、[[prj-0001:pjr-bdbk-fable-review-business-flow-2]]
