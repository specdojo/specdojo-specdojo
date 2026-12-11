---
specdojo:
  id: prj-0001:pjr-qkgn-split-remaining-large-src-files
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-10T22:15:01Z"
  due_on: "2026-12-12"
  completed_at: "2026-12-11T15:26:27Z"
  conclusion: 残りの 6 件を 13 ファイルに分け、どれも max-lines に当たらない。テストの期待値は変えていない。カタログの evidence_refs の参照先の案 2 件は対応結果 5.2（反映は利用者の判断）
  derived_from:
    - PJR-K02Q
  commit_type: refactor
---

# PJR-QKGN 1,000 行を超える残りの src のファイル 6 件を分ける

## 1. 概要

NAM-10 の残り。job.ts・schedule-task.ts・create-commands.ts・register-worktree.ts・results.ts・parent-validation.ts を責務ごとに分ける（PJR-K02Q の続き）

## 2. 入力

- 対象: src/exec/run/job.ts・src/exec/run/schedule-task.ts・src/register/create-commands.ts・src/exec/run/register-worktree.ts・src/exec/results.ts・src/exec/parent-validation.ts（PJR-4FZY の NAM-10 の分ける候補）
- PJR-K02Q と同じく、動きを変えず import の入口を保つ
- src/register/create-commands.ts は PJR-5P8Q で 1,058 行から 1,165 行に増えた（2026-12-11、feature/register-update-work-rows）

## 3. 完了条件

- `cli:src/exec/run/job.ts`・`cli:src/exec/run/schedule-task.ts`・`cli:src/register/create-commands.ts`・`cli:src/exec/run/register-worktree.ts`・`cli:src/exec/results.ts`・`cli:src/exec/parent-validation.ts` の 6 件を責務ごとに分け、分けた後の各ファイルが ESLint の `max-lines`（空行・コメントを除く 1,000 行）に当たらない。分けた先のファイル名と責務を対応結果に表で書く。
- 動きを変えない。公開している関数・型の名前と import の入口（既存の import のパスからの再 export を含む）を保ち、呼び出し側の変更は import の付け替えだけにする。テストの期待値は変えない。PJR-K02Q と同じ進め方にする。
- 分けたファイルが `eslint.config.js` の `srcFeatureDirectories` などの決まりに合う。
- 再 export だけのファイルを新しく作った場合は、成果物カタログの `evidence_refs` が指すファイルとの関係を対応結果に書く（PJR-8FG8 で re-export を指す参照を本体へ替えたため、本体のファイルを移したときはカタログの参照先の案を書く）。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）が通る。

## 4. 作業内容

| No  | 作業                               | 担当                  | 状態 | メモ                                                                                                                                                                                                                          |
| --- | ---------------------------------- | --------------------- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 6 件のファイルを責務ごとに分ける   | executor              | done | 2026-12-11 の executor の run で 6 件を分けた。分けた先は対応結果の表                                                                                                                                                         |
| 2   | 確かめて cli の develop へ取り込む | specdojo-orchestrator | done | 差分で 6 件の max-lines と tests の不変を確かめ、cli の develop へ 9ef9108 で取り込んだ。取り込んだ develop（cli 1265226）で dist・型・ESLint（エラー 0）・ユニット 5,791 件・結合 845 件が通った（2026-12-12 未明、未 push） |

## 5. 対応結果

2026-12-11 の executor の run で、`specdojo-cli` の 6 件を分けた。PJR-K02Q と同じく、処理の本体は書き換えずに範囲ごと新しいファイルへ移し、元のファイルから公開していた関数・型を再 export した。呼び出し側（`register.ts`・`register-resume.ts`・`agent.ts` など）とテストは変えていない。`specdojo-specdojo` はこの個票だけを変えた。

### 5.1. 分けた先のファイルと責務

行数はファイル全体の行数。`max-lines` の数え方（空行・コメントを除く）の概数は括弧内に書いた。どれも 1,000 行より少ない。

