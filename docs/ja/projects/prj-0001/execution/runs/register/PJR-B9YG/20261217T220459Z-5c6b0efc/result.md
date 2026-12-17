---
specdojo:
  id: prj-0001:xer-pjr-b9yg-20261217t220459z-5c6b0efc
  type: exec-result
  task_id: PJR-B9YG
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-B9YG/20261217T220459Z-5c6b0efc/plan.md
  started_at: "2026-12-17T22:05:27.364Z"
  completed_at: "2026-12-17T22:30:35.837Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `cli:src/orchestrator/attach-fetch.ts` の git の起動の環境を `gitEnvironment()` から作るように直し、git の環境の隔離のテストが落ちた原因を取り除いた。この修正の後の単体テストは executor の中では流せていないため、親の `cli:test-unit` で確かめる。前回のログでは、ほかに失敗は無かった。個票の検証の節にこの経緯を書き足した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/commands/orchestrator.ts`: 変更
- `cli:src/orchestrator/attach-notify.ts`: 変更
- `cli:src/orchestrator/attach-watch-process.ts`: 変更
- `cli:src/orchestrator/attach-watch.ts`: 変更
- `cli:src/orchestrator/attach.ts`: 変更
- `cli:src/register/changes-command.ts`: 変更
- `cli:src/register/changes.ts`: 変更
- `cli:src/shared/register-branch.ts`: 変更
- `cli:tests/src/orchestrator/attach.test.ts`: 変更
- `cli:src/orchestrator/attach-fetch.ts`: 追加
- `cli:src/register/requests.ts`: 追加
- `cli:tests/helpers/register-requests-fixture.ts`: 追加
- `cli:tests/src/orchestrator/attach-fetch.integration.test.ts`: 追加
- `cli:tests/src/register/requests.integration.test.ts`: 追加

## 3. 申し送り

- 実際の TUI での通知の確かめ（オーケストレーター）: `npm run orch:opus:attach` で起動し、自分の記帳では通知が入らないこと、ほかの project からの起票と、ほかの人の起票で `register に依頼` の 1 行が入ることを確かめる（個票の「残る確かめと申し送り」を参照）。
- 修正の後の `tests/src/shared/git-environment-isolation.test.ts` の合否は、親の `cli:test-unit` で確かめる（executor の中ではテストの起動に承認が必要で流せなかった）。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` のスクリプトが無い（npm error Missing script））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-B9YG` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                   | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-B9YG` | `cli`      | `feature/prj-0001/notify-inbox-only` | `exec/prj-0001-PJR-B9YG` | merged    | not applicable | `ed7735dfd316110442995620366eea558b761715` | 2026-12-17T22:38:29.836Z |
| `prj-0001:PJR-B9YG` | `vscode`   | `develop`                            | `exec/prj-0001-PJR-B9YG` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T22:38:29.836Z |

<!-- markdownlint-enable MD013 -->
