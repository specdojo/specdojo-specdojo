---
specdojo:
  id: prj-0001:xer-pjr-jbhr-20261222t020656z-8b58dc7a
  type: exec-result
  task_id: PJR-JBHR
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-JBHR/20261222T020656Z-8b58dc7a/plan.md
  started_at: "2026-12-22T02:07:06.921Z"
  completed_at: "2026-12-22T02:32:44.222Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 実行の段で runner が result に書く文と、見張りの朝報告・記録・画面の文を cli:src/exec/messages/ の表へ移し、`output_locale:` en で英語になるようにした。日本語の出力は変更前の実装で作った期待値と一致する。後で読み戻す見出しと文は両方の言語で読める。cli:src/exec 全体を日本語の固定の文の検査対象に入れ、agent への指示は理由を付けて除外した。新しいテストは cli:tests/src/exec/exec-run-locale.test.ts、exec-run-locale.integration.test.ts、review-result-decision.test.ts。設定リファレンス、コマンドリファレンス（exec・orchestrator）、個票の作業内容・対応結果・関連ドキュメントを更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:src/exec/agent-git-state.ts`: 変更
- `cli:src/exec/agent-protected-config.ts`: 変更
- `cli:src/exec/handoff.ts`: 変更
- `cli:src/exec/mechanical-result.ts`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/index.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:src/exec/parent-validation.ts`: 変更
- `cli:src/exec/protection-handoff.ts`: 変更
- `cli:src/exec/register.ts`: 変更
- `cli:src/exec/repo-integration.ts`: 変更
- `cli:src/exec/repo-trace.ts`: 変更
- `cli:src/exec/reporter-repair.ts`: 変更
- `cli:src/exec/reporter-validation-applicability.ts`: 変更
- `cli:src/exec/reporter.ts`: 変更
- `cli:src/exec/result-reporter-body.ts`: 変更
- `cli:src/exec/results.ts`: 変更
- `cli:src/exec/review-kata.ts`: 変更
- `cli:src/exec/run/agent-pipeline.ts`: 変更
- `cli:src/exec/run/agent.ts`: 変更
- `cli:src/exec/run/change-scope.ts`: 変更
- `cli:src/exec/run/job-command.ts`: 変更
- `cli:src/exec/run/job.ts`: 変更
- `cli:src/exec/run/register-post-review.ts`: 変更
- `cli:src/exec/run/schedule-prepare.ts`: 変更
- `cli:src/exec/smoke.ts`: 変更
- `cli:src/exec/watch-control.ts`: 変更
- `cli:src/exec/watch-diagnosis.ts`: 変更
- `cli:src/exec/watch-remedy.ts`: 変更
- `cli:src/exec/watch-scan-classify.ts`: 変更
- `cli:src/exec/watch-scan.ts`: 変更
- `cli:src/exec/worktree-ops-commit.ts`: 変更
- `cli:src/exec/worktree-ops.ts`: 変更
- `cli:src/orchestrator/watch-scan.ts`: 変更
- `cli:tools/check-japanese-literals.mjs`: 変更
- `cli:src/exec/review-result-decision.ts`: 追加
- `cli:tests/fixtures/exec-run-locale/en-applicability.snap`: 追加
- `cli:tests/fixtures/exec-run-locale/en-results.snap`: 追加
- `cli:tests/fixtures/exec-run-locale/en-watch.snap`: 追加
- `cli:tests/fixtures/exec-run-locale/ja-applicability.snap`: 追加
- `cli:tests/fixtures/exec-run-locale/ja-results.snap`: 追加
- `cli:tests/fixtures/exec-run-locale/ja-watch.snap`: 追加
- `cli:tests/src/exec/exec-run-locale.integration.test.ts`: 追加
- `cli:tests/src/exec/exec-run-locale.test.ts`: 追加
- `cli:tests/src/exec/review-result-decision.test.ts`: 追加

## 3. 申し送り

- project/tmp/jbhr/list.mjs と project/tmp/jbhr/edit.py は未使用の作業用ファイル。executor の権限では削除できなかったため、人かオーケストレーターが消す（Git の変更一覧には出ない）。
- cli:tests/tools/zz-list-tmp.test.ts（PJR-F1DQ が残した、何も検査しない一時ファイル）がまだある。この項目では触っていない。
- 英語の設定でも、本文に置き換わる前の result と executor が止まった result には雛形（exec-templates）の日本語が残り、診断の agent の案も日本語になることがある（PJR-BRCG の範囲）。
- CHANGELOG.md は変えていない。文案は個票の「CHANGELOG に書く事項」にある。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-JBHR` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-JBHR` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-JBHR` | merged    | not applicable | `fc10d5a3b8ae5f20958fccb6f7009b4c843d468c` | 2026-12-22T02:33:21.617Z |
| `prj-0001:PJR-JBHR` | `vscode`   | `develop`              | `exec/prj-0001-PJR-JBHR` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T02:33:21.617Z |

<!-- markdownlint-enable MD013 -->