| ファイル                             | 行数         | 責務                                                                                                                                            |
| ------------------------------------ | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/exec/run/job.ts`                | 884（839）   | `runJobMode` の入口、job run の review を通す worktree 実行、agent の job run の実行                                                            |
| `src/exec/run/job-command.ts`        | 282（275）   | command Job の実行（runner がコマンドを流し、`task.analysis` があれば reporter に evidence を渡す）                                             |
| `src/exec/run/schedule-task.ts`      | 955（908）   | schedule の task の executor・reporter の段、finalize の記帳と block の判断。`integrationBlockReason` を再 export                               |
| `src/exec/run/schedule-integrate.ts` | 315（288）   | 統合の段の commit（product・project）、merge、merge 済みの再試行の後処理、統合の前の統合先の取り込み、`integrationBlockReason`                  |
| `src/register/create-commands.ts`    | 422（402）   | `register add` の登録と起票の処理。`registerUpdateCommand` を再 export                                                                          |
| `src/register/update-command.ts`     | 689（677）   | `register update` の登録と項目の更新の処理                                                                                                      |
| `src/register/command-options.ts`    | 139（124）   | add・update で共有する繰り返しのオプションの正規化（`--target`・`--source`）、`--batch` の実行、非推奨の警告                                    |
| `src/exec/run/register-worktree.ts`  | 599（558）   | register 項目 1 件の worktree 実行と再実行の保護。`finalizeRegisterWorktreeRun` を再 export                                                     |
| `src/exec/run/register-finalize.ts`  | 600（540）   | register の worktree 実行の Phase 3（成果物の統合と状態遷移、wait の記帳、post-review の呼び出し）                                              |
| `src/exec/results.ts`                | 751（600）   | result の雛形・frontmatter・状態の更新・完了の判定、reporter の result の書き出し。下のファイルの公開名を再 export                              |
| `src/exec/result-reporter-body.ts`   | 509（445）   | reporter の出力から result の本文（edit・review の章、指摘の表、変更ファイルと行数、修正・保持の記録）を描く。`APPROACH_SECTION_HEADING` を持つ |
| `src/exec/parent-validation.ts`      | 1,065（921） | 親の検証の定義・割り当て・選択・起動・結果の記録。下のファイルの公開名を再 export                                                               |
| `src/exec/parent-validation-gate.ts` | 130（102）   | 親の検証の同時実行の枠（`ParentValidationGate`・`parentValidationGateFor`・枠の数の解決）                                                       |

- 新しいファイルはすべて既存の機能のディレクトリ（`exec`・`exec/run`・`register`）の中に置いたため、`eslint.config.js` の `srcFeatureDirectories` と向きの決まりは変わらない。`register` の 2 ファイルは `register`・`shared`・`kata` だけを読み、`exec` を読まない。
- 新しいファイルは元のファイルを読まないため、循環は増えていない（`results.ts` が使う `APPROACH_SECTION_HEADING` は `result-reporter-body.ts` へ移し、`results.ts` から再 export した）。
- 元のファイルの中で私的だった関数のうち、元のファイルから呼ぶものだけを分けた先で export にした（`runCommandJobMode`・`findGitRoot`・`renderReviewReporterBody`・`renderCondenseRecords`・`command-options.ts` の補助など）。これらは元のファイルからは再 export しない。
- `schedule-task.ts` は 900 行を超える `runPreparedTask` 1 つが中心のため、finalize の中の統合の段（merge 済みの後処理・commit・merge）を、局所の状態を書き換えない 3 つの関数（`finishAlreadyMergedIntegration`・`commitTaskWorktrees`・`mergeTaskWorktrees`）として切り出し、呼び出しに置き換えた。引数は呼び出しの時点の値で、どれも以後に代入し直されない。

### 5.2. 成果物カタログの参照

再 export だけのファイルは新しく作っていない。元のファイルは処理の本体を残したまま、移した名前を再 export する。カタログの `evidence_refs` が指す 2 件について、参照先の案を書く（カタログは変えていない）。

- [[prj-0001:dct-data-model-stsd]] の `cli:src/register/create-commands.ts`（目的: 起票時の初期状態と、update コマンドによる状態の指定）: 起票は `create-commands.ts` に残り、update の処理は `update-command.ts` へ移った。案: `create-commands.ts` の目的を起票時の初期状態にし、`cli:src/register/update-command.ts`（update コマンドによる状態の指定）を足す。
- [[prj-0001:dct-test-specs]] の `cli:src/exec/run/job.ts`（2 か所、routine から委譲された実行の処理）: 入口の `runJobMode` は `job.ts` に残るため参照は有効。command Job の実行は `job-command.ts` へ移ったため、案: 必要なら `cli:src/exec/run/job-command.ts` を足す。

### 5.3. 残課題

- executor は ESLint・Vitest・tsc を流していない（親の検証が流す）。`max-lines` に当たらないこと、未使用の import が無いこと、テストが通ることは親の検証（`cli:typecheck`・`cli:lint-ts`・`cli:test-unit`・`cli:test-integration`）で確かめる。行数は空行と `//` のコメントの行を除いた概数で数えた。変えた cli の 13 ファイルとこの個票には Prettier を当てた。
- カタログの参照の付け替えは [[prj-0001:pjr-8fg8-catalog-evidence-refs-implementation|PJR-8FG8]] と同じ扱いで、別の項目で行う。

## 6. 関連ドキュメント

- [[prj-0001:pjr-4fzy-post-split-audit-cleanup|PJR-4FZY]]: NAM-10 の分ける候補の一覧（この 6 件の出どころ）
- [[prj-0001:pjr-k02q-split-large-src-files|PJR-K02Q]]: 先に分けた 3 件と同じ進め方
- [[prj-0001:pjr-8fg8-catalog-evidence-refs-implementation|PJR-8FG8]]: カタログの `evidence_refs` の参照先
- [[prj-0001:dct-data-model-stsd]]・[[prj-0001:dct-test-specs]]: 分けたファイルを `evidence_refs` で指すカタログ
