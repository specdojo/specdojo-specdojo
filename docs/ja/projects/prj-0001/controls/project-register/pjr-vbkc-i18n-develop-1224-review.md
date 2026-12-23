---
specdojo:
  id: prj-0001:pjr-vbkc-i18n-develop-1224-review
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  owner: DEV
  registered_at: "2026-12-23T18:29:23Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-CYHR
  depends_on:
    - PJR-MJH6
---

# PJR-VBKC develop から取り込んだ文書の英訳をレビューする

## 1. 概要

訳した agent と別の agent が、原文との照合と英語だけの通し読みをする

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 26 件を対象にする。新しい 7 件は全文、残りは今回の取り込みで変わった所を見る。
  - `cli:docs/en/specdojo/exec-templates/xep-cross-deliverable-check-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-cross-deliverable-check-template.md`
  - `cli:docs/en/specdojo/guides/document-set-guide.md`
  - `cli:docs/en/specdojo/recipes/prj-fact-ledger-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/prj-fact-ledger-rulebook.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md`
  - `cli:docs/en/specdojo/templates/prj-fact-ledger-template.md`
  - `cli:docs/en/specdojo/defaults/pm-review-viewpoints.yaml`
  - `cli:docs/en/specdojo/guides/civic-tech-starter-guide.md`
  - `cli:docs/en/specdojo/guides/exec-config-guide.md`
  - `cli:docs/en/specdojo/guides/exec-operation-guide.md`
  - `cli:docs/en/specdojo/guides/kata-guide.md`
  - `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`
  - `cli:docs/en/specdojo/guides/register-operation-guide.md`
  - `cli:docs/en/specdojo/guides/ryu-guide.md`
  - `cli:docs/en/specdojo/guides/schedule-design-guide.md`
  - `cli:docs/en/specdojo/guides/specdojo-overview-guide.md`
  - `cli:docs/en/specdojo/guides/use-case-guide.md`
  - `cli:docs/en/specdojo/index.md`
  - `cli:docs/en/specdojo/references/approach-reference.md`
  - `cli:docs/en/specdojo/references/command-reference-grade.md`
  - `cli:docs/en/specdojo/references/command-reference-register.md`
  - `cli:docs/en/specdojo/references/command-reference-setup.md`
  - `cli:docs/en/specdojo/references/deliverables-reference.md`
  - `cli:docs/en/specdojo/references/directory-layout-reference.md`
  - `cli:docs/en/specdojo/standards/id-and-file-naming-standard.md`
- 原文と 1 文ずつ照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
- 原文を見ずに英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 意味の誤りは、原文・直す前・直した訳を対応結果の表に書く。原文の側の誤りは直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
