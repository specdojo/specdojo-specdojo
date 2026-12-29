---
specdojo:
  id: prj-0001:xer-pjr-m54h-20261229t021713z-830ebfe0
  type: exec-result
  task_id: PJR-M54H
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-M54H/20261229T021713Z-830ebfe0/plan.md
  started_at: "2026-12-29T02:17:24.182Z"
  completed_at: "2026-12-29T02:32:37.858Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 未知の欄が残る登録項目の実行拒否と更新案内、対象項目だけのスキップ、回帰テスト、日英文書を追加しました。整形・文書検査は通過し、全件テストと lint は親 runner に委ねています。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:src/exec/register.ts`: 変更
- `cli:src/exec/run/in-place.ts`: 変更
- `cli:src/exec/run/lifecycle-commands.ts`: 変更
- `cli:src/exec/run/register-core.ts`: 変更
- `cli:src/exec/run/register-mode.ts`: 変更
- `cli:src/exec/run/register-resume.ts`: 変更
- `cli:src/exec/run/register-worktree.ts`: 変更
- `cli:src/exec/smoke.ts`: 変更
- `cli:src/exec/trial-commands.ts`: 変更
- `cli:src/orchestrator/night.ts`: 変更
- `cli:src/register/execution.ts`: 追加
- `cli:tests/src/exec/register-unknown-fields.test.ts`: 追加

## 3. 申し送り

- CHANGELOG に書く事項: 0.22.5 で、記帳の最新値に未知の欄が残る登録項目の plan 生成・実行・再開を止め、項目・欄名・CLI の更新方法を案内する。複数指定と夜間実行は該当項目だけを飛ばす。後の記帳で空に戻された欄は止めず、表示・更新・同期の前方互換性を維持する。0.22.4 以前の CLI の実行は防げない。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-M54H` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                                    | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ---------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-M54H` | `cli`      | `hotfix/0.22.5`    | `feature/refuse-run-on-unknown-register-field` | merged    | not applicable | `7249d543af89c7f0e7abd288a58b1bd49e73565b` | 2026-12-29T02:33:09.153Z |
| `prj-0001:PJR-M54H` | `vscode`   | `develop`          | `feature/refuse-run-on-unknown-register-field` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T02:33:09.153Z |

<!-- markdownlint-enable MD013 -->
