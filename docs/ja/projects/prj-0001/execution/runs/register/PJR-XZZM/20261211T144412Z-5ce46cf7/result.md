---
specdojo:
  id: prj-0001:xer-pjr-xzzm-20261211t144412z-5ce46cf7
  type: exec-result
  task_id: PJR-XZZM
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XZZM/20261211T144412Z-5ce46cf7/plan.md
  started_at: "2026-12-11T14:44:19.011Z"
  completed_at: "2026-12-11T15:08:44.587Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:typecheck"
---

# Edit Result

## 1. 実施内容

- routine の記録（`execution_path` の `reports/`・`watch/`・`routines/`）を `sync/routine` へ記帳し、回ごとの「実行中」の印を fast-forward だけの push で取り合う仕組みを `cli` に実装しました。
- 期限（`policy.lease_ttl`、既定 6h）、`--force`、remote に届かないときの警告、`sync` 無効時の従来どおりの動作を含んでいます。
- `branch-merge`・`push`・`refresh`・`guard`・`check` と GitHub Actions・`lefthook` の雛形も `routine` を扱うように更新しました。
- 新しい結合テスト 6 件は 3 回の実行を経て安定しています。
- 設定とコマンドのリファレンス、`CHANGELOG`、および個票を更新しました。
- `runs/job/` は `review` 付きの Job が `develop` へ `merge` するため、今回の `sync/routine` の範囲からは除外しています。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: `CHANGELOG` を更新しました。
- `cli:docs/ja/specdojo/references/command-reference.md`: `command-reference.md` を更新しました。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: `specdojo-config-reference.md` を更新しました。
- `cli:docs/specdojo/schemas/v1/routine.schema.yaml`: `routine.schema.yaml` を更新しました。
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: `specdojo-config.schema.yaml` を更新しました。
- `cli:src/exec/smoke.ts`: `smoke.ts` を更新しました。
- `cli:src/register/branch-commands.ts`: `branch-commands.ts` を更新しました。
- `cli:src/register/branch-push.ts`: `branch-push.ts` を更新しました。
- `cli:src/register/branch-refresh.ts`: `branch-refresh.ts` を更新しました。
- `cli:src/register/push-check.ts`: `push-check.ts` を更新しました。
- `cli:src/routine/definition.ts`: `definition.ts` を更新しました。
- `cli:src/routine/failure.ts`: `failure.ts` を更新しました。
- `cli:src/routine/routine.ts`: `routine.ts` を更新しました。
- `cli:src/shared/github-actions-scaffold.ts`: `github-actions-scaffold.ts` を更新しました。
- `cli:src/shared/register-branch.ts`: `register-branch.ts` を更新しました。
- `cli:src/shared/register-merge.ts`: `register-merge.ts` を更新しました。
- `cli:src/shared/specdojo-config.ts`: `specdojo-config.ts` を更新しました。
- `cli:templates/lefthook/tools/specdojo-pre-commit.mjs`: `specdojo-pre-commit.mjs` を更新しました。
- `cli:tests/src/register/branch-push.test.ts`: `branch-push.test.ts` を更新しました。
- `cli:tests/src/register/sync-branches.integration.test.ts`: `sync-branches.integration.test.ts` を更新しました。
- `cli:tests/src/register/sync-lock-batch.integration.test.ts`: `sync-lock-batch.integration.test.ts` を更新しました。
- `cli:tests/src/register/sync-worktree-root.integration.test.ts`: `sync-worktree-root.integration.test.ts` を更新しました。
- `cli:src/routine/sync.ts`: `sync.ts` を新規作成しました。
- `cli:tests/src/routine/routine-sync.integration.test.ts`: `routine-sync.integration.test.ts` を新規作成しました。
- `cli:tests/src/routine/sync.test.ts`: `sync.test.ts` を新規作成しました。

## 3. 申し送り

