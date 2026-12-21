---
specdojo:
  id: prj-0001:xer-pjr-ns0y-20261221t142304z-0a197c72
  type: exec-result
  task_id: PJR-NS0Y
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NS0Y/20261221T142304Z-0a197c72/plan.md
  started_at: "2026-12-21T14:33:11.944Z"
  completed_at: "2026-12-21T15:16:04.717Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- G-25・G-15・G-09 に答える決まりを cli の 9 文書（prj 概要・スコープの rulebook と recipe、スコープの template、成功基準と受入条件の rulebook・recipe・template、ID・ファイル命名標準）に足し、個票の作業内容と対応結果を更新した。対象 10 文書のうち prj-overview-template は足す記入欄が無いため変えていない。前回の試行から引き継ぐ成果物の変更は無かった。9 文書と個票の prettier・markdownlint、catalog validate、check:kata-column を確かめた。単体テスト・docs:build・grade は未確認で、親の検証とオーケストレーターに任せる。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/prj-overview-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/prj-scope-recipe.md`: 変更
- `cli:docs/ja/specdojo/recipes/prj-success-criteria-and-acceptance-criteria-recipe.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-overview-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-scope-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/prj-success-criteria-and-acceptance-criteria-rulebook.md`: 変更
- `cli:docs/ja/specdojo/standards/id-and-file-naming-standard.md`: 変更
- `cli:docs/ja/specdojo/templates/prj-scope-template.md`: 変更
- `cli:docs/ja/specdojo/templates/prj-success-criteria-and-acceptance-criteria-template.md`: 変更

## 3. 申し送り

- 統合の後に、変えた 9 文書を grade する（個票の作業内容 No.4 は open のまま残した）。
- 範囲外の食い違い 1: bac-rulebook は新規 ID に `&lt;project-id&gt;:bac-&lt;subject&gt;` を勧めるが、置き場は docs/ja/product/ で標準では namespace を付けない。文案は個票の対応結果にある。別の todo で直す。
- 範囲外の食い違い 2: sample-authoring-standard のファイル名の決まりに、通しの sample の形が無い。文案は個票の対応結果にある。
- 範囲外の食い違い 3: prj-scope-sample の変更入口・記録先・参照の文が、非推奨の単独の変更要求ログを挙げている。文案は個票の対応結果にある。
- きぬやの会計の sample は新しい決まりに合っており、直しは要らない。
- CHANGELOG に書く事項（区分 Changed の 3 件）は個票の対応結果に書いた。
- 適用外の検証: `npm run validate:history-links`（個票のあるプロジェクトリポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-NS0Y` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                                   | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-NS0Y` | `cli`      | `feature/prj-0001/kata-project-docs-from-kinuya-run` | `exec/prj-0001-PJR-NS0Y` | merged    | not applicable | `debe65373e3485eb410f4edbf938e97b5b111b4d` | 2026-12-21T15:24:58.553Z |
| `prj-0001:PJR-NS0Y` | `vscode`   | `develop`                                            | `exec/prj-0001-PJR-NS0Y` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T15:24:58.553Z |

<!-- markdownlint-enable MD013 -->
