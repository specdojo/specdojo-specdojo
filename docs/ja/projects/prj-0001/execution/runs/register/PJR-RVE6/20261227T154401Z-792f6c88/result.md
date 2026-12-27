---
specdojo:
  id: prj-0001:xer-pjr-rve6-20261227t154401z-792f6c88
  type: exec-result
  task_id: PJR-RVE6
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-RVE6/20261227T154401Z-792f6c88/plan.md
  started_at: "2026-12-27T15:45:21.277Z"
  completed_at: "2026-12-27T16:00:08.334Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 公開の道具が、ci と Onboarding の成功を確かめた commit を --match-head-commit で指定してマージするようにした。PR の CI を確かめた commit が食い違う場合と、その後に PR の先頭が進んだ場合は、マージせずに理由と直し方を示して止まる。テストを追加し、CONTRIBUTING.md と個票を更新した。PR の CI の結果が空の場合は、続行せず取得の失敗として止めるように変えた。CHANGELOG に書く事項はなし。

## 2. 変更ファイル

- `cli:CONTRIBUTING.md`: 変更
- `cli:tests/tools/release-publish.test.ts`: 変更
- `cli:tools/release/publish.mjs`: 変更

## 3. 申し送り

- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-RVE6` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                        | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ---------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-RVE6` | `cli`      | `hotfix/0.22.1`    | `feature/release-merge-head-match` | merged    | not applicable | `3338d0a813dab38312eb7c51bafbf8e771631847` | 2026-12-27T16:00:44.824Z |
| `prj-0001:PJR-RVE6` | `vscode`   | `develop`          | `feature/release-merge-head-match` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T16:00:44.824Z |

<!-- markdownlint-enable MD013 -->
