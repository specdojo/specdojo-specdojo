---
specdojo:
  id: prj-0001:xer-pjr-en3c-20261227t010545z-2d6f0a9b
  type: exec-result
  task_id: PJR-EN3C
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-EN3C/20261227T010545Z-2d6f0a9b/plan.md
  started_at: "2026-12-27T01:05:56.654Z"
  completed_at: "2026-12-27T01:16:21.376Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `external_projects` の project への `register add` で `--section` / `--section-file` を使えるようにした。呼び出し元で組・ファイル・相手の版（0.10.0 以上）を検査し、絶対パスにして相手の CLI へ委譲する。単体テスト・統合テスト、日英のコマンドリファレンスとガイド、個票を更新した。テスト・型検査・lint は executor では実行しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:src/register/external-project.ts`: 変更
- `cli:tests/src/register/external-project.integration.test.ts`: 変更
- `cli:tests/src/register/external-project.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（区分は「追加」。`[Unreleased]` にはまだ「追加」の小節が無い）: 別のリポジトリの project（`external_projects`）への `register add` でも `--section` / `--section-file` を使えるようにしました。起票と章の記入が 1 件の commit で済みます。相手のリポジトリには SpecDojo 0.10.0 以上が必要です（PJR-EN3C）。
- 範囲外の気づき: 外部の project への単体の `register add` は、`--commit-type`・`--commit-scope`・`--target-path`・`--target-rulebook` を相手へ渡さず、エラーにもしない（以前からの動作）。起票するかは利用者が決める。
- project の worktree に、使わなかった編集用スクリプト `tmp/en3c.py` が残っている（実行も削除も許可されなかった）。`tmp/` は commit の対象外。不要なので削除してよい。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-EN3C` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch              | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-EN3C` | `cli`      | `feature/external-section-1227` | `exec/prj-0001-PJR-EN3C` | merged    | not applicable | `15f01a7eb3db8c7f76cdd6b0aba15b8947d7c395` | 2026-12-27T01:17:02.988Z |
| `prj-0001:PJR-EN3C` | `vscode`   | `develop`                       | `exec/prj-0001-PJR-EN3C` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T01:17:02.988Z |

<!-- markdownlint-enable MD013 -->
