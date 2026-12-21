---
specdojo:
  id: prj-0001:xer-pjr-hpf7-20261221t134131z-5af3123c
  type: exec-result
  task_id: PJR-HPF7
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-HPF7/20261221T134131Z-5af3123c/plan.md
  started_at: "2026-12-21T13:45:49.069Z"
  completed_at: "2026-12-21T14:11:42.401Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- register の --commit が hook などで失敗・中断したとき、そのコマンドの変更だけを始める前へ戻し、ほかの記帳と exec run の始めの記帳を止めないようにした。失敗の表示に hook の指摘と戻したファイルを出す。run が個票の対応結果を専用ブランチへ送る commit も同じ処理にした。ガイド・コマンドリファレンス・個票を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:src/exec/run/register-sync.ts`: 変更
- `cli:src/register/register.ts`: 変更
- `cli:src/shared/register-branch.ts`: 変更
- `cli:tests/src/register/commit.integration.test.ts`: 変更
- `cli:tests/src/register/register-branch.integration.test.ts`: 変更
- `cli:src/shared/commit-rollback.ts`: 追加
- `cli:tests/src/shared/commit-rollback.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項（修正）: `register ... --commit` の commit が hook などで失敗・中断したとき、そのコマンドの変更だけを始める前へ戻し、ほかの記帳と `exec run` を止めないようにした。失敗の表示に hook の指摘（ファイル・行・規則）を出す。
- CHANGELOG に書く事項（動作の変更）: これまで失敗の後に作業ツリーへ残っていた記帳の本文は残らない。原因を直して同じコマンドを再実行する。
- 個票の文面に無い範囲として、run が executor の対応結果を専用ブランチへ送る commit（`cli:src/exec/run/register-sync.ts`）も、同じ失敗で同じ停止が起きるため同じ処理で戻すようにした。元の編集は task の worktree に残る。
- 使わなかった作業用スクリプト `tmp/patch.py` が project の worktree に残っている。executor では削除に承認が要り消せなかった。`tmp/` は commit の対象外で、消してよい。
- 適用外の検証: `npm run validate:history-links`（変更した履歴ファイル（個票）は project リポジトリにあり、その package.json に validate:history-links script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-HPF7` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                                               | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-HPF7` | `cli`      | `feature/prj-0001/register-commit-failure-leaves-dirty-worktree` | `exec/prj-0001-PJR-HPF7` | merged    | not applicable | `f8a078ee874de257d028bd86f34b3023b361b41b` | 2026-12-21T14:20:40.266Z |
| `prj-0001:PJR-HPF7` | `vscode`   | `develop`                                                        | `exec/prj-0001-PJR-HPF7` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T14:20:40.266Z |

<!-- markdownlint-enable MD013 -->
