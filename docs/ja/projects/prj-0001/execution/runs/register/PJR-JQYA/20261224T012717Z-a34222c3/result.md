---
specdojo:
  id: prj-0001:xer-pjr-jqya-20261224t012717z-a34222c3
  type: exec-result
  task_id: PJR-JQYA
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-JQYA/20261224T012717Z-a34222c3/plan.md
  started_at: "2026-12-24T01:27:29.016Z"
  completed_at: "2026-12-24T02:08:40.516Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 再開の指示に従い、テスト 3 ファイルの `import()` の型注釈を `import type` の文に直し、`npm run lint:ts` のエラーが 0 件になることを確かめた（再開の指示に確認が明記されていたため、親の検証とは別に `--quiet` で 1 回流した）。`cli:tests/src/exec/scheduler-lock-async.test.ts` は、持ち主の heartbeat の process を止めてから偽の時計を進める形にテストの側だけを直し、5 回続けて通った。英語版 3 件の `source_hash` は今の日本語版と一致したため変えていない。個票の対応結果と申し送りを合わせた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:src/exec/handoff.ts`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:src/exec/product-branch-records.ts`: 変更
- `cli:src/exec/queue-command.ts`: 変更
- `cli:src/exec/queue.ts`: 変更
- `cli:src/exec/repo-integration.ts`: 変更
- `cli:src/exec/run/lock.ts`: 変更
- `cli:src/exec/run/register-core.ts`: 変更
- `cli:src/exec/run/register-mode.ts`: 変更
- `cli:src/exec/run/shared.ts`: 変更
- `cli:src/exec/stop-request.ts`: 変更
- `cli:src/exec/task-repos.ts`: 変更
- `cli:src/exec/worktree-ops-commit.ts`: 変更
- `cli:src/exec/worktree-ops-lifecycle.ts`: 変更
- `cli:src/grade/commit.ts`: 変更
- `cli:src/shared/cross-process-lock.ts`: 変更
- `cli:src/shared/fs.ts`: 変更
- `cli:src/shared/git.ts`: 変更
- `cli:src/shared/register-merge.ts`: 変更
- `cli:tests/src/exec/run/lock-command.test.ts`: 変更
- `cli:tests/src/exec/scheduler-lock-async.test.ts`: 変更
- `cli:tests/src/grade/commit.test.ts`: 変更
- `cli:tests/src/register/dependency.test.ts`: 変更
- `cli:tests/src/shared/git.test.ts`: 変更
- `cli:tests/src/exec/product-branch-records.integration.test.ts`: 追加
- `cli:tests/src/exec/queue-cancel-race.test.ts`: 追加
- `cli:tests/src/register/fetch-sync-branch.integration.test.ts`: 追加
- `cli:tests/src/shared/literal-pathspecs.integration.test.ts`: 追加
- `cli:tests/src/shared/lock-heartbeat.test.ts`: 追加

## 3. 申し送り

- No 10（統合の途中で落ちたときの控え）は直していない。0.20.0 の後の候補。お勧めは、stage の控えを Git の共通ディレクトリの下に置き、次の統合の前に残りを見つけて、場所と戻し方を示して止める案。
- No 11 の残り（fetch の認証の入力と時間の上限）は方針が要るため直していない。お勧めは、端末が無い実行だけ `GIT_TERMINAL_PROMPT=0` と ssh の `BatchMode` を付け、時間の上限は設定にして既定を長めにする案。
- No 17 は動きを変えず文書に書いた。No 20 は起きる条件を作れないため直していない。理由は個票の対応結果にある。
- 監査にない点: `src/shared/register-branch.ts`・`src/register/branch-push.ts`・`src/routine/sync.ts` も `FETCH_HEAD` を読むため、エディタの fetch と重なると別の commit を読みうる。直していない。
- No 13 のうち、runner が名前を付ける記録だけを扱う箇所（`trailing-records.ts`・`register-state.ts`・`run/job.ts` など）は、glob の文字が入らないためそのままにした。
- 列を流している途中で specdojo を更新すると、古い版の runner は新しい版の `exec queue cancel` に気づかない。更新の前に列を止める。
- `scheduler-lock-async.test.ts` が落ちた原因はコードを読んだ推定で、落ちる所は再現していない。直した後に 5 回続けて通ることは確かめた。
- CHANGELOG に書く事項は、個票の「CHANGELOG に書く事項」にまとめた。`CHANGELOG.md` は変えていない。
- `.github/dependabot.yml` は、この変更の前から整形の検査に合っていない。変えていない。
- 作業用の `tmp/pjr-jqya/edit.mjs`（未使用）が project の worktree に残っている。1 回目の実行で削除が許可されなかった。commit の対象には入らない。
- 適用外の検証: `npm run validate:history-links`（個票を置く project リポジトリの package.json に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-JQYA` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-JQYA` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-JQYA` | merged    | not applicable | `d5f5b4c4f99a94644456860138470bdb45d06b3f` | 2026-12-24T02:09:23.256Z |
| `prj-0001:PJR-JQYA` | `vscode`   | `develop`              | `exec/prj-0001-PJR-JQYA` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T02:09:23.256Z |

<!-- markdownlint-enable MD013 -->
