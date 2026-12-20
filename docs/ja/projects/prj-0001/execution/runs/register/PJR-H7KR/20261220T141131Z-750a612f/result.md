---
specdojo:
  id: prj-0001:xer-pjr-h7kr-20261220t141131z-750a612f
  type: exec-result
  task_id: PJR-H7KR
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-H7KR/20261220T141131Z-750a612f/plan.md
  started_at: "2026-12-20T14:12:06.032Z"
  completed_at: "2026-12-20T14:18:45.629Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- skill 活用ガイド、サイトメニューと既存ガイドからの導線、個票の対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/waza-guide.md`: 変更
- `cli:packages/docs-site/.vitepress/sidebar-config.ts`: 変更
- `cli:docs/ja/specdojo/guides/orchestrator-skill-guide.md`: 追加

## 3. 申し送り

- docs:build は親 runner の統合前検証に任せる。
- CHANGELOG の区分と文案は個票の対応結果に記載した。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-H7KR` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                          | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-H7KR` | `cli`      | `feature/prj-0001/orchestrator-skill-guide` | `exec/prj-0001-PJR-H7KR` | merged    | not applicable | `f91dff063c6c25e8e6fe3a230150cb0c1174d10f` | 2026-12-20T14:19:27.310Z |
| `prj-0001:PJR-H7KR` | `vscode`   | `develop`                                   | `exec/prj-0001-PJR-H7KR` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T14:19:27.310Z |

<!-- markdownlint-enable MD013 -->
