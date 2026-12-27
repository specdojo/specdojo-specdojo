---
specdojo:
  id: prj-0001:xer-pjr-sqkp-20261227t071035z-657d3d4b
  type: exec-result
  task_id: PJR-SQKP
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-SQKP/20261227T071035Z-657d3d4b/plan.md
  started_at: "2026-12-27T07:10:47.319Z"
  completed_at: "2026-12-27T07:52:16.757Z"
  agent: opus-executor
  block_reason: "parent validation failed: lint-md-changed, cli:test-unit"
---

# Edit Result

## 1. 実施内容

- 監査の指摘 F1〜F6 と A-1〜A-3 を `cli` で直し、指摘ごとにテストを足したと executor が報告した。
- 統合済みの判定は、commit の本文の最後の段落にある runner の行の全体一致と、`Refs` の項目の照合に限る形にした。
- 実行できる `pre-merge-commit` hook があるリポジトリでは merge commit の形で統合する。hook が無いリポジトリは 1 件の commit のままとした。
- 日英の文書 3 組と、個票の作業内容・対応結果・関連ドキュメントを更新した。変更履歴のファイルは変えず、文案を個票に書いた。
- executor の検証では、登録簿・worktree・リポジトリの統合に関わるテスト 1,893 件と、整形後に流し直した 403 件が通った。古い翻訳は 0 件だった。
- 親の検証では、`cli` の `npm run test:unit`（関連テストのみ）と、`project` の `npm run lint:md:changed` が失敗した。型検査、TypeScript の lint、`test:integration`（関連テストのみ）、`test:docs`、`validate:schema` は `cli` で通った。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-worktree-guide.md`: 監査の指摘への対応に合わせて、worktree の実行ガイド（英語版）を更新した。
- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 監査の指摘への対応に合わせて、登録簿の運用ガイド（英語版）を更新した。
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: 監査の指摘への対応に合わせて、設定リファレンス（英語版）を更新した。
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`: 監査の指摘への対応に合わせて、worktree の実行ガイド（日本語版）を更新した。
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 監査の指摘への対応に合わせて、登録簿の運用ガイド（日本語版）を更新した。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 監査の指摘への対応に合わせて、設定リファレンス（日本語版）を更新した。
- `cli:src/exec/product-commit-subject.ts`: 監査の指摘への対応として、プロダクトの commit の題名を扱うソースを変更した。
- `cli:src/exec/register-product-message.ts`: 監査の指摘への対応として、登録簿の実行におけるプロダクトの commit メッセージを扱うソースを変更した。
- `cli:src/exec/repo-integration.ts`: 監査の指摘への対応として、リポジトリの統合を扱うソースを変更した。
- `cli:src/exec/run/register-finalize.ts`: 監査の指摘への対応として、登録簿の実行の仕上げを扱うソースを変更した。
- `cli:src/exec/run/register-resume.ts`: 監査の指摘への対応として、登録簿の実行の再開を扱うソースを変更した。
- `cli:src/exec/run/register-sync.ts`: 監査の指摘への対応として、登録簿の同期を扱うソースを変更した。
- `cli:src/exec/worktree-ops-merge.ts`: 監査の指摘への対応として、worktree の統合（merge）を扱うソースを変更した。
- `cli:src/register/commit-message.ts`: 監査の指摘への対応として、登録簿の commit メッセージを扱うソースを変更した。
- `cli:tests/src/exec/product-commit-subject.test.ts`: 監査の指摘への対応に合わせて、プロダクトの commit の題名のテストを変更した。
- `cli:tests/src/exec/register-pipeline-e2e-runs.integration.test.ts`: 監査の指摘への対応に合わせて、登録簿の pipeline の実行の結合テストを変更した。
- `cli:tests/src/exec/register-resume-register-sync.integration.test.ts`: 監査の指摘への対応に合わせて、再開と登録簿の同期の結合テストを変更した。
- `cli:tests/src/exec/worktree-linear-integration.integration.test.ts`: 監査の指摘への対応に合わせて、1 件の commit での統合の結合テストを変更した。
- `cli:tests/src/register/commit-message.test.ts`: 監査の指摘への対応に合わせて、commit メッセージのテストを変更した。
- `cli:src/exec/integration-commit.ts`: 統合の commit に関するソースファイルを新しく追加した。
- `cli:src/exec/pre-merge-commit-hook.ts`: `pre-merge-commit` hook に関するソースファイルを新しく追加した。
- `cli:tests/src/exec/commit-subject-fallback.test.ts`: commit の題名の代替（fallback）に関するテストを新しく追加した。
- `cli:tests/src/exec/pre-merge-commit-hook.test.ts`: `pre-merge-commit` hook の判定に関するテストを新しく追加した。
- `cli:tests/src/exec/ticket-response-recovery.integration.test.ts`: 個票の対応結果の回復に関する結合テストを新しく追加した。
- `cli:tests/src/exec/worktree-linear-integration-audit.integration.test.ts`: 1 件の commit での統合について、監査の指摘に関する結合テストを新しく追加した。

## 3. 申し送り

- 親の検証の `npm run lint:md:changed`（`project`）が失敗した。個票 `docs/ja/projects/prj-0001/controls/project-register/pjr-sqkp-audit-fixes-linear-integration.md` の 79 行目で、MD038（インラインコードの内側の空白）が出ている。直して再検査する必要がある。
- 親の検証の `npm run test:unit`（`cli`、関連テストのみ）が失敗した。提示された evidence には失敗したテストと原因が無いため、`docs/ja/projects/prj-0001/execution/runs/register/PJR-SQKP/20261227T071035Z-657d3d4b/parent-validation-attempt-1-cli_test-unit.log` を確認する必要がある。
- project/tmp/ の一時ファイル edit1.mjs・vt.json・vt.log は削除が許可されず残った。Git の状態には出ておらず、消してよい。
- 変更履歴と「移行の注意」の文案は個票の「変更履歴に書く事項」にある。公開の作業で写す。
- cli:src/exec/grade-worktree.ts が作る commit は、commit.gpgSign が有効でも署名しない。監査の指摘の外なので変えていない。
- lefthook・husky の入口だけがある場合の判定は、同じ形の文を置いたテストで確かめた。実物は動かしていない。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

監査の報告（PJR-N12P の F1〜F6、PJR-Y2X5 の A-1〜A-3）の指摘を `cli` で直し、指摘ごとにテストを足した。あわせて日英の文書と個票を更新した。
