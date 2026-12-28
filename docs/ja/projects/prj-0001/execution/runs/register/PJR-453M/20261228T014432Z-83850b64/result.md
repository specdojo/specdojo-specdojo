---
specdojo:
  id: prj-0001:xer-pjr-453m-20261228t014432z-83850b64
  type: exec-result
  task_id: PJR-453M
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-453M/20261228T014432Z-83850b64/plan.md
  started_at: "2026-12-28T01:47:06.232Z"
  completed_at: "2026-12-28T03:14:03.246Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 再開指示の一覧・文書・翻訳ハッシュの整合を確認し、個票の対応結果が現状と一致することを確認した。対象テストと翻訳 stale 検査の成功は既存の executor evidence に記録済み。親検証は runner に委ねる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/en/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/register/log-command.ts`: 変更
- `cli:src/register/log.ts`: 変更
- `cli:src/register/ref-snapshot.ts`: 変更
- `cli:src/register/register.ts`: 変更
- `cli:src/register/section.ts`: 変更
- `cli:src/shared/agent-role.ts`: 変更
- `cli:src/shared/command-stability.ts`: 変更
- `cli:tests/src/commands/agent-role-guard.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:src/register/show-command.ts`: 追加
- `cli:src/register/show.ts`: 追加
- `cli:tests/src/register/show.integration.test.ts`: 追加

## 3. 申し送り

- 実物の登録簿とプロダクト履歴での確認、および既存スクリプトの置き換えは、個票の対応結果に記載したとおり統合後にオーケストレーターが行う。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-453M` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                     | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-453M` | `cli`      | `feature/next-0230` | `feature/register-show-command` | merged    | not applicable | `c80f58599c40d7333e9ba84150cdce0fcbd39ddb` | 2026-12-28T03:14:38.290Z |
| `prj-0001:PJR-453M` | `vscode`   | `develop`           | `feature/register-show-command` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T03:14:38.290Z |

<!-- markdownlint-enable MD013 -->
