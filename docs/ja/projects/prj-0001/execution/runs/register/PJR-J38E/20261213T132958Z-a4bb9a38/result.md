---
specdojo:
  id: prj-0001:xer-pjr-j38e-20261213t132958z-a4bb9a38
  type: exec-result
  task_id: PJR-J38E
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-J38E/20261213T132958Z-a4bb9a38/plan.md
  started_at: "2026-12-13T13:30:13.837Z"
  completed_at: "2026-12-13T13:35:01.180Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- coordinator dashboard コマンドを cli に追加し、単体テスト・リファレンス・設計ガイド・個票を更新した。親の検証は親 runner が実行する。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/commands/coordinator.ts`: 変更
- `cli:src/coordinator/dashboard.ts`: 追加
- `cli:tests/src/coordinator/dashboard.test.ts`: 追加

## 3. 申し送り

- 方式: 既存の dashboard build は広げず、collect の結果を使う新コマンド coordinator dashboard を追加した（理由は個票の対応結果に記載）。
- CHANGELOG.md は変更していない。区分 Added、行案: `coordinator dashboard`: 管理する project をまたぐ進み具合（状態別の件数・期限超過・依存で停止・autopilot・受信箱）を表で出す。
- 親の検証（npm test を含む）は親 runner の実行を待つ。cli の変更は --integration-branch cli=feature/coordinator で統合する。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-J38E` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch    | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-J38E` | `cli`      | `feature/coordinator` | `exec/prj-0001-PJR-J38E` | merged    | not applicable | `aae86ab1b3f963815435d78b7be60b7bf85bd4a9` | 2026-12-13T13:43:09.243Z |
| `prj-0001:PJR-J38E` | `vscode`   | `develop`             | `exec/prj-0001-PJR-J38E` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T13:43:09.243Z |

<!-- markdownlint-enable MD013 -->
