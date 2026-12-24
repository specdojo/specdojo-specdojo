---
specdojo:
  id: prj-0001:xer-pjr-jqya-20261224t012717z-a34222c3
  type: exec-result
  task_id: PJR-JQYA
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-JQYA/20261224T012717Z-a34222c3/plan.md
  started_at: "2026-12-24T01:27:29.016Z"
  completed_at: "2026-12-24T01:58:03.066Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:lint-ts"
---

# Edit Result

## 1. 実施内容

- 監査（`PJR-EWG0` の No 10〜15・17〜20）と `PJR-93PN` の heartbeat の指摘を裏取りして仕分けた。No 12・13・14・15・18・19 と heartbeat は直し、No 11 は `FETCH_HEAD` の分だけ直し、No 17 は日英の文書に明記した。No 10 は範囲が大きいため、No 20 は再現できないため直していない。
- executor の報告では、直した指摘は再現テストを先に足し、直した後に通った。executor が実行した対象テスト（9 ファイル、71 件）と `tsc` の型検査は成功した。
- 親の検証では `typecheck`、`test:unit`、`test:integration`（いずれのテストも関連分のみ）、`test:docs`、`lint:mermaid`、`lint:d2`、`validate:schema`、変更分の Markdown と frontmatter の検査が成功した。
- 親の検証の cli の `lint:ts` は exit 1 で失敗した（4 errors、55 warnings）。出力の抜粋には、新規テスト `queue-cancel-race.test.ts` と `fetch-sync-branch.integration.test.ts` の `consistent-type-imports` エラー（`import()` の型注釈の禁止）が含まれる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 監査の指摘への対応に合わせて、exec 設定ガイド（英語版）を更新した。
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 監査の指摘への対応に合わせて、exec 運用ガイド（英語版）を更新した。
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 監査の指摘への対応に合わせて、exec の CLI コマンドリファレンス（英語版）を更新した。
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 監査の指摘への対応に合わせて、exec 設定ガイド（日本語版）を更新した。
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 監査の指摘への対応に合わせて、exec 運用ガイド（日本語版）を更新した。
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 監査の指摘への対応に合わせて、exec の CLI コマンドリファレンス（日本語版）を更新した。
- `cli:src/exec/handoff.ts`: 監査の指摘への対応の一部として、申し送り（handoff）の処理を変更した。
- `cli:src/exec/messages/en.ts`: 対応に伴い、exec の英語メッセージを変更した。
- `cli:src/exec/messages/ja.ts`: 対応に伴い、exec の日本語メッセージを変更した。
- `cli:src/exec/product-branch-records.ts`: 監査の指摘への対応の一部として、プロダクトブランチの記録の処理を変更した。
- `cli:src/exec/queue-command.ts`: 監査の指摘への対応の一部として、`exec queue` コマンドの処理を変更した。
- `cli:src/exec/queue.ts`: 監査の指摘への対応の一部として、実行の列の処理を変更した。
- `cli:src/exec/repo-integration.ts`: 監査の指摘への対応の一部として、リポジトリの統合処理を変更した。
- `cli:src/exec/run/lock.ts`: 監査の指摘への対応の一部として、run のロック処理を変更した。
- `cli:src/exec/run/register-core.ts`: 監査の指摘への対応の一部として、登録簿の run の中核処理を変更した。
- `cli:src/exec/run/register-mode.ts`: 監査の指摘への対応の一部として、登録簿モードの run の処理を変更した。
- `cli:src/exec/run/shared.ts`: 監査の指摘への対応の一部として、run の共通処理を変更した。
- `cli:src/exec/stop-request.ts`: 監査の指摘への対応の一部として、停止要求の処理を変更した。
- `cli:src/exec/task-repos.ts`: 監査の指摘への対応の一部として、タスクが使うリポジトリの処理を変更した。
- `cli:src/exec/worktree-ops-commit.ts`: 監査の指摘への対応の一部として、worktree の commit 処理を変更した。
- `cli:src/exec/worktree-ops-lifecycle.ts`: 監査の指摘への対応の一部として、worktree のライフサイクル処理を変更した。
- `cli:src/grade/commit.ts`: 監査の指摘への対応の一部として、grade の commit 処理を変更した。
- `cli:src/shared/cross-process-lock.ts`: 監査の指摘への対応の一部として、プロセス間ロックの処理を変更した。
- `cli:src/shared/fs.ts`: 監査の指摘への対応の一部として、ファイル操作の共通処理を変更した。
- `cli:src/shared/git.ts`: 監査の指摘への対応の一部として、git 操作の共通処理を変更した。
- `cli:src/shared/register-merge.ts`: 監査の指摘への対応の一部として、登録簿の merge 処理を変更した。
- `cli:tests/src/exec/run/lock-command.test.ts`: run のロックコマンドのテストを変更した。
- `cli:tests/src/grade/commit.test.ts`: grade の commit 処理のテストを変更した。
- `cli:tests/src/register/dependency.test.ts`: 登録簿の依存関係のテストを変更した。
- `cli:tests/src/shared/git.test.ts`: git 操作の共通処理のテストを変更した。
- `cli:tests/src/exec/product-branch-records.integration.test.ts`: プロダクトブランチの記録を対象とする統合テストを新規追加した。
- `cli:tests/src/exec/queue-cancel-race.test.ts`: `exec queue cancel` の競合を対象とするテストを新規追加した。親の `lint:ts` で `consistent-type-imports` のエラーが出ている。
- `cli:tests/src/register/fetch-sync-branch.integration.test.ts`: 同期ブランチの fetch を対象とする統合テストを新規追加した。親の `lint:ts` で `consistent-type-imports` のエラーが出ている。
- `cli:tests/src/shared/literal-pathspecs.integration.test.ts`: pathspec を文字どおりに扱うことを対象とする統合テストを新規追加した。
- `cli:tests/src/shared/lock-heartbeat.test.ts`: ロックの heartbeat を対象とするテストを新規追加した。

