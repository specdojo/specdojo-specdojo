---
specdojo:
  id: prj-0001:xer-pjr-ceg0-20261223t222658z-202b4382
  type: exec-result
  task_id: PJR-CEG0
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CEG0/20261223T222658Z-202b4382/plan.md
  started_at: "2026-12-23T22:27:17.348Z"
  completed_at: "2026-12-24T00:40:48.862Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の型検査で失敗したテストの型の誤りを直し、統合先を取り込んだ後の日本語版に合わせて英語版リファレンス 3 件の `source_hash` を更新した。型検査と関係するテストは通った。監査の 6 件の修正は前回の実装のまま残した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/en/specdojo/guides/multi-repository-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/multi-repository-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:src/doctor/doctor.ts`: 変更
- `cli:src/exec/agent-git-state.ts`: 変更
- `cli:src/exec/commands.ts`: 変更
- `cli:src/exec/handoff.ts`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:src/exec/product-branch-records.ts`: 変更
- `cli:src/exec/repo-integration.ts`: 変更
- `cli:src/exec/run/register-worktree.ts`: 変更
- `cli:src/exec/run/schedule-prepare.ts`: 変更
- `cli:src/exec/run/shared.ts`: 変更
- `cli:src/exec/task-repos.ts`: 変更
- `cli:src/exec/trial-commands.ts`: 変更
- `cli:src/exec/worktree-ops-commit.ts`: 変更
- `cli:src/exec/worktree-ops-lifecycle.ts`: 変更
- `cli:src/exec/worktree.ts`: 変更
- `cli:tests/src/doctor/doctor.test.ts`: 変更
- `cli:tests/src/exec/agent-git-state.integration.test.ts`: 変更
- `cli:src/exec/worktree-backup.ts`: 追加
- `cli:src/shared/git-version.ts`: 追加
- `cli:tests/src/exec/work-loss.integration.test.ts`: 追加
- `cli:tests/src/shared/git-version.test.ts`: 追加

## 3. 申し送り

- 一時ファイル `tmp/ceg0-patch.py`（project の worktree の中）は、前回の実行で削除のコマンドが許可されず残っている。`tmp/` は commit の対象外なので統合には入らない。
- 古い git の検査は、版の応答を差し替えた偽の `git` で確かめた。実際の 2.38 未満の git では動かしていない。
- 退避のブランチ（`exec-backup/`）を一覧・掃除するコマンドは無い。要るかどうかは利用の様子を見て判断する。
- CHANGELOG に書く事項は、個票の対応結果の「CHANGELOG に書く事項」にまとめた。`CHANGELOG.md` は変えていない。
- eslint、文書の lint、全件のテストは、親の検証とオーケストレーターに任せる。
- 適用外の検証: `npm run validate:history-links`（project のリポジトリの `package.json` に `validate:history-links` の script が無い（Missing script のエラーで確認））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CEG0` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CEG0` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-CEG0` | merged    | not applicable | `0e06d7794aa3d70350bad931632b5317ba1ff450` | 2026-12-24T00:41:14.487Z |
| `prj-0001:PJR-CEG0` | `vscode`   | `develop`              | `exec/prj-0001-PJR-CEG0` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T00:41:14.487Z |

<!-- markdownlint-enable MD013 -->
