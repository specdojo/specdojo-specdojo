---
specdojo:
  id: prj-0001:xer-pjr-rsph-20261217t200724z-ac2e5ae0
  type: exec-result
  task_id: PJR-RSPH
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-RSPH/20261217T200724Z-ac2e5ae0/plan.md
  started_at: "2026-12-17T20:07:31.914Z"
  completed_at: "2026-12-17T20:14:46.423Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- rulebook 14 件を修正した。pjr・pm-plan・prj-overview の表以外の規則を本文要件・記述ガイドへ移し、prj-issues-and-approach の記述例を外した。cdfd の記法の型 3 件の文をそろえ、mm・pr・sch・dct-index と cnd-mermaid・cpd-mermaid・cxd-mermaid に推奨 Frontmatter 項目の章を足した。個票の作業内容と対応結果も更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/cdfd-d2-sequence-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cdfd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cdfd-mermaid-sequence-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cnd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cpd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cxd-mermaid-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/dct-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/mm-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pjr-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pm-plan-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/pr-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-issues-and-approach-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-overview-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/sch-rulebook.md`: 変更

## 3. 申し送り

- prj-issues-and-approach の記述例の YAML は移さずに外した。sample の Frontmatter に同じ項目と同じ 3 件の `based_on` の例があり、完成例の正本は sample と標準が定めているため。
- cnd-mermaid・cpd-mermaid・cxd-mermaid は省略の理由を書かず、1 文の章を足した。cdfd-d2・stsd-mermaid など、`includes` から適用するほかの記法の型が 1 文の章を持つため。この 3 件には「ファイル命名・ID規則」の章がないので「全体方針」の次に置いた。
- mm・pr の「全体方針」にあった `type` の値、sch の本文要件にあった `rulebook` の宣言、dct-index の「ルート項目」の表のうち `type`・`rulebook`・`title`・`project_id`・`size` は、足した章の表へまとめた。
- CHANGELOG の [Unreleased]「変更」の文案: rulebook の「推奨 Frontmatter 項目」の章の形を、rulebook 記述標準にそろえました。`pjr`・`pm-plan`・`prj-overview` の表以外の規則を本文要件・記述ガイドへ移し、`mm`・`pr`・`sch`・`dct-index` と C4 の Mermaid 記法の型 3 件に章を足しています。規則の内容は変えていません（PJR-RSPH）。
- 差分の確認、型の grade、cli の develop への取り込みはオーケストレーターが行う（個票の作業内容 3 は open のまま）。
- 作業用の `tmp/rsph.py` は、削除コマンドが許可されず project の worktree に残っている。一度も実行しておらず、commit の対象外。worktree の片付けのときに消す。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-RSPH` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-RSPH` | `cli`      | `feature/prj-0001/rulebook-form-leftovers` | `exec/prj-0001-PJR-RSPH` | merged    | not applicable | `229362bc729b78bb86f989a946b14e3b374b1ad4` | 2026-12-17T20:15:19.836Z |
| `prj-0001:PJR-RSPH` | `vscode`   | `develop`                                  | `exec/prj-0001-PJR-RSPH` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T20:15:19.836Z |

<!-- markdownlint-enable MD013 -->
