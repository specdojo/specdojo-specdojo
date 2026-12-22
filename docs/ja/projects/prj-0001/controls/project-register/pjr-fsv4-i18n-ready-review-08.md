---
specdojo:
  id: prj-0001:pjr-fsv4-i18n-ready-review-08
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
  registered_at: "2026-12-22T16:29:19Z"
  derived_from:
    - PJR-CYHR
---

# PJR-FSV4 ready の英語版を別の種類の agent がレビューする（第 8 組／12）

## 1. 概要

claude が訳した第 8 組の 39 件を、codex が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、訳した agent と別の種類の agent によるレビューを提案した

## 3. 完了条件

第 8 組の英訳（同じ番号の「英訳する」の項目）が cli の `feature/v0.20.0-i18n` に入った後に行う。原文は `cli:docs/ja/` の同じパス。

- 次の 39 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/rulebooks/dct-index-rulebook.md`
  - `cli:docs/en/specdojo/recipes/exec-human-finalize-recipe.md`
  - `cli:docs/en/specdojo/recipes/ifd-recipe.md`
  - `cli:docs/en/specdojo/samples/ifd-sample.md`
  - `cli:docs/en/specdojo/templates/ifd-template.md`
  - `cli:docs/en/specdojo/rulebooks/ifd-mermaid-rulebook.md`
  - `cli:docs/en/specdojo/recipes/ifx-cmd-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/ifx-file-rulebook.md`
  - `cli:docs/en/specdojo/recipes/ifx-index-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/ifx-index-rulebook.md`
  - `cli:docs/en/specdojo/templates/pjr-change-request-template.md`
  - `cli:docs/en/specdojo/templates/pjr-decision-template.md`
  - `cli:docs/en/specdojo/templates/pjr-dependent-items-template.md`
  - `cli:docs/en/specdojo/templates/pjr-derived-items-template.md`
  - `cli:docs/en/specdojo/templates/pjr-epic-template.md`
  - `cli:docs/en/specdojo/templates/pjr-epic-items-template.md`
  - `cli:docs/en/specdojo/templates/pjr-handoff-template.md`
  - `cli:docs/en/specdojo/templates/pjr-handoffs-template.md`
  - `cli:docs/en/specdojo/templates/pjr-index-template.md`
  - `cli:docs/en/specdojo/templates/pjr-issue-template.md`
  - `cli:docs/en/specdojo/templates/pjr-note-template.md`
  - `cli:docs/en/specdojo/templates/pjr-question-template.md`
  - `cli:docs/en/specdojo/templates/pjr-risk-template.md`
  - `cli:docs/en/specdojo/templates/pjr-todo-template.md`
  - `cli:docs/en/specdojo/templates/pjr-views-by-owner-template.md`
  - `cli:docs/en/specdojo/templates/pjr-views-by-priority-template.md`
  - `cli:docs/en/specdojo/templates/pjr-views-by-status-template.md`
  - `cli:docs/en/specdojo/recipes/pm-communication-plan-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/pm-communication-plan-rulebook.md`
  - `cli:docs/en/specdojo/samples/pm-communication-plan-sample.md`
  - `cli:docs/en/specdojo/templates/pm-communication-plan-template.md`
  - `cli:docs/en/specdojo/recipes/pm-members-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/pm-members-rulebook.md`
  - `cli:docs/en/specdojo/recipes/pm-organization-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/pm-organization-rulebook.md`
  - `cli:docs/en/specdojo/samples/pm-organization-sample.md`
  - `cli:docs/en/specdojo/templates/pm-organization-template.md`
  - `cli:docs/en/specdojo/recipes/pm-plan-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/pm-plan-rulebook.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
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