## 3. 申し送り

- 親の検証の cli の `lint:ts` が失敗している（4 errors）。新規テストの `import()` 型注釈を `import type` に置き換えるなどして直し、`lint:ts` を再実行する必要がある。出力は一部省略されているため、エラー全件は `parent-validation-attempt-1-cli_lint-ts.log` で確認する。
- No 10（0.20.0 の後の候補）: 統合の途中で落ちると、利用者の stage の控えが OS の一時ディレクトリにだけ残り、案内が無い。お勧めは、控えを Git の共通ディレクトリの下に置き、次の統合の前に場所と戻し方を示して止める案。コードを読んだ確認で、動かしていない。
- No 11 の残り（方針の判断が要る）: 認証の入力の抑止と時間の上限。お勧めは、端末が無い実行だけ `GIT_TERMINAL_PROMPT=0` と ssh の `BatchMode` を付け、上限は設定にする案。
- 監査にない点: `src/shared/register-branch.ts`・`src/register/branch-push.ts`・`src/routine/sync.ts` も `FETCH_HEAD` を読み、エディタの fetch と重なると別の commit を読みうる。直していない。
- 監査にない点: `scheduler-lock-async.test.ts` の「reports the owner periodically…」が 1 回だけ落ちた。偽の時計と実時間の heartbeat の重なりが原因と推定している。直していない。
- No 13 のうち、runner が名前を付ける記録だけを扱う箇所（`trailing-records.ts` など）の pathspec はそのままにした。
- No 14 で、何も流さなかった列の段は終了コード 75 の失敗に変わる。CHANGELOG に書く事項は個票の対応結果にまとめた。`CHANGELOG.md` は変えていない。
- 列を流している途中で specdojo を更新すると、古い版の runner は新しい版の `exec queue cancel` に気づかない。更新の前に列を止める。
- cli の `format:check` は、以前から整形に合っていない `.github/dependabot.yml` で失敗する。変えていない。
- 未使用の一時ファイル `tmp/pjr-jqya/edit.mjs` は、削除が許可されず残っている。commit の対象外。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` の script が無い）

## 4. 進め方

監査の指摘と `PJR-93PN` の heartbeat を裏取りして仕分けた。直すものは再現テストを先に足してから修正し、文書で足りるものは日英の文書に明記した。直さないものは理由を残した。
