---
specdojo:
  id: prj-0001:xer-pjr-jh5t-20270101t160412z-09dbbcff
  type: exec-result
  task_id: PJR-JH5T
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-JH5T/20270101T160412Z-09dbbcff/plan.md
  started_at: "2027-01-01T16:04:23.901Z"
  completed_at: "2027-01-01T16:09:37.638Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 作業場所の片付けの失敗（schedule は中断、登録項目は審査待ちのまま失敗）と枝の削除だけの失敗（警告で続行）を分けて書き、実装に合わせた。帳票仕様の `rtn-weekly-report` の古い記述 3 か所も直し、同じことを書くステータス定義・帳票の索引・業務受入条件をそろえた。根拠と、読んで変えなかった文書は個票の対応結果に記載した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-parallel-main-promotion.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-judgment-integration.md`: 変更
- `cli:docs/ja/product/010-business-specs/040-user-interface-model/bds-index.md`: 変更
- `cli:docs/ja/product/010-business-specs/040-user-interface-model/bds-progress-report.md`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-reporting.md`: 変更

## 3. 申し送り

- `bds-progress-report` の「Job の定義への反映」の行は、`job-weekly-report` に agent の指名と統合前の review が無いと書くが、今の定義にはどちらもある。完了条件の 3 か所ではないので直していない。
- PJR-3TMC は `rtn-weekly-report` が無効のまま残っている前提である。定義は commit `ada32c755` で削除済みなので、定期起動を再び設けるかを PM が決め、個票を更新するか取りやめる必要がある。
- `exec-operation-guide` の「統合段だけの再開」は、merge 済みの場合の登録項目の完了の記録を `register review` と書くが、実装は審査待ちを記録し直さない。ガイドは対象の外なので直していない。
- schedule で統合だけをやり直す再開が検査を流し直さない件は、個票の入力のとおり変えていない。
- 完了条件の、変えた文書と読んで変えなかった文書の一覧、根拠のファイルは、個票 PJR-JH5T の対応結果にある。根拠は `cli:src/exec/run/schedule-task.ts`、`cli:src/exec/run/schedule-integrate.ts`、`cli:src/exec/run/register-finalize.ts`、`cli:src/exec/run/register-resume.ts`、`cli:src/exec/worktree-ops-lifecycle.ts`、`cli:src/exec/task-repos.ts`、`cli:src/exec/run/job.ts`。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-JH5T` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                          | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-JH5T` | `cli`      | `develop`          | `feature/align-cleanup-failure-docs` | merged    | not applicable | `27ba9ce61a438f6c78cb2355e6c695fcd3a8f01d` | 2027-01-01T16:10:16.190Z |
| `prj-0001:PJR-JH5T` | `vscode`   | `develop`          | `feature/align-cleanup-failure-docs` | unchanged | not applicable | not applicable (no changes)                | 2027-01-01T16:10:16.190Z |

<!-- markdownlint-enable MD013 -->
