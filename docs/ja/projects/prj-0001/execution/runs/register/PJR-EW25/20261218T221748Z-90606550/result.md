---
specdojo:
  id: prj-0001:xer-pjr-ew25-20261218t221748z-90606550
  type: exec-result
  task_id: PJR-EW25
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-EW25/20261218T221748Z-90606550/plan.md
  started_at: "2026-12-18T22:18:04.229Z"
  completed_at: "2026-12-18T22:33:29.596Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- `specdojo orchestrator brief [--project &lt;id&gt;] [--format text|json]` を cli に追加した。段階 0〜3、注意点（各 1 つの推奨コマンド付き）、次の一手を 1 つ返す。読み取り専用で、設定を読み込めない場合は段階 0 と config-error の注意点を返す。
- ローカル専用キー `user.nickname` を追加した。名簿の人・agent の nickname か別名でなければエラーにする。書き込みコマンド `config set-user --nickname &lt;name&gt;` も追加した。
- JSON スキーマ、単体テスト、統合テスト、コマンドリファレンスと設定リファレンスの更新を含む。
- executor 検証では関連テストと lint が通った。runner の `npm run test:unit` は失敗した。`tests/repo/cli-verb-taxonomy.test.ts` が `config` のサブコマンドを `init`・`show`・`scaffold` と想定しているが、`set-user` が増えたため。他の runner 検証は通った。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference.md`: `orchestrator brief` と `config set-user` のコマンド説明を追記した。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: ローカル設定の `user.nickname` を追記した。
- `cli:src/commands/orchestrator.ts`: `orchestrator` コマンドに `brief` サブコマンドを登録した。
- `cli:src/shared/local-config.ts`: ローカル設定の `user` キーの読み込みに対応した。
- `cli:src/shared/specdojo-config-commands.ts`: `config set-user --nickname &lt;name&gt;`（`--dry-run` 付き）を追加した。
- `cli:src/shared/specdojo-config.ts`: 設定の型・読み込みに `user.nickname` を反映した。
- `cli:docs/specdojo/schemas/v1/orchestrator-brief.schema.yaml`: `orchestrator brief` の JSON 出力スキーマを新規追加した。
- `cli:src/commands/orchestrator-brief.ts`: `brief` コマンドの CLI 入口（`--project`、`--format`）を新規追加した。
- `cli:src/orchestrator/brief.ts`: 段階判定、注意点の種類、次の一手の選択、text と JSON の出力を新規実装した。
- `cli:src/shared/local-user-config.ts`: `user.nickname` の検証（名簿との照合）と書き込みを新規実装した。
- `cli:tests/src/orchestrator/brief.integration.test.ts`: 空リポジトリで段階 0 から 3 へ進む流れ、リモート追跡ブランチ、設定読み込み不可の統合テストを新規追加した。
- `cli:tests/src/orchestrator/brief.test.ts`: 段階 0〜3、各注意点、次の一手、スキーマ検証、text 形式の単体テストを新規追加した。
- `cli:tests/src/shared/local-user-config.test.ts`: `user.nickname` の検証と `config set-user` の単体テストを新規追加した。

## 3. 申し送り

- runner の `npm run test:unit` が失敗している。原因は `tests/repo/cli-verb-taxonomy.test.ts:60` の期待値が `["init", "show", "scaffold"]` のままで、`set-user` を含んでいないこと。同テストの期待値に `set-user` を足す修正が要る。この修正は evidence にない。
- `typecheck`、`test:integration`、`test:docs`、`lint:ts` などその他の runner 検証は通った。個票の作業内容の表の行 7（型チェック、全テスト、lint）は、親の検証が通るまで `open` のまま。
- `CHANGELOG.md` は未変更。個票の「CHANGELOG に書く事項」にある Added 2 件を反映する必要がある。
- Decided the command that writes the nickname: `specdojo config set-user --nickname &lt;name&gt;` (with `--dry-run`). It writes `user.nickname` into the main working tree's `.specdojo/specdojo.local.config.json` and keeps the file's other keys.
- `_ASSUMPTION_:` stage 2 also applies when `project_register_path` is unset or the register directory is missing; its next step is `register scaffold`. `missing-exec-settings` checks whether `run.exec_defaults` (default `.specdojo/exec-defaults.yaml`) and `agent_members_path` (default `.specdojo/agent-members.yaml`) exist. `missing-nickname` comes right after `config-error` in the caution order.
- Write the CHANGELOG entries from the wording in the ticket's 「CHANGELOG に書く事項」 section (two Added entries). `CHANGELOG.md` is unchanged.
- Work-table row 7 (type checks, full test suites, lint) stays `open` until the parent validations pass.
- `project/docs/.../execution/runs/register/PJR-EW25/.../pipeline-state.json` was changed by the runner, not by the executor.
- 適用外の検証: `npm run validate:history-links`（The project repository's package.json has no validate:history-links script (npm reports Missing script)）

## 4. 進め方

個票と決定（PJR-EVNR）に従い、設定・ブランチ・登録簿・handoff・受信箱・移行のお知らせを読む読み取り専用の `orchestrator brief` を追加した。`user.nickname` はローカル専用設定として分離し、名簿との照合を付けた。単体・統合テストと設定・コマンドのリファレンス更新も合わせて行った。
