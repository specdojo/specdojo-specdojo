---
specdojo:
  id: prj-0001:xer-pjr-0yv8-20261228t210844z-ffe5ee38
  type: exec-result
  task_id: PJR-0YV8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0YV8/20261228T210844Z-ffe5ee38/plan.md
  started_at: "2026-12-28T21:08:58.162Z"
  completed_at: "2026-12-28T21:36:54.074Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- A〜D の 4 件の直し・テスト・日英の説明は揃っている。再開後は設計も実装も変えず、変えたテスト 4 ファイル（58 件）と cli の型検査が合格することを確かめ、個票の「確かめたこと」を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:src/exec/agent-git-state.ts`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/messages/ja.ts`: 変更
- `cli:src/exec/run/refused-git.ts`: 変更
- `cli:src/exec/run/register-core.ts`: 変更
- `cli:src/exec/run/register-state.ts`: 変更
- `cli:src/register/event-merge.ts`: 変更
- `cli:tests/src/exec/agent-env-and-shared-config.integration.test.ts`: 変更
- `cli:tests/src/exec/register-config-block-record.integration.test.ts`: 変更
- `cli:tests/src/register/events-unknown-fields.test.ts`: 変更
- `cli:src/shared/git-home.ts`: 追加
- `cli:tests/src/shared/git-home.test.ts`: 追加

## 3. 申し送り

- A（`HOME` の無い Windows のホームの決め方）は、実行環境の種類を Windows に差し替えた Linux で確かめた。Windows の実機では確かめていない。
- CHANGELOG に書く事項は、個票の対応結果の「CHANGELOG に書く事項」にある（修正 3 件、変更 1 件）。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-0YV8` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-0YV8` | `cli`      | `feature/next-0230` | `feature/git-config-guard-minor-gaps-0230` | merged    | not applicable | `9811fcd1ad2d0bc0e77f0258c851df268226a2fa` | 2026-12-28T21:37:24.130Z |
| `prj-0001:PJR-0YV8` | `vscode`   | `develop`           | `feature/git-config-guard-minor-gaps-0230` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T21:37:24.130Z |

<!-- markdownlint-enable MD013 -->