- `_ASSUMPTION_:` 「記録を作業ツリーに残さず」は、毎回の記帳で `sync/routine` へ `commit`・`push` し、作業ツリーの写しは `register branch-merge` の取り込みで片づける、と解した。写しを残すのは、見張り（`orchestrator watch-scan`）が前の `events` と比べて差分だけを足すためで、すぐ消すと取り込むまで同じ止まりを毎回書き足す。写しをすぐ消す必要があるかは利用者が判断する。
- `runs/job/` は `routine` の範囲の外にした。`review` 付きの Job は `run` の記録を成果と一緒に `review` の `worktree` で `commit` して `develop` へ `merge` するため、範囲に入れると `register-branch-guard` がその `commit` を止める。そのため in-place の Job（`job-nightly-integration-tests` など）の `run` の記録は今までどおり作業ツリーに残る。扱いは別の項目で決めることを提案する。
- `watch/watch-control.json`（見張りの停止の印）も `routine` の範囲に入る。`routine` のブランチができた後は `develop` で直接 `commit` できず、次の `routine run` の記帳で送られる。
- `prj-0001` への反映の案（`.specdojo/` は変えていない。`sync.enabled: true` なので既定の `project/prj-0001/sync/routine` が使われ、設定の変更は要らない）: (1) `cli` を取り込んだ後、`specdojo update` などで `tools/specdojo-pre-commit.mjs` を雛形に合わせる。(2) `routine` のブランチは最初の `routine run` が作って `push` する。先に作るなら `specdojo register branch-push --project prj-0001 --sync routine` を承認を得て流す。(3) ブランチができる前に、作業ツリーに残る範囲の記録は `develop` で `commit` するか、最初の `routine run` で記帳する。(4) 同じホスト名の複数の環境で `cron` を流すなら、`SPECDOJO_ROUTINE_HOST` でマシンの名前を分ける。
- 作業内容の 4 行目（確かめて `cli` の `develop` へ取り込む）は `specdojo-orchestrator` の担当のため `open` のまま残した。
- `_ASSUMPTION_:` 「記録を作業ツリーに残さず」は、毎回の記帳で sync/routine へ commit・push し、作業ツリーの写しは `register branch-merge` の取り込みで片づける、と解した。写しを残すのは、見張り（`orchestrator watch-scan`）が前の events と比べて差分だけを足すためで、すぐ消すと取り込むまで同じ止まりを毎回書き足す。写しをすぐ消す必要があるかは利用者が判断する。
- `runs/job/` は routine の範囲の外にした。review 付きの Job は run の記録を成果と一緒に review の worktree で commit して develop へ merge するため、範囲に入れると `register-branch-guard` がその commit を止める。そのため in-place の Job（`job-nightly-integration-tests` など）の run の記録は今までどおり作業ツリーに残る。扱いは別の項目で決めることを提案する。
- `watch/watch-control.json`（見張りの停止の印）も routine の範囲に入る。routine のブランチができた後は develop で直接 commit できず、次の `routine run` の記帳で送られる。
- prj-0001 への反映の案（`.specdojo/` は変えていない。`sync.enabled: true` なので既定の `project/prj-0001/sync/routine` が使われ、設定の変更は要らない）: (1) cli を取り込んだ後、`specdojo update` などで `tools/specdojo-pre-commit.mjs` を雛形に合わせる。(2) routine のブランチは最初の `routine run` が作って push する。先に作るなら `specdojo register branch-push --project prj-0001 --sync routine` を承認のうえで流す。(3) ブランチができる前に、作業ツリーに残る範囲の記録を develop で commit するか、最初の `routine run` で記帳する。(4) 同じホスト名で複数の環境から cron を流すなら `SPECDOJO_ROUTINE_HOST` でマシンの名前を分ける。
- 作業内容の 4 行目（確かめて cli の develop へ取り込む）は specdojo-orchestrator の担当のため `open` のまま残した。
- 適用外の検証: `npm run validate:history-links`（project repository's package.json does not define validate:history-links）

## 4. 進め方

新しい同期の種類として `routine` を導入し、`sync/routine` ブランチへの fast-forward push を通じて、複数の実行環境間での実行権の取り合い（lease 制御）を実現しました。これにより、作業ツリーに残り続ける実行記録を安全に同期し、二重起動を防ぐことができます。
