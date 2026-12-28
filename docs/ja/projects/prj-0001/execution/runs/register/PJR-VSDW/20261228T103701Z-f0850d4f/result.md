---
specdojo:
  id: prj-0001:xer-pjr-vsdw-20261228t103701z-f0850d4f
  type: exec-result
  task_id: PJR-VSDW
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VSDW/20261228T103701Z-f0850d4f/plan.md
  started_at: "2026-12-28T10:39:58.112Z"
  completed_at: "2026-12-28T11:00:58.190Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `.env` を環境変数へ取り込む処理と、その呼び出し・取り込まない名前の一覧を消した。`doctor` に、`.env` に残る `SPECDOJO_` の設定と agent CLI の鍵の名前だけを示す警告を足し、テストと日英の文書を直した。テストは executor では実行しておらず、親の検証で確かめる。`dotenv` の依存の行は保護された設定のため残っている。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-index.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:src/build/build.ts`: 変更
- `cli:src/catalog/catalog.ts`: 変更
- `cli:src/dashboard/dashboard.ts`: 変更
- `cli:src/dashboard/timeline.ts`: 変更
- `cli:src/docs/index-command.ts`: 変更
- `cli:src/docs/yaml-pages-command.ts`: 変更
- `cli:src/doctor/doctor.ts`: 変更
- `cli:src/exec/project.ts`: 変更
- `cli:src/git/git.ts`: 変更
- `cli:src/job/definition.ts`: 変更
- `cli:src/migrations/migrate-record-layout.ts`: 変更
- `cli:src/migrations/migrate-records.ts`: 変更
- `cli:src/migrations/migrate-run-records.ts`: 変更
- `cli:src/project/command.ts`: 変更
- `cli:src/project/playbook.ts`: 変更
- `cli:src/register/core.ts`: 変更
- `cli:src/routine/definition.ts`: 変更
- `cli:src/schedule/schedule.ts`: 変更
- `cli:src/shared/agent-cli.ts`: 変更
- `cli:src/shared/env-file.ts`: 変更
- `cli:src/shared/kata-locale.ts`: 変更
- `cli:src/shared/messages/en.ts`: 変更
- `cli:src/shared/messages/ja.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:src/watch/watch.ts`: 変更
- `cli:tests/src/commands/build.test.ts`: 変更
- `cli:tests/src/commands/deprecated-options.test.ts`: 変更
- `cli:tests/src/doctor/doctor.test.ts`: 変更
- `cli:tests/src/exec/agent-env-and-shared-config.integration.test.ts`: 変更
- `cli:tests/src/git/git.test.ts`: 変更
- `cli:tests/src/shared/env-file.test.ts`: 変更
- `cli:tests/src/shared/specdojo-config-env.test.ts`: 変更

## 3. 申し送り

- `dotenv` の依存は、executor が保護された設定を変えられないため残っている。統合の後に次を消す（`npm uninstall dotenv` でも同じ）。`cli:package.json` の `dependencies` の `"dotenv": "^18.0.10",`。`cli:package-lock.json` の `packages[""].dependencies` の `"dotenv": "^18.0.10",` と、`"node_modules/dotenv": { ... }` の項目全体。`src`・`tests`・`tools`・`packages`・`templates` に `dotenv` を使う所が無いことは検索で確かめた。
- CHANGELOG に書く事項（変更）: リポジトリ直下の `.env` を環境変数へ取り込まなくなった。作業ツリーに agent が書いた `.env` の値が、後で起動する agent・親の検証・hook に渡ることを防ぐ。
- CHANGELOG に書く事項（移行の注意）: `.env` に agent の API の鍵や `SPECDOJO_` で始まる設定を書いていた場合は、`specdojo` を起動する側の環境変数へ移す。`specdojo doctor` が、残っている名前を値を出さずに示す。依存の行を消した場合は、`dotenv` を外したことも書く。
- `_ASSUMPTION_:` `doctor` が見る鍵の名前（`cli:src/shared/agent-cli.ts` の `AGENT_CLI_CREDENTIAL_NAMES`）に、Copilot CLI が読む `GH_TOKEN`・`GITHUB_TOKEN` を含めた。ほかの用途で `.env` に書いている利用者にも案内が出る。OpenCode は代表的な名前だけにした。不要なら一覧から外す。
- `cli:src/shared/env-file.ts` は消さず、`.env` に書かれた名前だけを返す `doctor` 用の関数に置き換えた。値は返さず、環境変数にも入れない。
- 使わなかった作業用スクリプト `tmp/vsdw-edit.mjs` が project の作業ツリーに残っている。`rm` に承認が必要で消せなかった。`tmp/` の下のため commit には入らない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` の script が無い（実行すると Missing script になる））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-VSDW` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                   | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ----------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-VSDW` | `cli`      | `hotfix/0.22.3`    | `feature/stop-loading-dotenv` | merged    | not applicable | `2a2d993e4bdf7d0c973b3281610ac0867df1e210` | 2026-12-28T11:01:44.504Z |
| `prj-0001:PJR-VSDW` | `vscode`   | `develop`          | `feature/stop-loading-dotenv` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T11:01:44.504Z |

<!-- markdownlint-enable MD013 -->
