---
specdojo:
  id: prj-0001:xer-pjr-v7g0-20261222t223913z-7d823d60
  type: exec-result
  task_id: PJR-V7G0
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-V7G0/20261222T223913Z-7d823d60/plan.md
  started_at: "2026-12-22T22:39:26.689Z"
  completed_at: "2026-12-22T22:51:36.835Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 用語集・完成例の用語集・翻訳標準に承認済みの訳と決まりを入れ、`cli:docs/en/` の文書を原文と照らして直した。語ごとの件数と残した箇所の理由は個票の対応結果に記載した。指定の 4 語の検索は 0 件。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/`: 7 件（変更 7 件）
- `cli:docs/en/specdojo/recipes/`: 24 件（変更 24 件）
- `cli:docs/en/specdojo/rulebooks/`: 16 件（変更 16 件）
- `cli:docs/en/specdojo/samples/`: 18 件（変更 18 件）
- `cli:docs/en/specdojo/templates/`: 4 件（変更 4 件）
- `cli:docs/ja/product/010-business-specs/060-glossary/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/samples/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/standards/`: 1 件（変更 1 件）

## 3. 申し送り

- なし

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-V7G0` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-V7G0` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-V7G0` | merged    | not applicable | `609f9c3357e356220a46fc8cc320c42ba76050ee` | 2026-12-22T22:52:37.384Z |
| `prj-0001:PJR-V7G0` | `vscode`   | `develop`              | `exec/prj-0001-PJR-V7G0` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T22:52:37.384Z |

<!-- markdownlint-enable MD013 -->
