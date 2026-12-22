---
specdojo:
  id: prj-0001:xer-pjr-0tvw-20261222t193736z-dcd1f0be
  type: exec-result
  task_id: PJR-0TVW
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0TVW/20261222T193736Z-dcd1f0be/plan.md
  started_at: "2026-12-22T19:37:49.923Z"
  completed_at: "2026-12-22T19:49:15.393Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 第 10 組の 19 件を英訳した（新規 12 件、今の原文からの訳し直し 7 件）。変更ファイルは cli:docs/en/specdojo/ の prj-issues-and-approach（rulebook・sample・template）、prj-overview・prj-scope・prj-stakeholder-register・prj-success-criteria-and-acceptance-criteria（各 recipe・rulebook・sample・template）と、個票 pjr-0tvw-i18n-ready-translate-10.md。status は draft、`translated_from` は今の形式。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/prj-overview-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/prj-issues-and-approach-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/prj-overview-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/prj-issues-and-approach-sample.md`: 変更
- `cli:docs/en/specdojo/samples/prj-overview-sample.md`: 変更
- `cli:docs/en/specdojo/templates/prj-issues-and-approach-template.md`: 変更
- `cli:docs/en/specdojo/templates/prj-overview-template.md`: 変更
- `cli:docs/en/specdojo/recipes/prj-scope-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/prj-stakeholder-register-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/prj-success-criteria-and-acceptance-criteria-recipe.md`: 追加
- `cli:docs/en/specdojo/rulebooks/prj-scope-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/prj-stakeholder-register-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/prj-success-criteria-and-acceptance-criteria-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/prj-scope-sample.md`: 追加
- `cli:docs/en/specdojo/samples/prj-stakeholder-register-sample.md`: 追加
- `cli:docs/en/specdojo/samples/prj-success-criteria-and-acceptance-criteria-sample.md`: 追加
- `cli:docs/en/specdojo/templates/prj-scope-template.md`: 追加
- `cli:docs/en/specdojo/templates/prj-stakeholder-register-template.md`: 追加
- `cli:docs/en/specdojo/templates/prj-success-criteria-and-acceptance-criteria-template.md`: 追加

## 3. 申し送り

- 構造の検査 translation-structure は sandbox で起動が許可されず、executor では実行していない。構造は親の検証（cli:test-docs）で確かめる。用語の warning は未確認のため、レビュー項目 PJR-EG5Q で確かめる。
- 残した日本語は 2 か所。prj-overview-rulebook の `プロジェクト概要.md` と prj-success-criteria-and-acceptance-criteria-rulebook の `成功基準と受入条件.md` で、日本語名を使うときのファイル名を定める規則のため訳していない。
- 英語版がまだ無い specdojo:document-metadata-standard の章名を “Document revision and retirement, and life cycle change management” と先に訳した（prj-overview-rulebook）。参照先を訳すときに合わせる。表題だけを参照し英語版が無いものは specdojo:deliverables-reference、specdojo:pm-change-request-log-sample、specdojo:dec-sample。
- 用語集に無く訳語を決めた語（初期公開、時間軸、取捨選択方針、初期受入、必要な合意、変更入口など）は、語・訳・場所を個票の対応結果の表に書いた。用語集へ足すかは統括項目で判断する。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script がない）
- 適用外の検証: `npm run validate:schema:file`（YAML ファイルの変更がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-0TVW` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-0TVW` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-0TVW` | merged    | not applicable | `dd31f6c8a8cf458206a0d8514639596b831f8605` | 2026-12-22T19:49:55.956Z |
| `prj-0001:PJR-0TVW` | `vscode`   | `develop`              | `exec/prj-0001-PJR-0TVW` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T19:49:55.956Z |

<!-- markdownlint-enable MD013 -->
