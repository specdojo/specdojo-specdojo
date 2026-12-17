---
specdojo:
  id: prj-0001:xer-pjr-3wrm-20261217t212815z-57f81ce7
  type: exec-result
  task_id: PJR-3WRM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3WRM/20261217T212815Z-57f81ce7/plan.md
  started_at: "2026-12-17T21:28:26.919Z"
  completed_at: "2026-12-17T21:37:23.594Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 実行の見張りガイド（cli:docs/ja/specdojo/guides/exec-watch-guide.md、draft）を作り、登録簿運用ガイドの 4 つの章を本文・表を変えずに移した。登録簿運用ガイドは 1 段落と参照だけにし、受信箱の節は残した。移した章を指す参照をガイド 4 件・command-reference・product の文書 4 件で直し、サイドバー・全体概要ガイドの一覧・dct-framework-docs.yaml に載せた。個票の作業内容と対応結果も更新した。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-framework-docs.yaml`: 変更、+10 / -0 行
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-reporting-conditional.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-reporting-monitoring-detection.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-routine-register-schedule-cycle.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-job-execution.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/remote-host-development-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/routine-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/specdojo-overview-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:packages/docs-site/.vitepress/sidebar-config.ts`: 変更
- `cli:docs/ja/specdojo/guides/exec-watch-guide.md`: 追加

## 3. 申し送り

- CHANGELOG に書く事項（区分: 変更）: 止まった実行の見張り・手当て・診断案の説明を、登録簿運用ガイドから新しい「実行の見張りガイド」（`exec-watch-guide`）へ分けました。動作は変わりません。
- 新しいガイドと参照を直した文書の採点、サイトでの表示の確かめはオーケストレーターが行う（個票の作業内容 5 行目は `open` のまま）。新しいガイドの `ready` への昇格は人が決める。
- 完了条件に名前のない `remote-host-development-guide` と product の 4 文書（`sysd-job-execution`・`bps-reporting-monitoring-detection`・`bps-reporting-conditional`・`bps-routine-register-schedule-cycle`）も、移した章を指していたため参照だけを直した。`plan-result-lifecycle-guide`・rulebook などの型・`src`・テストには直す箇所がなかった。
- 未使用の作業用ファイル `tmp/split.mjs`（1 行のコメントだけ）が project の worktree に残る。`rm` の許可がなく消せなかった。`tmp/` は commit の対象外。
- 適用外の検証: `npm run validate:history-links`（個票のある project リポジトリの package.json に validate:history-links の script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-3WRM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-3WRM` | `cli`      | `feature/prj-0001/split-exec-watch-guide` | `exec/prj-0001-PJR-3WRM` | merged    | not applicable | `4885e16bb88376046d299a619b207b81d362f5a1` | 2026-12-17T21:39:26.469Z |
| `prj-0001:PJR-3WRM` | `vscode`   | `develop`                                 | `exec/prj-0001-PJR-3WRM` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T21:39:26.469Z |

<!-- markdownlint-enable MD013 -->
