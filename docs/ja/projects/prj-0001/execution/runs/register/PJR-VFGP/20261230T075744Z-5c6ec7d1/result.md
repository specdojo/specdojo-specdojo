---
specdojo:
  id: prj-0001:xer-pjr-vfgp-20261230t075744z-5c6ec7d1
  type: exec-result
  task_id: PJR-VFGP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VFGP/20261230T075744Z-5c6ec7d1/plan.md
  started_at: "2026-12-30T07:57:56.602Z"
  completed_at: "2026-12-30T08:10:59.170Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- exec run の開始時に、閉じて 7 日（設定 `run.log_retention_days`、false で無効）以上たった run の追跡していないログと計測を消し、件数を表示する処理を追加した。テスト、日英のガイドと設定リファレンス、設定の schema、個票を更新した。追加したテストは executor では実行しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/exec/run/register-command.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:src/exec/run-log-expiry.ts`: 追加
- `cli:src/shared/run-log-retention.ts`: 追加
- `cli:tests/src/exec/run-log-expiry.integration.test.ts`: 追加

## 3. 申し送り

- 判断の確認: 「止まっている run」は、閉じた項目でも `pipeline-state.json` に `running`・`failed`・`blocked`・`rate_limited` の段が残る run を指すと読み、ログを残した。そのため、やり直しで置き去りになった古い run のログはたまり続ける。これも消すかは量を見て判断する。
- 判断の確認: `deferred` は後で再開する状態のため、閉じたとは扱わない。
- `exec run --job` は job の run のログだけを片付ける。`--deliverable`・`--plan` の実行と、`SPECDOJO_SCHEDULE_PATH` でパスを直接指定した実行では消さない。
- 追加したテスト `cli:tests/src/exec/run-log-expiry.integration.test.ts` は、親の test-integration で初めて実行される。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-VFGP` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch            | exec branch                     | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------- | ------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-VFGP` | `cli`      | `feature/lighten-run-records` | `feature/expire-local-run-logs` | merged    | not applicable | `b655847617a40e0668420a79c57d75d36212434c` | 2026-12-30T08:11:27.425Z |
| `prj-0001:PJR-VFGP` | `vscode`   | `develop`                     | `feature/expire-local-run-logs` | unchanged | not applicable | not applicable (no changes)                | 2026-12-30T08:11:27.425Z |

<!-- markdownlint-enable MD013 -->
