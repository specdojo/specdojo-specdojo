---
specdojo:
  id: prj-0001:xer-pjr-qtpk-20261228t060230z-95879134
  type: exec-result
  task_id: PJR-QTPK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QTPK/20261228T060230Z-95879134/plan.md
  started_at: "2026-12-28T06:04:52.497Z"
  completed_at: "2026-12-28T10:15:56.243Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 再開の指示の残りを終えた。`register update` の `--read-only` の説明に合わせて画面の見本 2 件を直し、`confirm.integration.test.ts` の `import()` の型を `import type` に直し、英語版リファレンス（orchestrator・register）の `source_hash` を今の日本語版から計算し直した。setup の `source_hash` は一致を確認した。今回確かめたのはこの 5 ファイルと 3 組のハッシュで、テスト・型検査・lint は親の検証に委ねる。前の試行の実装の変更は読み直していない。この項目で変えたファイルの全部: `docs/ja/projects/prj-0001/controls/project-register/pjr-qtpk-new-command-findings.md`、`cli:docs/en/specdojo/references/command-reference-orchestrator.md`、`cli:docs/en/specdojo/references/command-reference-register.md`、`cli:docs/en/specdojo/references/command-reference-setup.md`、`cli:docs/ja/specdojo/references/command-reference-orchestrator.md`、`cli:docs/ja/specdojo/references/command-reference-register.md`、`cli:docs/ja/specdojo/references/command-reference-setup.md`、`cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml`、`cli:src/commands/guarded-push.ts`、`cli:src/git/github-checks.ts`、`cli:src/git/guarded-push.ts`、`cli:src/kata/command.ts`、`cli:src/kata/confirm.ts`、`cli:src/register/batch.ts`、`cli:src/register/create-commands.ts`、`cli:src/register/update-command.ts`、`cli:tests/src/git/github-checks.test.ts`、`cli:tests/src/git/guarded-push.integration.test.ts`、`cli:tests/src/git/guarded-push.test.ts`、`cli:tests/src/kata/confirm.integration.test.ts`、`cli:tests/src/register/batch.integration.test.ts`、`cli:tests/src/register/read-only.test.ts`、`cli:tests/src/shared/command-shape.snapshot.json`、`cli:tests/fixtures/register-locale/ja-screens.snap`、`cli:tests/fixtures/register-locale/en-screens.snap`。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:src/commands/guarded-push.ts`: 変更
- `cli:src/git/github-checks.ts`: 変更
- `cli:src/git/guarded-push.ts`: 変更
- `cli:src/kata/command.ts`: 変更
- `cli:src/kata/confirm.ts`: 変更
- `cli:src/register/batch.ts`: 変更
- `cli:src/register/create-commands.ts`: 変更
- `cli:src/register/update-command.ts`: 変更
- `cli:tests/fixtures/register-locale/en-screens.snap`: 変更
- `cli:tests/fixtures/register-locale/ja-screens.snap`: 変更
- `cli:tests/src/git/github-checks.test.ts`: 変更
- `cli:tests/src/git/guarded-push.integration.test.ts`: 変更
- `cli:tests/src/git/guarded-push.test.ts`: 変更
- `cli:tests/src/kata/confirm.integration.test.ts`: 変更
- `cli:tests/src/register/batch.integration.test.ts`: 変更
- `cli:tests/src/register/read-only.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（追加）: `kata confirm` は `kata_locale` の置き場の型も確定できる。`wait-checks` と `guarded-push --wait-checks` は、検査の失敗を終了コード 7、検査を取得できないときを 8 で返し、時間を `&lt;duration&gt;` でも受け付ける。`--wait-checks` なしの `--checks-*` は拒否する。`--read-only` は `--approach`・`--target` のほか `--target-path`・`--target-rulebook`・`--source` とも併用できない（個票の記載では、今の CHANGELOG の文は前の 2 つだけを挙げている）。
- CHANGELOG に書く事項（変更）: `kata` のコマンド（`list`・`show`・`status`・`eject`・`install`）が、誤りを標準出力ではなく標準エラーに出す。終了コードは変わらない。
- 次の作業: 公開の前に、オーケストレーターが実際の commit（検査の成功と失敗）で `wait-checks` を流し、終了コード 0 と 7 で終わることを確かめる。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-QTPK` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                    | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-QTPK` | `cli`      | `feature/next-0230` | `feature/new-command-findings` | merged    | not applicable | `494855de27e04a99915374b7b81c34d8e9fedfcd` | 2026-12-28T10:16:28.677Z |
| `prj-0001:PJR-QTPK` | `vscode`   | `develop`           | `feature/new-command-findings` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T10:16:28.677Z |

<!-- markdownlint-enable MD013 -->
