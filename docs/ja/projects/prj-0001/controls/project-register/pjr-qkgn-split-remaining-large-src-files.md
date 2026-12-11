---
specdojo:
  id: prj-0001:pjr-qkgn-split-remaining-large-src-files
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-10T22:15:01Z"
  due_on: "2026-12-12"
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

| No  | 作業                               | 担当                  | 状態 | メモ |
| --- | ---------------------------------- | --------------------- | ---- | ---- |
| 1   | 6 件のファイルを責務ごとに分ける   | executor              | open | -    |
| 2   | 確かめて cli の develop へ取り込む | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
