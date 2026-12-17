---
specdojo:
  id: prj-0001:xer-pjr-cfnd-20261217t123839z-afbf00ba
  type: exec-result
  task_id: PJR-CFND
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CFND/20261217T123839Z-afbf00ba/plan.md
  started_at: "2026-12-17T12:38:47.501Z"
  completed_at: "2026-12-17T15:07:43.076Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-integration"
---

# Edit Result

## 1. 実施内容

- sync ブランチの自動の取り込みを、`exec run --register --worktree` 以外にも広げた。対象は `exec run` の `--task`・`--auto`・in-place の `--register`、`exec resume`、`exec cycle`、`exec plan` である。
- 対象のコマンドは、読み取りの前に lifecycle のロックの中で取り込む。`--loop` は回ごとに取り込む。
- executor が追加した結合テスト（`sync-intake.integration.test.ts`）は 42 件すべて合格した。
- 親の検証では `typecheck`、`lint:ts`（エラー 0 件、警告 47 件）、関連する `test:unit`、`test:docs`、`validate:schema`、`lint:mermaid`、`lint:d2`、変更分の Markdown と frontmatter の lint が合格した。
- 親の検証の `npm run test:integration`（cli、関連テストのみ）は exit 1 で失敗した。出力の抜粋には `tests/src/exec/pipeline-e2e.integration.test.ts` の 491 行目付近（exec ブランチの統合がイベントをリポジトリ側へ持ち込まないことの確認）が示されている。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: sync の自動の取り込みの対象拡大に合わせて、ブランチ運用のガイドを更新した。
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: sync の自動の取り込みの対象拡大に合わせて、登録簿の運用ガイドを更新した。
- `cli:docs/ja/specdojo/references/command-reference.md`: sync の自動の取り込みの対象拡大に合わせて、コマンドリファレンスを更新した。
- `cli:src/exec/commands.ts`: 対象の exec コマンドから sync の取り込みを行うための変更をした。
- `cli:src/exec/run/lifecycle-commands.ts`: 対象の経路で sync の取り込みを呼び出すための変更をした。
- `cli:src/exec/run/register-command.ts`: register の実行経路で sync の取り込みを呼び出すための変更をした。
- `cli:src/exec/run/register-resume.ts`: 再開の経路で sync の取り込みを呼び出すための変更をした。
- `cli:src/exec/run/register-worktree.ts`: register の worktree 実行にあった取り込みまわりを、対象拡大に合わせて変更した。
- `cli:src/exec/run/schedule-mode.ts`: schedule の実行経路で sync の取り込みを呼び出すための変更をした。
- `cli:src/exec/run/sync-intake.ts`: sync ブランチの取り込みの処理を持つファイルを新規に追加した。各実行経路から呼び出す。
- `cli:tests/src/exec/run/sync-intake.integration.test.ts`: 取り込みの結合テストを新規に追加した。経路ごとの取り込み・無効時・失敗時、dry-run、offline、衝突、ロック、`--loop` を確かめる。

## 3. 申し送り

- 親の検証の `npm run test:integration` が失敗しているため、原因の調査と解消が必要である。全出力は `docs/ja/projects/prj-0001/execution/runs/register/PJR-CFND/20261217T123839Z-afbf00ba/parent-validation-attempt-1-cli_test-integration.log` にある。
- 個票の作業内容 3（差分の確認、実際の実行での確認、develop への取り込み）は orchestrator が行う。
- sync が有効な project では、staged の変更・detached HEAD・オフラインのときに exec plan を含む対象のコマンドが終了コード 1 で止まるようになる。0.19.0 の案内で触れる必要がある。
- exec plan は同じ作業ツリーで別の実行（exec run --register --worktree を除く）が動いている間、agent が呼び出した exec のコマンドは常に、取り込みを飛ばす。
- CHANGELOG の区分と文案、足さなかったコマンドの候補と理由は、個票の対応結果に書いた。
- 適用外の検証（runner の判定）: `npx specdojo-docs-lint history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

sync の取り込みの処理を `sync-intake.ts` として追加し、各実行経路から、読み取りの前に lifecycle のロックの中で呼び出す形にした。経路ごとの挙動は結合テストで確かめ、コマンドリファレンスと運用ガイドを合わせて更新した。
