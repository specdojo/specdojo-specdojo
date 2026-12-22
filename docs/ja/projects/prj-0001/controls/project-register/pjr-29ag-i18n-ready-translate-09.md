---
specdojo:
  id: prj-0001:pjr-29ag-i18n-ready-translate-09
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T16:28:32Z"
  derived_from:
    - PJR-CYHR
---

# PJR-29AG ready の文書と型を英訳する（第 9 組／12）

## 1. 概要

全件の英訳のうち第 9 組の 25 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、英訳を順次進めるよう依頼した
- 訳すのは claude、レビューは同じ組の別の項目で codex が行う

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 25 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/samples/pm-plan-sample.md`
  - `cli:docs/ja/specdojo/templates/pm-plan-template.md`
  - `cli:docs/ja/specdojo/recipes/pm-quality-management-plan-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/pm-quality-management-plan-rulebook.md`
  - `cli:docs/ja/specdojo/samples/pm-quality-management-plan-sample.md`
  - `cli:docs/ja/specdojo/templates/pm-quality-management-plan-template.md`
  - `cli:docs/ja/specdojo/recipes/pm-raci-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/pm-raci-rulebook.md`
  - `cli:docs/ja/specdojo/samples/pm-raci-sample.md`
  - `cli:docs/ja/specdojo/templates/pm-raci-template.md`
  - `cli:docs/ja/specdojo/recipes/pm-roles-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/pm-roles-rulebook.md`
  - `cli:docs/ja/specdojo/recipes/prj-assumptions-constraints-dependencies-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/prj-assumptions-constraints-dependencies-rulebook.md`
  - `cli:docs/ja/specdojo/samples/prj-assumptions-constraints-dependencies-sample.md`
  - `cli:docs/ja/specdojo/templates/prj-assumptions-constraints-dependencies-template.md`
  - `cli:docs/ja/specdojo/recipes/prj-charter-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/prj-charter-rulebook.md`
  - `cli:docs/ja/specdojo/samples/prj-charter-sample.md`
  - `cli:docs/ja/specdojo/templates/prj-charter-template.md`
  - `cli:docs/ja/specdojo/recipes/prj-comparison-of-alternatives-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/prj-comparison-of-alternatives-rulebook.md`
  - `cli:docs/ja/specdojo/samples/prj-comparison-of-alternatives-sample.md`
  - `cli:docs/ja/specdojo/templates/prj-comparison-of-alternatives-template.md`
  - `cli:docs/ja/specdojo/recipes/prj-issues-and-approach-recipe.md`（古い方式の訳を、今の原文から訳し直す）
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
