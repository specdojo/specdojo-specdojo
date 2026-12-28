---
specdojo:
  id: prj-0001:xer-pjr-vfcr-20261228t193514z-c9b3999e
  type: exec-result
  task_id: PJR-VFCR
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VFCR/20261228T193514Z-c9b3999e/plan.md
  started_at: "2026-12-28T19:37:53.893Z"
  completed_at: "2026-12-28T20:12:05.402Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: 統合テストの全件と、親の検証の lint・schema・vscode の検査"
---

# Edit Result

## 1. 実施内容

- PJR-VFCR の 3 つの抜けを直した。Git を止める判断を子のプロセスへ引き継ぎ、`.git` が変わっていても設定の比較を続け、グローバルの設定は Git が実際に読むファイルごとに `include` の先まで比べる。
- 止まった後は、次の agent・検証・新しいタスクを始めない。記録に Git が要る場合は記録せず、設定を戻した後に流すコマンドを標準エラーに出す。
- 作業ツリーを分けて流すジョブは親も設定の変化を確かめ、変化があれば commit しない。
- テスト、日本語と英語のガイド、個票（変更履歴 0.22.4 の文案を含む）も直した。`CHANGELOG.md` は変えていない。
- 親の検証では、`cli` の型検査、lint、schema の検査、ドキュメントのテストが通過した。単体テストと統合テストは、変更に関係するファイルを選んだ実行で通過した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 日本語版に合わせ、止まる範囲と戻し方の英語の説明を更新した。
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 日本語版に合わせ、止まる範囲と戻し方の英語の記載を更新した。
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: Git の設定の変化で止まる範囲と戻し方、子のプロセスの扱いを記載した。
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: Git の設定の変化で止まる範囲と戻し方に関する記載を更新した。
- `cli:src/exec/agent-git-state.ts`: 変更
- `cli:src/exec/handoff.ts`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:src/exec/parent-validation.ts`: 変更
- `cli:src/exec/run/agent.ts`: 変更
- `cli:src/exec/run/change-scope.ts`: 変更
- `cli:src/exec/run/in-place.ts`: 変更
- `cli:src/exec/run/job.ts`: 変更
- `cli:src/exec/run/mode-shared.ts`: 変更
- `cli:src/exec/run/register-core.ts`: 変更
- `cli:src/exec/run/register-mode.ts`: 変更
- `cli:src/exec/run/register-state.ts`: 変更
- `cli:src/exec/run/schedule-mode.ts`: 変更
- `cli:src/exec/trial-core.ts`: 変更
- `cli:src/exec/validate-records-commit.ts`: 変更
- `cli:src/exec/validate-records.ts`: 変更
- `cli:src/exec/worktree-command.ts`: 変更
- `cli:src/exec/worktree-process.ts`: 変更
- `cli:src/git/git.ts`: 変更
- `cli:src/job/checkpoint-seed.ts`: 変更
- `cli:src/job/job.ts`: 変更
- `cli:src/register/log.ts`: 変更
- `cli:src/register/push-check.ts`: 変更
- `cli:src/register/ref-snapshot.ts`: 変更
- `cli:src/shared/dist-freshness.ts`: 変更
- `cli:src/shared/git-network.ts`: 変更
- `cli:src/shared/git-pointer.ts`: 変更
- `cli:src/shared/git.ts`: 変更
- `cli:src/shared/local-state.ts`: 変更
- `cli:tests/src/exec/agent-env-and-shared-config.integration.test.ts`: 変更
- `cli:tests/src/exec/job-worktree.integration.test.ts`: 変更
- `cli:src/exec/run/refused-git.ts`: 追加
- `cli:tests/src/exec/agent-config-block-record.integration.test.ts`: agent による Git の設定の変更と、止まった後の記録に関する統合テストを追加した。
- `cli:tests/src/exec/register-config-block-record.integration.test.ts`: 登録簿の実行で、Git の設定の変化により止まった後の記録に関する統合テストを追加した。
- `cli:tests/src/shared/git-pointer-refusals.test.ts`: `git-pointer` の Git を拒む状態に関する単体テストを追加した。

## 3. 申し送り

- 親の検証の単体テストと統合テストは、全件ではなく関係するテストの選択実行である。単体テストは 478 ファイル中 348 ファイルが変更ファイルに依存し、ほかに 13 ファイルが走査の対象として加わった。統合テストは 170 ファイル中 158 ファイルが依存し、ほかに 1 ファイルが加わった。
- 変更履歴 0.22.4 の文案は、個票の対応結果の「変更履歴の 0.22.4 の節の文案」にある。移行の注意は項目の置き換え、変更と不具合修正は該当の項目の末尾への追記。CHANGELOG.md は変えていない。
- 子のプロセスの一覧と扱いは、個票の対応結果とガイド exec-config-guide にある。sync が有効なときは exec block と登録簿の遷移を起動せず、標準エラーに続け方を出す。タスクは doing、項目は in-progress のまま残る。sync が無効なときはファイルへ記録し、commit はしない。
- 止める範囲は、変化を見つけた run とその子のプロセス。並行する別の run、別に起動した登録簿のコマンド、人の Git には届かない。exec queue・routine・watch の親も比べない。
- exec resume --due の繰り返しは変えていない。残りのタスクは始めようとしたところで 1 件ずつ失敗する。
- 直す前の確認は、直す前のコードそのものではなく、作業中のコードを直す前の振る舞いへ一時的に戻して行った。戻した部分は取り除いた。
- project の tmp/vfcr/（ログと作業用のスクリプト）は、削除に承認が要るため残っている。commit には含めず、削除してよい。
- 適用外の検証（runner の判定）: `npx specdojo-docs-lint history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

個票の指摘 3 件（子のプロセスへの引き継ぎ漏れ、`.git` の変化を見つけると設定を比べない点、XDG 側のグローバル設定を読まない点）を直した。テストは、作業中のコードを直す前の振る舞いへ一時的に戻すと落ちることを確かめ、戻した部分は取り除いた。
