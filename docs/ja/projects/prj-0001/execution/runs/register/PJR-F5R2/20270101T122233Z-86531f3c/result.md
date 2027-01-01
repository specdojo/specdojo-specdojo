---
specdojo:
  id: prj-0001:xer-pjr-f5r2-20270101t122233z-86531f3c
  type: exec-result
  task_id: PJR-F5R2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-F5R2/20270101T122233Z-86531f3c/plan.md
  started_at: "2027-01-01T12:22:40.477Z"
  completed_at: "2027-01-01T12:35:23.384Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 上限で止まった schedule のタスクの再開を cli で直した。引き継ぎ先が元の担当と同じタスクは引き継ぎなしで再開し、準備の段で止まっても上限と段の記録を残し、別の者の unblock の後も claim の持ち主で完了まで進み、担当の食い違いで止まるときは block と再開の仕方を記録する。テストと日英の文書、個票の対応結果も更新した。テスト・型検査・lint は executor では流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:src/exec/run/lifecycle-commands.ts`: 変更
- `cli:src/exec/run/schedule-prepare.ts`: 変更
- `cli:src/exec/run/schedule-task.ts`: 変更
- `cli:src/exec/run/shared.ts`: 変更
- `cli:tests/src/exec/pipeline-e2e-fixture.ts`: 変更
- `cli:tests/src/exec/run/pinned-rate-limit.test.ts`: 変更
- `cli:tests/src/exec/pipeline-e2e-resume-limit.integration.test.ts`: 追加

## 3. 申し送り

- 追加したテスト（pipeline-e2e-resume-limit.integration.test.ts と pinned-rate-limit.test.ts）は executor では実行していない。親の検証 cli:test-integration・cli:test-unit・cli:typecheck・cli:lint-ts の結果で、完了条件の「関係するテストが通る」を確かめる。
- 準備の失敗の原因が直らない間は、定時の exec resume --due が毎回同じタスクを試して失敗する。上限の記録を残して再開できるようにしたためで、agent は起動しない。
- この直しより前に上限の記録を失って blocked になったタスクは、自動では戻らない。
- CHANGELOG に書く事項（不具合修正）: exec resume で --fallback-executor-by・--fallback-reporter-by が元の担当と同じタスクが混じると、そのタスクが再開できず上限の記録も失う問題を直した。そのタスクは案内を出し、引き継ぎなしで再開する。
- CHANGELOG に書く事項（不具合修正）: exec resume が agent の起動前に止まったとき、上限と止まった段の記録を残し、もう一度再開できるようにした。
- CHANGELOG に書く事項（不具合修正）: claim の持ち主と違う人や agent が exec unblock した後の exec resume が、agent の作業の後で止まって統合されない問題を直した。
- CHANGELOG に書く事項（不具合修正）: agent の実行中に claim の持ち主が変わって統合の前に止まったとき、doing のまま残さず、block と再開の仕方を記録するようにした。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-F5R2` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch            | exec branch                                 | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------- | ------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-F5R2` | `cli`      | `feature/exec-recovery-fixes` | `feature/resume-after-limit-actor-mismatch` | merged    | not applicable | `0c064ceadab3ba37b5d32bec1142de6f5c583e01` | 2027-01-01T12:35:53.996Z |
| `prj-0001:PJR-F5R2` | `vscode`   | `develop`                     | `feature/resume-after-limit-actor-mismatch` | unchanged | not applicable | not applicable (no changes)                | 2027-01-01T12:35:53.996Z |

<!-- markdownlint-enable MD013 -->
