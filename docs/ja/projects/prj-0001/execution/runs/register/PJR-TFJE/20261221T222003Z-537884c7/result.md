---
specdojo:
  id: prj-0001:xer-pjr-tfje-20261221t222003z-537884c7
  type: exec-result
  task_id: PJR-TFJE
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-TFJE/20261221T222003Z-537884c7/plan.md
  started_at: "2026-12-21T22:22:43.092Z"
  completed_at: "2026-12-21T22:30:18.139Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 外部 I/F の索引・コンテキスト図・CDFD の全体概要・実行の CDSD に残る古い記述 4 件を、実装と PJR-H8HW で直した文書に合わせた。根拠の表、`cli:package.json` を直す案、CHANGELOG に書く事項、残課題を個票に書いた。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-overview.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-execution.md`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-index.yaml`: 変更
- `cli:docs/ja/product/030-architecture/010-c4/cxd-specdojo.md`: 変更

## 3. 申し送り

- 人の判断（保護された設定の変更案）: `cli:package.json` の `validate:schema:job-run` は旧配置の `execution/jobs/runs/*.json` だけを検査し、新しい置き場の記録は検査なしで合格する。`--data "docs/ja/**/execution/runs/job/*/*/job-run.json"` を足し、旧配置の `--data` も残して両方を検査する案を個票の対応結果に書いた。worktree に job run の記録が無いため、実際の記録では試していない。採るまでは、`cdsd-execution` の受入条件にある job run の schema 検証は新しい置き場の記録を確かめない。
- 人の判断: リモートの認証方式・権限範囲の標準と、gh の書き込みを SpecDojo が担うかは未決のまま残した。
- 別の古い記述: `cdfd-overview` の実行計画・実行記録の保管先に `execution/exec/plans/`・`execution/exec/results/`・`execution/exec/evidence/` が残る。今の置き場は `execution/runs/` の下である。本項目の直すことに無いため変えていない。別の項目で直す。
- CHANGELOG に書く事項: 製品の文書 4 件（外部 I/F の索引、コンテキスト図、CDFD の全体概要、実行の CDSD）を、git によるリモートとの同期の契約と、job run の今の置き場に合わせた。
- 適用外の検証: `npm run validate:history-links`（個票を変更した project リポジトリの `package.json` に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-TFJE` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                            | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-TFJE` | `cli`      | `feature/prj-0001/product-docs-stale-facts-2` | `exec/prj-0001-PJR-TFJE` | merged    | not applicable | `ae8c170bfb3b5147265988eecfb7626b42bb4507` | 2026-12-21T22:31:25.110Z |
| `prj-0001:PJR-TFJE` | `vscode`   | `develop`                                     | `exec/prj-0001-PJR-TFJE` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T22:31:25.110Z |

<!-- markdownlint-enable MD013 -->
