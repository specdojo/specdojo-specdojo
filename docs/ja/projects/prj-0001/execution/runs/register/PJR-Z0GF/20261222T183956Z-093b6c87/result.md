---
specdojo:
  id: prj-0001:xer-pjr-z0gf-20261222t183956z-093b6c87
  type: exec-result
  task_id: PJR-Z0GF
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-Z0GF/20261222T183956Z-093b6c87/plan.md
  started_at: "2026-12-22T18:40:10.406Z"
  completed_at: "2026-12-22T18:47:48.786Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 17件を原文照合・英語のみの通読で確認し、10英語文書を修正。個票へ修正対比、文書別件数、参照先、共通ルール案、原文の論点を記録した。resultとステータスは変更していない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/bac-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/bes-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/bac-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/bdd-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/bes-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/br-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/bac-sample.md`: 変更
- `cli:docs/en/specdojo/samples/bds-sample.md`: 変更
- `cli:docs/en/specdojo/samples/bes-sample.md`: 変更
- `cli:docs/en/specdojo/templates/bes-template.md`: 変更

## 3. 申し送り

- 未翻訳の参照先9種類は個票§5.3に記録。英語版の追加時に表示名と章名を再照合する。
- 個票§5.4の共通ルール案（端末の機種を補わない、BESの成立を主語に応じて訳す）は統括側で採否を判断する。
- 原文側の論点3件は個票§5.5を参照。BACの「継承」、BDSの販売数不明と0の優先関係、CCDの日本語指定と翻訳例の関係は原文・標準の管理者が判断する。
- 構造テストは親runnerのcli:test-docsに委ねる。構造検査の用語警告3件は文脈上の別義であり、個票§5.3に維持理由を記録した。
- 適用外の検証: `npm run validate:history-links`（projectのpackage.jsonにvalidate:history-links scriptがない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-Z0GF` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-Z0GF` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-Z0GF` | merged    | not applicable | `441b48623a60064ed363d72991ac27d9d0116672` | 2026-12-22T18:48:29.588Z |
| `prj-0001:PJR-Z0GF` | `vscode`   | `develop`              | `exec/prj-0001-PJR-Z0GF` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T18:48:29.588Z |

<!-- markdownlint-enable MD013 -->
