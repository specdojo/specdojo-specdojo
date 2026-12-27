---
specdojo:
  id: prj-0001:xer-pjr-cr0d-20261226t235423z-13aa386d
  type: exec-result
  task_id: PJR-CR0D
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CR0D/20261226T235423Z-13aa386d/plan.md
  started_at: "2026-12-26T23:54:33.393Z"
  completed_at: "2026-12-27T00:08:31.772Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 計画の todo が使う 5 つのコマンドを agent の許可一覧に足し、commit の付いた形は拒むようにした。plan の文に出るコマンドと日英のリファレンスの一覧が許可一覧に合うことをテストで固定した。実際の agent での確認は未実施。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:src/shared/agent-role.ts`: 変更
- `cli:src/shared/messages/en.ts`: 変更
- `cli:src/shared/messages/ja.ts`: 変更
- `cli:tests/src/commands/agent-role-guard.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（区分: 変更、`[Unreleased]` の PJR-0ETK の項に足す）: 計画の todo（`catalog-planning`・`strategy-planning`）の plan が使う `catalog plan prompt`・`catalog plan scaffold`・`catalog scaffold`・`schedule strategy generate`・`schedule build` は、agent の環境でも通します（PJR-CR0D）。
- plan の文に出る `exec claim`・`exec complete`・`deliverable scaffold`（context の担当者が流す）と `grade run`（採点し直し）は、承認の範囲外のため agent には通さない。流す人を文に書き、テストに例外として並べた。
- 計画の todo を実際の agent に流す確認と、実物の CLI に `SPECDOJO_AGENT_ROLE` を付けて 5 つのコマンドを起動する確認は未実施。CLI のソースからの起動に承認が要り、executor では実行できなかった。統合の後に人かオーケストレーターが確かめる。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script が無い）
- 人の確認が必要: `SPECDOJO_AGENT_ROLE=executor specdojo schedule strategy generate --project &lt;project-id&gt; --track &lt;track&gt; --dry-run`（変更後の CLI に agent の目印を付け、5 つのコマンドが通ることと、計画の todo が実際の agent で進むことを確かめる。executor の環境では CLI のソースからの起動に承認が要る）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CR0D` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CR0D` | `cli`      | `feature/next-1227` | `exec/prj-0001-PJR-CR0D` | merged    | not applicable | `b06c350e403b976d6b672a597564e99529ffccd8` | 2026-12-27T00:09:44.233Z |
| `prj-0001:PJR-CR0D` | `vscode`   | `develop`           | `exec/prj-0001-PJR-CR0D` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T00:09:44.233Z |

<!-- markdownlint-enable MD013 -->
