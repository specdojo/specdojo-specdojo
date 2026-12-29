---
specdojo:
  id: prj-0001:xer-pjr-aa2k-20261229t173151z-d76031e1
  type: exec-result
  task_id: PJR-AA2K
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AA2K/20261229T173151Z-d76031e1/plan.md
  started_at: "2026-12-29T17:32:08.430Z"
  completed_at: "2026-12-29T18:08:39.719Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 失敗した3件で再開時に成果物を書き換えるよう準備を修正し、成果物の内容と統合成功の検査を追加した。既存の成功テストと準備処理を共通化し、個票へ検証結果を記録した。指定テストは sandbox の Git 起動拒否で準備段階に停止した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:src/exec/run/register-core.ts`: 変更
- `cli:src/exec/run/register-mode.ts`: 変更
- `cli:src/exec/run/register-resume.ts`: 変更
- `cli:src/exec/run/shared.ts`: 変更
- `cli:tests/src/exec/register-pipeline-e2e.integration.test.ts`: 変更
- `cli:tests/src/exec/register-resume-from-integration.integration.test.ts`: 変更
- `cli:tests/src/exec/run/pinned-rate-limit.test.ts`: 変更

## 3. 申し送り

- cli で指定の統合テストを実行したが、8件とも fixture の git init が spawnSync git EPERM で拒否され、テスト本体へ進めなかった。親 runner の cli:test-integration で、成果物準備を修正した3件を含む合否を確認する。
- カタログ検証は終了コード0。変更対象外の参照文書が見つからず、`based_on` を検証できない警告が出た。
- CHANGELOG に書く事項: 区分 Fixed。exec の設定済み fallback が使用する agent と同じ場合は、案内を出して fallback なしで進める。CLI で同じ agent を明示した場合は引き続き拒否し、再開時の fallback 指定エラーでは --resume-note を plan に追記しない。CHANGELOG 自体は変更していない。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script が存在しない。）
- 人の確認が必要: `npx vitest run --config vitest.integration.config.ts tests/src/exec/register-resume-from-integration.integration.test.ts`（cli で実行したが、8件とも fixture の Git 起動が spawnSync git EPERM で拒否された。sandbox 外の親 runner で確認が必要。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-AA2K` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                               | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ----------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-AA2K` | `cli`      | `hotfix/0.23.1`    | `feature/default-fallback-same-as-pinned` | merged    | not applicable | `65a20b8c8352c907497c067e1ceca19a554a402c` | 2026-12-29T18:09:17.457Z |
| `prj-0001:PJR-AA2K` | `vscode`   | `develop`          | `feature/default-fallback-same-as-pinned` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T18:09:17.457Z |

<!-- markdownlint-enable MD013 -->
