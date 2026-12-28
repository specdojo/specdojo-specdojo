---
specdojo:
  id: prj-0001:xer-pjr-z80b-20261228t132157z-cce85941
  type: exec-result
  task_id: PJR-Z80B
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-Z80B/20261228T132157Z-cce85941/plan.md
  started_at: "2026-12-28T13:32:34.602Z"
  completed_at: "2026-12-28T16:52:51.668Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 同梱のカタログと雛形を展開したとき、小・中・大・全体の 4 つの大きさと日英の 8 通りで `catalog validate` の `based_on` のエラーが 0 件になった（直す前は 8 通りとも失敗）。変更は `cli` の dct 雛形 4 種、`prj-issues-and-approach` の雛形、rulebook 3 種の日英、`cli:docs/en/translated-from.yaml`、テスト 2 ファイルと、個票。確かめた成果物はこれらの全部。全件のテスト・lint・型検査は親の検証に任せ、未確認。plan に `targets` の宣言が無いため `target_coverage` は省いた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/rulebooks/pm-roles-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/prj-assumptions-constraints-dependencies-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/prj-stakeholder-register-rulebook.md`: 変更
- `cli:docs/en/specdojo/templates/dct-data-flow-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-operations-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-project-definition-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/dct-project-management-template.yaml`: 変更
- `cli:docs/en/specdojo/templates/prj-issues-and-approach-template.md`: 変更
- `cli:docs/en/translated-from.yaml`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-roles-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-assumptions-constraints-dependencies-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-stakeholder-register-rulebook.md`: 変更
- `cli:docs/ja/specdojo/templates/dct-data-flow-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-operations-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-project-definition-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-project-management-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/prj-issues-and-approach-template.md`: 変更
- `cli:tests/docs/specdojo/documented-lint-commands.integration.test.ts`: 変更
- `cli:tests/src/catalog/catalog-sizes.test.ts`: 変更

## 3. 申し送り

- 由来の表に無い食い違いを 1 件直した。`prj-issues-and-approach` の雛形が固定の `based_on` を持ち、小・中・大で `catalog validate` が止まっていた。雛形を `_BASED_ON_` に変え、カタログの `depends_on` に `prj-overview` を足した。確定済み（`ready`）の雛形だが、該当する行だけを変えた。
- `cdfd-overview` の案は 2 つの書き方があり、カタログの雛形に加える方を採った。規模 `full` で新しく作るカタログに `cdfd-overview` が 1 件増える。作成済みのカタログは変わらない。
- 残課題: `prj-issues-and-approach` の雛形の本文は `prj-scope` と `prj-assumptions-constraints-dependencies` へのリンクを固定で持ち、小さい規模ではリンク先の文書が無い。`based_on` の範囲の外なので変えていない。
- 残課題: `dct-plan-operations.yaml` から `opr-&lt;term&gt;` を作るとき、同じ名前の `opd-&lt;term&gt;` が無いと `depends_on` に無い成果物の名前が残る。計画で `depends_on` を書けば避けられる。
- CHANGELOG の文案は個票の「CHANGELOG に書く事項」に書いた。区分は「修正」2 件と「変更」1 件。
- 適用外の検証: `npm run validate:history-links`（プロジェクトのリポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-Z80B` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-Z80B` | `cli`      | `feature/next-0230` | `feature/based-on-catalog-template-gaps` | merged    | not applicable | `f51a75ecf5140cf0f7ae122aca41db0b23e32c01` | 2026-12-28T16:53:36.600Z |
| `prj-0001:PJR-Z80B` | `vscode`   | `develop`           | `feature/based-on-catalog-template-gaps` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T16:53:36.600Z |

<!-- markdownlint-enable MD013 -->
