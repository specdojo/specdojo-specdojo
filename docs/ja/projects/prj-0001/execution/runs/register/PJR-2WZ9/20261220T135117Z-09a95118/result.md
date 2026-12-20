---
specdojo:
  id: prj-0001:xer-pjr-2wz9-20261220t135117z-09a95118
  type: exec-result
  task_id: PJR-2WZ9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2WZ9/20261220T135117Z-09a95118/plan.md
  started_at: "2026-12-20T13:51:28.201Z"
  completed_at: "2026-12-20T14:06:25.551Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- skill リファレンスの導入ブロックを修正しました。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:packages/docs-site/.vitepress/sidebar-config.ts`: 変更
- `cli:docs/ja/specdojo/references/skill-reference.md`: 追加

## 3. 申し送り

- `docs:build` は親 runner 側で実行し、結果を確認する。
- `npm run lint:fm:changed` と `npm run lint:md`、リンクの検証は親 runner の検査に任せる。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-2WZ9` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                 | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-2WZ9` | `cli`      | `feature/prj-0001/skill-reference` | `exec/prj-0001-PJR-2WZ9` | merged    | not applicable | `5f389b125680f2c382c35aee191f86081d79094c` | 2026-12-20T14:07:07.420Z |
| `prj-0001:PJR-2WZ9` | `vscode`   | `develop`                          | `exec/prj-0001-PJR-2WZ9` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T14:07:07.420Z |

<!-- markdownlint-enable MD013 -->
