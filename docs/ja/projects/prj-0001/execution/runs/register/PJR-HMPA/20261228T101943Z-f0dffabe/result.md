---
specdojo:
  id: prj-0001:xer-pjr-hmpa-20261228t101943z-f0dffabe
  type: exec-result
  task_id: PJR-HMPA
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-HMPA/20261228T101943Z-f0dffabe/plan.md
  started_at: "2026-12-28T10:22:38.219Z"
  completed_at: "2026-12-28T10:42:23.045Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `opr-index` 用の template（日本語版・英語版）の HTML コメントから山括弧のプレースホルダを除き、英語版の翻訳元ハッシュを計算し直した。前回の試行の変更とあわせて、計画の作業は完了。検査は親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/en/specdojo/rulebooks/opr-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/opr-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/templates/opr-index-template.md`: 追加
- `cli:docs/ja/specdojo/templates/opr-index-template.md`: 追加

## 3. 申し送り

- CHANGELOG に書く事項（0.23.0）: 運用手順の入口（`opr-index`）用の template を、日本語版と英語版で足した。`deliverable scaffold` で `opr-index` を作ると、最小の雛形ではなく、12 章の見出しと記入欄のある雛形ができる。作成済みの文書は変わらない

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-HMPA` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                  | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-HMPA` | `cli`      | `feature/next-0230` | `feature/opr-index-template` | merged    | not applicable | `f970be7866e1d184d9c45cdd8fff2988e50c21c8` | 2026-12-28T10:58:44.087Z |
| `prj-0001:PJR-HMPA` | `vscode`   | `develop`           | `feature/opr-index-template` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T10:58:44.087Z |

<!-- markdownlint-enable MD013 -->
