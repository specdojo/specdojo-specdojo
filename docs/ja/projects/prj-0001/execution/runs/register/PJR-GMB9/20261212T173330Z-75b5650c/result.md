---
specdojo:
  id: prj-0001:xer-pjr-gmb9-20261212t173330z-75b5650c
  type: exec-result
  task_id: PJR-GMB9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GMB9/20261212T173330Z-75b5650c/plan.md
  started_at: "2026-12-12T17:33:37.444Z"
  completed_at: "2026-12-12T17:38:06.721Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- cli の 13 件の rulebook を標準の形（推奨 Frontmatter 項目の表・章名「本文要件」・禁止事項の表）に書き換え、個票の対応結果を記入した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/mip-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/mtp-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-assumptions-constraints-dependencies-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-charter-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-comparison-of-alternatives-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-issues-and-approach-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-overview-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-scope-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-stakeholder-register-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-success-criteria-and-acceptance-criteria-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sac-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sch-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/tml-rulebook.md`: 変更

## 3. 申し送り

- `sch` と `tml` の禁止事項のうち理由が既存の記述に無い 9 行は、理由の列を `-` にした（`sch` は 4 行、`tml` は 5 行。詳細は個票の対応結果）。
- `docs/ja/specdojo/standards/sample-authoring-standard.md` の「`本文構成（標準テンプレ)`」への参照は、5 件の章名変更と食い違うが変えていない（個票に記録）。
- `sch`・`tml` は推奨 Frontmatter 項目の章が無いため章を足していない。
- `prj-issues-and-approach` の推奨 Frontmatter 項目の章には記述例の YAML ブロックを残した。
- `sac` の `based_on` は既存の記述どおり必須（○）にした。
- schema との照合は行っていない。食い違いは見つけていない。
- `npm run validate:schema` はオーケストレーターが流して確かめる。個票の作業内容の行 2（差分と検査での確かめと close）は `open` のまま。
- `CHANGELOG.md` は変えていない。個票の「CHANGELOG に書く事項」は「なし」とした。
- 適用外の検証: `npm run validate:history-links`（このプロジェクトの package.json に script が無く、実行できなかった。個票の変更は表と節の追記だけで、Markdown リンクは足していない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GMB9` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-GMB9` | `cli`      | `feature/kata`     | `exec/prj-0001-PJR-GMB9` | merged    | not applicable | `76dd6f95eeb6fa267e40ee6a15539eec12404445` | 2026-12-12T17:38:38.853Z |
| `prj-0001:PJR-GMB9` | `vscode`   | `develop`          | `exec/prj-0001-PJR-GMB9` | unchanged | not applicable | not applicable (no changes)                | 2026-12-12T17:38:38.853Z |

<!-- markdownlint-enable MD013 -->
