---
specdojo:
  id: prj-0001:xer-pjr-0fsb-20261217t222703z-cd142b6f
  type: exec-result
  task_id: PJR-0FSB
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0FSB/20261217T222703Z-cd142b6f/plan.md
  started_at: "2026-12-17T22:27:11.643Z"
  completed_at: "2026-12-17T22:56:36.334Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:typecheck, cli:test-unit"
---

# Edit Result

## 1. 実施内容

- executor の報告では、`register_sync`（共有・ローカル・外部の各設定）、旧い置き場の agent 設定、exec scaffold は、代わりの方法を示すエラーで止まるようになった。記録を読む互換は残した。
- 移行の通知を 2 件追加した。設定がエラーになる場合も、`doctor` と `notice list` は原因と直し方を表示する。
- schema、リファレンス、ガイド、標準、lefthook のテンプレート、テストを更新した。
- 再開した今回の executor は、前回の worktree の差分を完了条件と照らして不足がないと判断し、追加の変更はしていない。
- ただし親の検証では `npm run typecheck` と `npm run test:unit`（いずれも cli）が失敗した。cli の `npm run test:integration`、`npm run lint:ts`（警告のみ）、`npm run validate:schema`、`npm run test:docs` などは成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-exec-commands.md`: 互換の撤去に合わせて、exec コマンドの仕様を更新した。
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 互換の撤去に合わせてガイドを更新した。
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 互換の撤去に合わせてガイドを更新した。
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 互換の撤去に合わせてガイドを更新した。
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 互換の撤去に合わせてガイドを更新した。
- `cli:docs/ja/specdojo/guides/project-move-guide.md`: 互換の撤去に合わせてガイドを更新した。
- `cli:docs/ja/specdojo/guides/record-event-versioning-guide.md`: 互換の撤去に合わせてガイドを更新した。
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 互換の撤去に合わせてガイドを更新した。
- `cli:docs/ja/specdojo/references/command-reference.md`: 互換の撤去に合わせてコマンドのリファレンスを更新した。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 互換の撤去に合わせて設定のリファレンスを更新した。
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 互換の撤去に合わせて標準を更新した。
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 互換の撤去に合わせて設定の schema を更新した。
- `cli:src/doctor/doctor.ts`: 互換の撤去に伴う変更。設定がエラーになる場合も、`doctor` が原因と直し方を表示する対応に関わる。
- `cli:src/exec/agent-config.ts`: agent 設定の互換の撤去に伴う変更。
- `cli:src/exec/commands.ts`: exec コマンドの互換の撤去に伴う変更。
- `cli:src/exec/events.ts`: 互換の撤去に伴う変更。
- `cli:src/exec/move-events.ts`: 互換の撤去に伴う変更。
- `cli:src/exec/run/register-state.ts`: 互換の撤去に伴う変更。
- `cli:src/exec/run/register-worktree.ts`: 互換の撤去に伴う変更。
- `cli:src/exec/run/sync-intake.ts`: 互換の撤去に伴う変更。
- `cli:src/exec/shorten-run-dirs.ts`: 互換の撤去に伴う変更。
- `cli:src/exec/smoke.ts`: 互換の撤去に伴う変更。
- `cli:src/migrations/migrate-records.ts`: 互換の撤去に伴う変更。
- `cli:src/notice/command.ts`: 互換の撤去に伴う変更。設定がエラーになる場合も、`notice list` が原因と直し方を表示する対応に関わる。
- `cli:src/register/branch-commands.ts`: 互換の撤去に伴う変更。
- `cli:src/register/branch-push.ts`: 互換の撤去に伴う変更。
- `cli:src/register/branch-refresh.ts`: 互換の撤去に伴う変更。
- `cli:src/register/derivation.ts`: 互換の撤去に伴う変更。
- `cli:src/register/external-project.ts`: 外部プロジェクトの設定を含む互換の撤去に伴う変更。
- `cli:src/register/push-check.ts`: 互換の撤去に伴う変更。
- `cli:src/register/ref-snapshot.ts`: 互換の撤去に伴う変更。
- `cli:src/register/register.ts`: 互換の撤去に伴う変更。
- `cli:src/shared/github-actions-scaffold.ts`: 互換の撤去に伴う変更。
- `cli:src/shared/lefthook-scaffold.ts`: 互換の撤去に伴う変更。
- `cli:src/shared/local-config.ts`: ローカル設定の互換の撤去に伴う変更。
- `cli:src/shared/local-projects.ts`: 互換の撤去に伴う変更。
- `cli:src/shared/provider-scaffold.ts`: 互換の撤去に伴う変更。
- `cli:src/shared/register-branch.ts`: 互換の撤去に伴う変更。
- `cli:src/shared/specdojo-config.ts`: `register_sync` の互換の撤去に伴う変更。親の型検査はこのファイルでエラーを報告している。
- `cli:templates/lefthook/tools/specdojo-pre-commit.mjs`: 互換の撤去に合わせて lefthook のテンプレートを更新した。
- `cli:templates/lefthook/tools/specdojo-pre-push.mjs`: 互換の撤去に合わせて lefthook のテンプレートを更新した。
- `cli:templates/notices/records-migration-0-15.yaml`: 互換の撤去に伴い、既存の移行通知を変更した。
- `cli:tests/repo/cli-verb-taxonomy.test.ts`: 互換の撤去に合わせてテストを更新した。
- `cli:tests/src/exec/register-pipeline-e2e-fixture.ts`: 互換の撤去に合わせてテストの fixture を更新した。
- `cli:tests/src/exec/register-pipeline-e2e.integration.test.ts`: `register_sync` から `sync` へ移した結合テスト。
- `cli:tests/src/exec/register-resume-register-sync.integration.test.ts`: `register_sync` から `sync` へ移した結合テスト。
- `cli:tests/src/exec/register-wait-index.integration.test.ts`: `register_sync` から `sync` へ移した結合テスト。
- `cli:tests/src/exec/run/sync-intake.integration.test.ts`: 互換の撤去に合わせてテストを更新した。
- `cli:tests/src/exec/scaffold-viewpoints.test.ts`: 互換の撤去に合わせてテストを更新した。
- `cli:tests/src/notice/notice.integration.test.ts`: 互換の撤去と移行通知の追加に合わせてテストを更新した。
- `cli:tests/src/register/branch-push.test.ts`: 互換の撤去に合わせてテストを更新した。
- `cli:tests/src/register/changes.test.ts`: 互換の撤去に合わせてテストを更新した。
- `cli:tests/src/register/external-project.test.ts`: 互換の撤去に合わせてテストを更新した。
- `cli:tests/src/register/register-branch-merge.integration.test.ts`: `register_sync` から `sync` へ移した結合テスト。
- `cli:tests/src/register/register-branch-push.integration.test.ts`: `register_sync` から `sync` へ移した結合テスト。
- `cli:tests/src/register/register-branch-refresh.integration.test.ts`: `register_sync` から `sync` へ移した結合テスト。
- `cli:tests/src/register/register-branch.integration.test.ts`: `register_sync` から `sync` へ移した結合テスト。
- `cli:tests/src/shared/local-projects.test.ts`: 互換の撤去に合わせてテストを更新した。
- `cli:tests/src/shared/register-sync-config.test.ts`: `register_sync` の撤去に合わせてテストを更新した。
- `cli:tests/src/shared/viewpoints-scaffold.test.ts`: 互換の撤去に合わせてテストを更新した。
- `cli:tests/templates/lefthook/tools/specdojo-hooks.integration.test.ts`: lefthook のテンプレートの変更に関わるテストを更新した。
- `cli:tests/templates/lefthook/tools/specdojo-pre-commit.integration.test.ts`: lefthook のテンプレートの変更に関わるテストを更新した。
- `cli:tests/tools/local-project-hooks.integration.test.ts`: 互換の撤去に合わせてテストを更新した。
- `cli:src/shared/register-sync-removal.ts`: 新規ファイル。`register_sync` の撤去に関わる実装。
- `cli:templates/notices/legacy-agent-settings-0-19.yaml`: 新規の移行通知。旧い置き場の agent 設定の撤去を扱う。
- `cli:templates/notices/register-sync-removal-0-19.yaml`: 新規の移行通知。`register_sync` の撤去を扱い、移行の手順は更新前に 0.18.x で終える必要があると案内する。

## 3. 申し送り

- 親の `npm run typecheck`（cli）が失敗した。`src/shared/specdojo-config.ts` の 906 行と 909 行で、`SpecDojoProjectConfig` に `register_sync` が存在しないという TS2339 が出ている。修正して再検証する必要がある。
- 親の `npm run test:unit`（cli）が失敗した。確認できる範囲では、`tests/src/shared/github-actions-scaffold.test.ts` の 40 行で、期待するブランチ一覧の `!project/*/register` が実際の出力にない。出力は一部省略されているため、ほかの失敗の有無は親の検証ログ `parent-validation-attempt-1-cli_test-unit.log` で確認する。
- executor が親の検証に委ねた結合テストの確認については、親の `npm run test:integration`（cli、全件実行）が成功した。
- Parent validation must confirm the integration tests converted from `register_sync` to `sync` (register-branch-refresh, register-branch-push, register-branch, register-branch-merge, register-wait-index, register-pipeline-e2e, register-resume-register-sync). The empty-stderr expectation in the refresh test and the output line in the `notice list --all` test may need adjusting.
- The migration (no lost entries) was checked only by comparing the steps against the code; no disposable-repo run was done. The steps must be finished on 0.18.x before upgrading, as the guide and the notice `register-sync-removal-0-19` say.
- The orchestrator instruction bodies `(cli:templates/*/orchestrator*,` cli:.agents/, cli:.github/agents/, cli:.claude/agents/, cli:.codex/agents/, cli:.opencode/agents/) and the onboarding skill (cli:templates/agent-skills/specdojo-onboarding/SKILL.md, cli:.agents/skills/specdojo-onboarding/SKILL.md) still mention `register_sync`. They were left unchanged as the completion criteria require; replacement wording is in the ticket's 対応結果.
- The comment on line 11 of cli:lefthook.yml (protected) mentions `register_sync`; proposed wording is in the ticket.
- CHANGELOG.md was not changed; the classification (breaking change) and draft are in the ticket under CHANGELOG に書く事項.
- Grading and confirmation through real runs are for the orchestrator.
- 適用外の検証: `npm run validate:history-links`（The script validate:history-links does not exist in package.json.）

## 4. 進め方

再開の指示に従って作業をやり直さず、worktree に残った前回の差分を完了条件と照らした。executor は不足がないと判断して追加の変更をせず、型検査とテストの確認は親の検証に委ねた。
