---
specdojo:
  id: prj-0001:pjr-xzzm-routine-sync-branch-lease
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-11T14:37:51Z"
  due_on: "2026-12-12"
  block_reason: "parent validation failed: cli:typecheck"
  commit_type: feat
  commit_scope: routine
---

# PJR-XZZM routine の記録を sync/routine へ記帳し、同じブランチで実行を取り合って複数のマシンでの二重起動を防ぐ

## 1. 概要

cron の routine の記録（報告・job の実行記録・watch の記録）が作業ツリーに残り続けるため、3 つ目の同期の種類 routine を足して専用ブランチへ記帳する。同じブランチへの fast-forward の push で実行枠を取り合い、複数のマシンで同じ回を二重に実行しない

## 2. 入力

- 利用者の判断（2026-12-11）: 次のリリース（0.16.0）の前に入れる。routine を複数のマシンで起動しないよう、sync/routine で制御する
- 今の同期の種類は register と exec-events（cli:src/shared/specdojo-config.ts の `SYNC_BRANCH_KINDS`）。develop への取り込みは register branch-merge
- 2026-12-08〜12-10 の routine の記録 97 ファイルが commit されずに残っていた（オーケストレーターが 8ef46433 でまとめて commit した）
- watch の生の記録（events・diagnoses）も、今は routine の記録として同じブランチに置く。残すかどうかの見直しは別の項目にする

## 3. 完了条件

- 同期の種類に `routine` を足す（`cli:src/shared/specdojo-config.ts` の `SYNC_BRANCH_KINDS`、設定の `sync.branches.routine.branch`、既定は `project/<project-id>/sync/routine`）。範囲は routine と job が書く記録（`execution_path` の `reports/`・`runs/job/`・`watch/` など。範囲は executor が実装を読んで決め、対応結果に一覧で書く）。register・exec-events と範囲を重ねない。`register branch-merge`・`branch-push`・`branch-refresh`・`branch-guard`・`branch-check` と GitHub Actions の雛形が、既存の 2 種類と同じく `routine` を扱う。
- `sync` が有効な project で `routine run`（`--due` を含む）を流すと、記録を作業ツリーに残さず、`sync/routine` の専用 worktree へ commit して push する。既存の register の記帳と同じロックと専用 worktree の仕組みを使う。`sync` が無効な project は今までどおり作業ツリーに書く。
- 実行の取り合い: routine の各回を始める前に、`sync/routine` を fetch し、その回（routine の id と予定の時刻の枠）の「実行中」の印（マシンの名前・取った時刻・期限）を commit して fast-forward だけで push する。push が通ったマシンだけが実行し、拒まれたら fetch し直して、既に取られている回は飛ばす。終わったら結果の記録と「完了」の印を同じブランチへ commit して push する。完了の印がある回は、どのマシンも実行しない。
- 期限: 「実行中」の印の期限を過ぎても完了の印が無い回は、ほかのマシンが取り直せる。期限は routine ごとに定められ、既定は executor が決めて理由を書く。
- remote に届かないときは、その回を実行せず、手元に警告を残す。手動の `routine run` も取り合いを通し、`--force` で取り合いを飛ばせる（飛ばしたことを記録に残す）。
- 2 つの複製（clone）で同じ回を同時に流し、片方だけが実行することを、手元の bare リポジトリを remote にした結合テストで確かめる。期限切れの取り直し、完了済みの回の飛ばし、remote に届かないとき、`sync` が無効なときもテストで確かめる。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md` の `sync` の節と、`cli:docs/ja/specdojo/references/command-reference.md` の `routine` の節に、種類 `routine`・取り合い・期限・`--force` を書く。`cli:CHANGELOG.md` の `[Unreleased]` に `specdojo.config.json` の `sync.branches.routine` を含む行を足す。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。保護された設定（`.specdojo/` など）は変えない。prj-0001 の設定への反映が要るなら、その案を対応結果に書く。

## 4. 作業内容

| No  | 作業                                                         | 担当                  | 状態 | メモ |
| --- | ------------------------------------------------------------ | --------------------- | ---- | ---- |
| 1   | 同期の種類 routine と routine の記帳を足す                   | executor              | open | -    |
| 2   | 実行の取り合いと期限・`--force` を足し、結合テストで確かめる | executor              | open | -    |
| 3   | 設定とコマンドのリファレンス・CHANGELOG を書く               | executor              | open | -    |
| 4   | 確かめて cli の develop へ取り込む                           | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
