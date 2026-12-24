---
specdojo:
  id: prj-0001:xer-pjr-93pn-20261224t004507z-441c77ea
  type: exec-result
  task_id: PJR-93PN
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-93PN/20261224T004507Z-441c77ea/plan.md
  started_at: "2026-12-24T00:45:25.426Z"
  completed_at: "2026-12-24T01:01:10.404Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 監査 PJR-EWG0 の No 4・6・7 を再現テストで確かめてから直した。scheduler.lock を heartbeat つきにして持ち主を確かめ、同期は自分の stash だけを apply・drop し、hook の失敗を index.lock の取り合いと区別する。日英の文の表、ガイド 3 件の日英、`ifx-cmd-git-cli`、個票を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:src/exec/commands.ts`: 変更
- `cli:src/exec/core.ts`: 変更
- `cli:src/exec/events.ts`: 変更
- `cli:src/exec/grade-worktree.ts`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:src/exec/register-foreign-wait.ts`: 変更
- `cli:src/exec/repo-integration-sync.ts`: 変更
- `cli:src/exec/repo-integration.ts`: 変更
- `cli:src/exec/run/lifecycle-commands.ts`: 変更
- `cli:src/exec/trailing-records.ts`: 変更
- `cli:src/exec/worktree-command.ts`: 変更
- `cli:src/exec/worktree-ops-merge.ts`: 変更
- `cli:src/shared/commit-rollback.ts`: 変更
- `cli:src/shared/cross-process-lock.ts`: 変更
- `cli:src/shared/git.ts`: 変更
- `cli:tests/src/exec/scheduler-lock-async.test.ts`: 変更
- `cli:tests/src/exec/worktree.integration.test.ts`: 変更
- `cli:tests/src/exec/worktree.test.ts`: 変更
- `cli:tests/src/exec/repo-integration-sync-stash.integration.test.ts`: 追加
- `cli:tests/src/exec/scheduler-lock-owner.test.ts`: 追加
- `cli:tests/src/shared/git-hook-lock.integration.test.ts`: 追加

## 3. 申し送り

- `exec claim` などの `--lock-timeout-ms` の既定（10 秒）は変えていない。安定コマンドの既定値の変更は互換の検査で破壊的変更になるため。統合中に手で実行すると 10 秒で失敗しうるので、ガイドに値を延ばすよう書いた。既定を変えるかは判断が要る。
- `pull --rebase` と `worktree add` は hook の失敗を見分ける対象に入れていない。その hook の中の git が index.lock の `fatal:` の行を行頭に出した場合だけ、今も取り合いとしてやり直す。
- 監査にない点（直していない、再現もしていない）: `src/shared/cross-process-lock.ts` の heartbeat の process は、時刻の更新に 1 回失敗しただけで終了する。一時的な失敗でも、30 秒後に生きている持ち主のロックが古く見える。
- 取り上げを一度に 1 プロセスに限る変更は `tryRemoveStaleLock` に入れたため、同じ関数を使うほかのロック（exec-run・provider の枠など）にも効く。
- 監査の No 7 の案のうち、ロックのファイルが実在するときだけやり直す条件は採らなかった。失敗の直後に解放されると、本当の取り合いをやり直せなくなるため。
- CHANGELOG に書く事項は個票の対応結果にまとめた。`CHANGELOG.md` は変えていない。
- 作業用の `tmp/pjr-93pn/probe.mjs` と `tmp/pjr-93pn/edit.py`（どちらも未使用）は、削除が許可されず残っている。commit の対象には入らない。
- 変更した Markdown の markdownlint は sandbox で許可されず流せていない。親の検証（lint-md、cli:lint-md-changed）で確かめる。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-93PN` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-93PN` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-93PN` | merged    | not applicable | `e12a50c353f59d817ef73225d31e35f26ef9ed65` | 2026-12-24T01:01:59.982Z |
| `prj-0001:PJR-93PN` | `vscode`   | `develop`              | `exec/prj-0001-PJR-93PN` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T01:01:59.982Z |

<!-- markdownlint-enable MD013 -->
