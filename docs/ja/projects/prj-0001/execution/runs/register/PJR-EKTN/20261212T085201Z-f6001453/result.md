---
specdojo:
  id: prj-0001:xer-pjr-ektn-20261212t085201z-f6001453
  type: exec-result
  task_id: PJR-EKTN
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-EKTN/20261212T085201Z-f6001453/plan.md
  started_at: "2026-12-12T08:52:12.610Z"
  completed_at: "2026-12-12T09:23:05.300Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- routine の失敗記録をローカル保存する仕様に合わせ、失敗テストを修正。ローカル JSON の保存、Git 呼び出しなし、ロック解放を検査する期待値とし、判断理由を個票へ記録した。今回の追加変更は該当テストと個票のみ。

## 2. 変更ファイル

- `cli:docs/ja/product/040-system-design/sysd-job-execution.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/routine-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/routine.schema.yaml`: 変更
- `cli:src/exec/run/job.ts`: 変更
- `cli:src/exec/worktree-ops-commit.ts`: 変更
- `cli:src/register/push-check.ts`: 変更
- `cli:src/routine/definition.ts`: 変更
- `cli:src/routine/failure.ts`: 変更
- `cli:src/routine/routine.ts`: 変更
- `cli:src/routine/sync.ts`: 変更
- `cli:src/shared/register-branch.ts`: 変更
- `cli:src/shared/register-merge.ts`: 変更
- `cli:src/shared/specdojo-config.ts`: 変更
- `cli:src/shared/specdojo-gitignore.ts`: 変更
- `cli:tests/src/exec/job-worktree.integration.test.ts`: 変更
- `cli:tests/src/exec/worktree-ops.test.ts`: 変更
- `cli:tests/src/register/register-routine-migration.integration.test.ts`: 変更
- `cli:tests/src/register/sync-branches.integration.test.ts`: 変更
- `cli:tests/src/routine/execution.test.ts`: 変更
- `cli:tests/src/routine/routine-sync.integration.test.ts`: 変更
- `cli:tests/src/routine/storage.test.ts`: 変更
- `cli:tests/src/routine/sync.test.ts`: 変更
- `cli:tests/src/shared/specdojo-gitignore.test.ts`: 変更
- `cli:src/shared/local-execution-records.ts`: 追加

## 3. 申し送り

- 親検証の失敗は旧仕様の期待値が残っていたためと判断した。`recordRoutineFailure` の実装は変更せず、`execution.test.ts` の名前・期待値を新仕様に合わせた。単体テスト等の再実行と結果への反映は親 runner に委ねる。
- 個票の反映案に従い、オーケストレーターが利用者の承認を得て、prj-0001 の `rtn-dashboard-refresh.yaml` と `rtn-exec-watch-scan.yaml` の `policy` に `lease: false` を追加する。本 executor は両定義を変更していない。
- specdojo-specdojo の `.gitignore` に `docs/**/execution/watch/`、`docs/**/execution/runs/job/`、`docs/**/execution/routines/failures/` を追加し、追跡済みの該当記録は手元のファイルを保持して index から外す変更を承認後に反映する。履歴は書き換えず、lease の保存先は一律に ignore しない。
- 全実行 clone の CLI を更新し、公開担当 clone で夜間処理の最後に `npx specdojo routine publish --project prj-0001` を日次実行する。UTC 同日の公開後に増えた報告は翌日へ回す。旧 routine ブランチの未統合報告は報告ファイルだけを写して公開し、旧ブランチ全体を merge しない。
- CHANGELOG 本体は未変更。個票の「CHANGELOG に書く事項」に Changed の文案と移行上の注意を記載済み。result は pipeline の指示に従い未編集。カタログ検証は成功したが、既存設定の product パスを参照できない警告があった。
- 適用外の検証: `npm run validate:history-links`（project の package.json に該当 script がない。）
- 適用外の検証: `npm --prefix ../cli run validate:history-links`（cli では履歴蓄積対象の個票や既存 plan・result を変更していない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-EKTN` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-EKTN` | `cli`      | `feature/prj-0001/routine-records-minimal` | `exec/prj-0001-PJR-EKTN` | merged    | not applicable | `86fabdb09b14c5466ef9722cce7cb9bdfa1d195f` | 2026-12-12T09:30:13.460Z |
| `prj-0001:PJR-EKTN` | `vscode`   | `develop`                                  | `exec/prj-0001-PJR-EKTN` | unchanged | not applicable | not applicable (no changes)                | 2026-12-12T09:30:13.460Z |

<!-- markdownlint-enable MD013 -->
