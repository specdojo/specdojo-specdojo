---
specdojo:
  id: prj-0001:xer-pjr-cfnd-20261217t123839z-afbf00ba
  type: exec-result
  task_id: PJR-CFND
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CFND/20261217T123839Z-afbf00ba/plan.md
  started_at: "2026-12-17T12:38:47.501Z"
  completed_at: "2026-12-17T15:16:39.469Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 親の検証で落ちた `exec resume --task` の結合テストの期待を、始めの sync の取り込みに合わせて直した。リポジトリ側のイベントが取り込みの commit だけから入り、exec ブランチの commit の変更に含まれないことを確かめる。対象ファイルの 12 件が通った。実装とほかのテストの期待は変えていない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/exec/commands.ts`: 変更
- `cli:src/exec/run/lifecycle-commands.ts`: 変更
- `cli:src/exec/run/register-command.ts`: 変更
- `cli:src/exec/run/register-resume.ts`: 変更
- `cli:src/exec/run/register-worktree.ts`: 変更
- `cli:src/exec/run/schedule-mode.ts`: 変更
- `cli:tests/src/exec/pipeline-e2e.integration.test.ts`: 変更
- `cli:src/exec/run/sync-intake.ts`: 追加
- `cli:tests/src/exec/run/sync-intake.integration.test.ts`: 追加

## 3. 申し送り

- 実際の agent とリモートを使った確認、差分の確認、develop への取り込みは、個票の作業内容 3（orchestrator）として残る。
- 足さなかったコマンドの候補と理由: `exec run --deliverable`・`--plan` は対象を引数で直接受け取る。`exec run --job` は対象に挙がっていないが、記帳を読む job では価値がある候補。`exec scheduler`・`exec refresh`・`exec status`・`exec validate` と `register list` などの参照は、実行のたびに `HEAD` が動き、リモートに届かないと見られなくなる。完了条件に挙がった経路で、自動にすべきでないと判断したものはない。
- CHANGELOG に書く事項（区分: 変更）: sync（互換の `register_sync`）が有効な project で、`exec run` の `--task`・`--auto`・in-place の `--register`、`exec resume`、`exec cycle`、`exec plan` が、始める前に sync ブランチを現在のブランチへ自動で取り込みます。`--loop` は回ごとに取り込みます。staged の変更・衝突・detached HEAD・オフラインなどで取り込めないときは、何も始めずに終了コード 1 で止まります。`--dry-run` は予定だけを表示します。
- sync が有効な project では、staged の変更やオフラインのときに `exec plan` も止まるようになる。0.19.0 の案内で触れる必要がある。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CFND` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                  | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CFND` | `cli`      | `feature/prj-0001/sync-auto-intake` | `exec/prj-0001-PJR-CFND` | merged    | not applicable | `5a529753b6899d6e9328d113708eb4d8ce0e66c6` | 2026-12-17T15:25:06.899Z |
| `prj-0001:PJR-CFND` | `vscode`   | `develop`                           | `exec/prj-0001-PJR-CFND` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T15:25:06.899Z |

<!-- markdownlint-enable MD013 -->
