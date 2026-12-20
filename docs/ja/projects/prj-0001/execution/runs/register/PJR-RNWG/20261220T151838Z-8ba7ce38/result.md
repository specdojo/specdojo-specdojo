---
specdojo:
  id: prj-0001:xer-pjr-rnwg-20261220t151838z-8ba7ce38
  type: exec-result
  task_id: PJR-RNWG
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-RNWG/20261220T151838Z-8ba7ce38/plan.md
  started_at: "2026-12-20T15:18:50.316Z"
  completed_at: "2026-12-20T15:21:55.561Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- CLI リファレンスに YAML schema の互換方針を追記し、個票と CHANGELOG 文案を更新した。stable の公開処理を確認した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference.md`: 変更

## 3. 申し送り

- 適用外の検証: `npm run validate:history-links`（package.json に validate:history-links が定義されていない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-RNWG` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-RNWG` | `cli`      | `feature/prj-0001/schema-v1-compat-policy` | `exec/prj-0001-PJR-RNWG` | merged    | not applicable | `ff9ff67aa3d7b7eb4007c663c3185c27302eb46b` | 2026-12-20T15:22:33.923Z |
| `prj-0001:PJR-RNWG` | `vscode`   | `develop`                                  | `exec/prj-0001-PJR-RNWG` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T15:22:33.923Z |

<!-- markdownlint-enable MD013 -->
