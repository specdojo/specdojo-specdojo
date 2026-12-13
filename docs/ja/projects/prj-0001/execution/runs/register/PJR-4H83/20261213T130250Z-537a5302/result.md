---
specdojo:
  id: prj-0001:xer-pjr-4h83-20261213t130250z-537a5302
  type: exec-result
  task_id: PJR-4H83
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4H83/20261213T130250Z-537a5302/plan.md
  started_at: "2026-12-13T13:03:00.041Z"
  completed_at: "2026-12-13T13:21:11.062Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-4H83: cli に register update --approval-ref（update event の `approval_ref` 欄、記帳前の相手の側の検査）、coordinator-orchestrator の autopilot 更新に限った同じリポジトリの別の project・別のリポジトリへの委譲、coordinator grant（granted・skipped・refused、`coordinator.limits.daily_autopilot`、既定 10）を実装した。plan draft の上限も同じ設定を読む。単体テスト 14 件と 2 リポジトリの結合テスト 5 件を足し、コマンドリファレンス・設定リファレンス・設計の文書を直し、個票の作業内容と対応結果を書いた。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/register-events.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`: 変更
- `cli:src/commands/coordinator.ts`: 変更
- `cli:src/coordinator/collect.ts`: 変更
- `cli:src/coordinator/plan-runner.ts`: 変更
- `cli:src/coordinator/plan.ts`: 変更
- `cli:src/register/cross-project.ts`: 変更
- `cli:src/register/events.ts`: 変更
- `cli:src/register/external-project.ts`: 変更
- `cli:src/register/ref-snapshot.ts`: 変更
- `cli:src/register/update-command.ts`: 変更
- `cli:src/register/update.ts`: 変更
- `cli:src/shared/coordinator-config.ts`: 変更
- `cli:tests/src/shared/coordinator-config.test.ts`: 変更
- `cli:src/coordinator/approval.ts`: 追加
- `cli:src/coordinator/grant.ts`: 追加
- `cli:src/register/autopilot-update.ts`: 追加
- `cli:tests/src/coordinator/grant.integration.test.ts`: 追加
- `cli:tests/src/coordinator/grant.test.ts`: 追加

## 3. 申し送り

- 個票の完了条件「親の検証（`npm test` を含む）が通る」は親 runner の検証で確かめる。個票の作業内容の表の 7 行目（親の検証）は理由をメモに書いて `open` のまま残した。
- `CHANGELOG.md` は変えていない。区分: Added。行の文案: `coordinator grant` と `register update --approval-ref` を追加した。承認済みの実行計画の各項目に、同じリポジトリの別の project や別のリポジトリの project の autopilot を `coordinator-orchestrator` の名で付け、参照を update event の `approval_ref` に残す。相手の側は承認・要約値・期限・計画の表・`coordinated_by`・項目の状態と依存を記帳の前に確かめ、1 日の上限は `coordinator.limits.daily_autopilot`（既定 10）で数える。
- event の欄の判断: 既存の `reason` ではなく専用の欄 `approval_ref`（update の event だけ、形は `&lt;project&gt;:PJR-XXXX`）を `RegisterEventV1`・`validateRegisterEventShape`・`register-events.schema.yaml` に足した。理由: `reason` は人も書く自由記述なので、collect の `autopilot.approval_ref` と監査が文字列の解析に頼らないようにするため。計画の要約値は今までどおり close の `reason` の先頭に置く。
- 設計の文書の旧案（相手の側が `coordinated_by` に上限を写して小さい方を使う）は採らなかった。相手の側は自分の project の event しか読めず全体の数を数えられないため、1 日の上限は統括の側（`plan draft` と `grant`）だけで確かめる。相手の側にも上限を持たせるかは、FRTY の 5 番の子（統括の本文と agent の設定）で決める。
- `--approval-ref` は `--batch` と一緒に使えない（`UPDATE_ITEM_OPTIONS` で拒否する）。統括の付与は 1 件ずつ委ねるので不要と判断した。
- cli の変更は `--integration-branch cli=feature/coordinator` で統合する（個票の入力のとおり）。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links スクリプトが無い（lint:md、lint:md:changed、lint:fm、lint:fm:changed、lint:mermaid、lint:d2 だけで、いずれも親が実行する））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-4H83` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch    | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-4H83` | `cli`      | `feature/coordinator` | `exec/prj-0001-PJR-4H83` | merged    | not applicable | `37e91bcb9a05608d07e4528eb5ec607b5f2e0c38` | 2026-12-13T13:29:04.164Z |
| `prj-0001:PJR-4H83` | `vscode`   | `develop`             | `exec/prj-0001-PJR-4H83` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T13:29:04.164Z |

<!-- markdownlint-enable MD013 -->
