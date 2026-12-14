---
specdojo:
  id: prj-0001:xer-pjr-v01a-20261214t222023z-2d78857d
  type: exec-result
  task_id: PJR-V01A
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-V01A/20261214T222023Z-2d78857d/plan.md
  started_at: "2026-12-14T22:20:30.235Z"
  completed_at: "2026-12-14T22:25:02.596Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- `orchestrator attach` が `node-pty` を読めずに `launch` へ切り替えるときの案内、`doctor` の `node-pty` の確かめ (警告のみ)、読み込みを差し替えたテスト、統括のガイドとコマンドリファレンス、個票を更新した。テスト・型検査・lint は親の検証に任せ、executor では実行していない。変更ファイル: `cli:src/orchestrator/attach.ts`、`cli:src/doctor/doctor.ts`、`cli:src/commands/doctor.ts`、`cli:tests/src/orchestrator/attach.test.ts`、`cli:tests/src/doctor/doctor.test.ts`、`cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`、`cli:docs/ja/specdojo/references/command-reference.md`、`docs/ja/projects/prj-0001/controls/project-register/pjr-v01a-attach-node-pty-hint.md`。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/commands/doctor.ts`: 変更
- `cli:src/doctor/doctor.ts`: 変更
- `cli:src/orchestrator/attach.ts`: 変更
- `cli:tests/src/doctor/doctor.test.ts`: 変更
- `cli:tests/src/orchestrator/attach.test.ts`: 変更

## 3. 申し送り

- npm は `optionalDependencies` の導入に失敗すると package を取り除くため、その場合は `npm rebuild node-pty` では直らない。案内には「`node-pty` 自体が無ければ `specdojo` を入れ直す」を添えた。
- Alpine などの組み立て済みバイナリが無い実機では、案内の手順で直ることを確かめていない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの `package.json` に `validate:history-links` script が無い。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-V01A` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch    | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-V01A` | `cli`      | `feature/coordinator` | `exec/prj-0001-PJR-V01A` | merged    | not applicable | `7a4b391d6b1ea31efe71c92d4c59fd4d41a0b76b` | 2026-12-14T22:32:26.065Z |
| `prj-0001:PJR-V01A` | `vscode`   | `develop`             | `exec/prj-0001-PJR-V01A` | unchanged | not applicable | not applicable (no changes)                | 2026-12-14T22:32:26.065Z |

<!-- markdownlint-enable MD013 -->
