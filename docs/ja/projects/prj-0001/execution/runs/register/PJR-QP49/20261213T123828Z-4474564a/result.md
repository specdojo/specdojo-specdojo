---
specdojo:
  id: prj-0001:xer-pjr-qp49-20261213t123828z-4474564a
  type: exec-result
  task_id: PJR-QP49
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QP49/20261213T123828Z-4474564a/plan.md
  started_at: "2026-12-13T12:39:38.118Z"
  completed_at: "2026-12-13T12:52:11.456Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- coordinator plan draft/approve、期限・要約値の検証関数、コマンドリファレンスの章、単体・結合テストを cli に実装し、設計文書の上限の記述を直した。register add --commit が予約名 coordinator-orchestrator をロックの段で拒否する不具合も直した。個票の作業内容と対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/commands/coordinator.ts`: 変更
- `cli:src/register/core.ts`: 変更
- `cli:src/register/register.ts`: 変更
- `cli:src/commands/coordinator-plan.ts`: 追加
- `cli:src/coordinator/plan-runner.ts`: 追加
- `cli:src/coordinator/plan.ts`: 追加
- `cli:tests/src/coordinator/plan.integration.test.ts`: 追加
- `cli:tests/src/coordinator/plan.test.ts`: 追加

## 3. 申し送り

- cli の変更は --integration-branch cli=feature/coordinator で統合すること。
- 親の検証（全体の npm test）は未実行。executor は対象のテストと lint だけを走らせた。
- CHANGELOG.md は変えていない。区分は Added、行の文案は個票の対応結果に書いた。
- 計画の 1 日 10 件の検査は固定値（`PLAN_DAILY_LIMIT`）。`coordinator.limits.daily_autopilot` の設定の読み込みは 4 番の子（grant）で行う。
- plan draft は --epic を省略すると open の epic が 1 つのときだけその epic を使う。epic が複数あるときは --epic の指定が要る。
- plan draft の起票の owner は PO、priority は high に固定した。変えたい場合は設計を決めてから直す。
- project リポジトリに validate:history-links のスクリプトが無く、個票に対しては実行できなかった。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links のスクリプトが無く、実行できなかった。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-QP49` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch    | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-QP49` | `cli`      | `feature/coordinator` | `exec/prj-0001-PJR-QP49` | merged    | not applicable | `3afc220be4646c891499542b919d971529871088` | 2026-12-13T12:59:36.081Z |
| `prj-0001:PJR-QP49` | `vscode`   | `develop`             | `exec/prj-0001-PJR-QP49` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T12:59:36.081Z |

<!-- markdownlint-enable MD013 -->
