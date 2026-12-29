---
specdojo:
  id: prj-0001:xer-pjr-je31-20261229t040217z-54b97b58
  type: exec-result
  task_id: PJR-JE31
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-JE31/20261229T040217Z-54b97b58/plan.md
  started_at: "2026-12-29T04:16:53.702Z"
  completed_at: "2026-12-29T04:37:54.987Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 成果物カタログの template 25 種を型・リファレンス・標準と照合し、8 種の中身（日英）と英訳の版 9 件、成果物リファレンスの推奨ファイル名、規模の test の期待値を直した。25 種とも、親の検証の合格を条件に確定してよいと判断し、根拠を個票に書いた。status は変えていない。test・lint・schema の検査は個票の指示どおり流していない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/en/specdojo/templates/dct-data-flow-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-glossary-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-impact-analysis-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-migration-planning-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-project-definition-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-project-management-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-system-design-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-user-interface-model-template.yaml`: 変更
- `cli:docs/en/translated-from.yaml`: 変更
- `cli:docs/ja/specdojo/references/deliverables-reference.md`: 変更
- `cli:docs/ja/specdojo/templates/dct-data-flow-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-glossary-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-impact-analysis-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-migration-planning-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-project-definition-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-project-management-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-system-design-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-user-interface-model-template.yaml`: 変更
- `cli:tests/src/catalog/catalog-sizes.test.ts`: 変更

## 3. 申し送り

- 25 種とも、親の検証が通れば確定してよい。確定は indie が決める。対象ごとの根拠は個票の対応結果にある
- 載せない判断: cdr（`local_id` が言語名で始まり schema が受け付けない）、pm-review-viewpoints、dct-index と `dct-plan-*`、記法の rulebook、実行記録、現状定義、廃止した型。理由は個票にある
- 案: cdr を雛形に載せるなら、カタログの schema で `local_id` がプレースホルダで始まることを許す。検査が緩むため直していない
- 利用者への影響: 作成済みのカタログは変わらない。用語集を `gl-*.md` としたカタログは path を .yaml に直すとよい。新しく --size full で作ると prj-fact-ledger・pm-orchestrator-playbook・dss-common が増える
- CHANGELOG に書く事項を個票の対応結果に書いた。CHANGELOG.md は編集していない
- 対象外の残り: docs/ja/specdojo/standards/test-document-scope-standard.md に、用語集の論理名キーで命名する古い説明が残る
- project 側の tmp/je31/check.mjs は削除が許可されず残っている。一度も実行できていない作業用ファイルで、commit の対象外

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-JE31` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                         | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ----------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-JE31` | `cli`      | `feature/next-0230` | `feature/dct-templates-pre-confirm` | merged    | not applicable | `a9dd18f0d2580ca51e57491906eae662f91af0f6` | 2026-12-29T04:38:26.103Z |
| `prj-0001:PJR-JE31` | `vscode`   | `develop`           | `feature/dct-templates-pre-confirm` | unchanged | not applicable | not applicable (no changes)                | 2026-12-29T04:38:26.103Z |

<!-- markdownlint-enable MD013 -->
