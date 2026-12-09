---
specdojo:
  id: prj-0001:xer-pjr-j6yd-20261209t103851z-0cf0f349
  type: exec-result
  task_id: PJR-J6YD
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-J6YD/20261209T103851Z-0cf0f349/plan.md
  started_at: "2026-12-09T10:38:56.531Z"
  completed_at: "2026-12-09T10:57:14.877Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: npx vitest run --config vitest.unit.config.ts tests/src/exec tests/src/job tests/src/shared tests/src/routine tests/src/register (in cli)"
---

# Edit Result

## 1. 実施内容

- runner が `execution/` 配下に生成する実行記録（`evidence.json`、各ログ、`job-run.json`、`exec/events`、`exec/trials`、`watch` の記録など）において、絶対パスを特定の印（`&lt;worktree&gt;`、`&lt;repo&gt;`、`&lt;repo:&lt;name&gt;&gt;`、`&lt;specdojo&gt;`、`~`）に置き換える仕組みを導入しました。
- パスの解決は、読み戻す際に現在の環境のパスへ解決されるため、既存の絶対パスを含む記録も引き続き読み込むことが可能です。
- 新設の `cli:src/shared/record-paths.ts` および対応するテストコードを追加し、`limit_worktree` や `job-run.json` などの各種パスの置き換えと解決を検証しました。
- `docs/ja/specdojo/guides/plan-result-lifecycle-guide.md` に「記録のパスの印」に関する記述を追加しました。
- 個票 `docs/ja/projects/prj-0001/controls/project-register/pjr-j6yd-run-records-no-absolute-paths.md` の作業内容を更新しました。作業内容 1〜3 を `done` とし、統合後の実 run での確かめ（4）については、オーケストレーターによる検証が必要なため `open` のままとしています。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 「記録のパスの印」に関するセクションを追加しました。
- `cli:src/exec/events.ts`: イベント記録時のパスの置き換え処理を適用しました。
- `cli:src/exec/evidence.ts`: エビデンス記録時のパスの置き換え処理を適用しました。
- `cli:src/exec/limit.ts`: `limit_worktree` の値の置き換え処理を適用しました。
- `cli:src/exec/parent-validation.ts`: 検証結果の記録におけるパスの置き換え処理を適用しました。
- `cli:src/exec/pipeline-state.ts`: パイプライン状態の記録におけるパスの置き換え処理を適用しました。
- `cli:src/exec/run/lifecycle-commands.ts`: ライフサイクルコマンドの実行記録におけるパスの置き換え処理を適用しました。
- `cli:src/exec/task-repos.ts`: タスクリポジトリの記録におけるパスの置き換え処理を適用しました。
- `cli:src/exec/trial-commands.ts`: トライアルコマンドの記録におけるパスの置き換え処理を適用しました。
- `cli:src/exec/trial-core.ts`: トライアルのコア記録におけるパスの置き換え処理を適用しました。
- `cli:src/exec/validation-metrics.ts`: 検証メトリクスの記録におけるパスの置き換え処理を適用しました。
- `cli:src/exec/watch-diagnosis.ts`: watch 診断の記録におけるパスの置き換え処理を適用しました。
- `cli:src/exec/watch-events.ts`: watch イベントの記録におけるパスの置き換え処理を適用しました。
- `cli:src/exec/worktree.ts`: ワークツリーの記録におけるパスの置き換え処理を適用しました。
- `cli:src/job/definition.ts`: ジョブ定義の記録におけるパスの置き換え処理を適用しました。
- `cli:src/job/job.ts`: ジョブの記録におけるパスの置き換え処理を適用しました。
- `cli:src/shared/git.ts`: Git 操作の記録におけるパスの置き換え処理を適用しました。
- `cli:src/shared/record-paths.ts`: パスの置き換えと解決を行うためのユーティリティ関数を新設しました。
- `cli:tests/src/shared/record-paths.test.ts`: パスの置き換えと解決のロジックに関する単体テストを追加しました。

## 3. 申し送り

- 作業内容の 4: 統合の後、オーケストレーターが dist を作り直し、specdojo-specdojo から `--worktree` の run を 1 件流して、その run が commit した実行記録に `/workspaces/` などの絶対パスが無いことを `git grep` で確かめる。
- `cli:tests/src/exec/run/pinned-rate-limit.test.ts` の 2 件は、agent の sandbox に `SPECDOJO_REPO_CLI`・`SPECDOJO_REPO_VSCODE` があるため `withAgentExtraRoots` が OpenCode の `--agent` を求めて落ちた。変更と関係しない経路なので、親の検証（`npm run test:unit (in cli)`）の結果を正とする。
- 残課題: Job のコマンドの先頭の node の実行ファイル（`/usr/local/bin/node` など）はどの root にも入らず残る。消すなら別の印（例: `&lt;node&gt;`）を足す判断が要る。
- 残課題: watch の remedy のログのように子プロセスの出力を直接ファイルへつなぐ記録は置き換えられない。1 つのプロセスで複数の task を流すと、登録したどの task worktree も `&lt;worktree&gt;` になる。
- CHANGELOG に書く事項（区分 Changed）の文案は個票の対応結果の「CHANGELOG に書く事項」に書いた。`CHANGELOG.md` は変えていない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script が定義されていない）

## 4. 進め方

実行記録に含まれる絶対パスを、環境に依存しない「印」に置き換えるためのユーティリティ `cli:src/shared/record-paths.ts` を作成し、各実行記録の生成箇所に適用しました。これにより、実行記録のポータビリティを向上させました。また、既存の絶対パスを含む記録も、読み込み時に現在のパスへ解決することで引き続き利用可能です。
