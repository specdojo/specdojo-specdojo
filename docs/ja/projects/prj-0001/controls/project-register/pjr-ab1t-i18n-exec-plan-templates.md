---
specdojo:
  id: prj-0001:pjr-ab1t-i18n-exec-plan-templates
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-23T12:59:22Z"
  due_on: "2026-12-31"
  block_reason: executor rate limit reached
  derived_from:
    - PJR-CYHR
  depends_on:
    - PJR-3FVP
---

# PJR-AB1T agent への作業の指示書（plan の雛形）を英訳する

## 1. 概要

exec の plan の雛形を翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、0.19.3 を出さずに 0.20.0 を目指し、agent への指示書も 0.20.0 で英語にすることを承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 24 件の英語版が下のパスにある。原文は cli の日本語版の同じファイル名で、`id` があれば原文と同じにする。
  - `cli:docs/en/specdojo/exec-templates/xep-bootstrap-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-catalog-planning-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-common-conventions-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-condense-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-cross-deliverable-dedup-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-draft-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-freeform-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-fully-guided-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-job-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-recipe-authoring-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-recipe-guided-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-recipe-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-register-investigate-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-register-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-retrofit-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-rulebook-authoring-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-rulebook-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-sample-authoring-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-sample-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-strategy-planning-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-template-authoring-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-template-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xep-template.md`
  - `cli:docs/en/specdojo/exec-templates/xp-common-conventions-template.md`
- 見出しは、先の項目（agent への指示書の言語を選べるようにする）がコードに置いた見出しの対応の表と同じ語である。`_FRONTMATTER_` などの差し込みの目印は、数も綴りも原文と同じである。
- `output_locale` を `en` にして plan を作るテストが通り、作った plan に日本語の指示が残らない。
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従い、先に訳した英語版の文書と同じ語を使う。規則の強さ・条件・例外・数値・範囲が原文と同じである。英語だけで読んで意味が通る。
- 人が読む文・表・説明・コメントに日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で対応結果に一覧にする。
- 日本語の原文 `cli:docs/ja/` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。

## 4. 作業内容

| No  | 作業                  | 担当 | 状態 | メモ |
| --- | --------------------- | ---- | ---- | ---- |
| 1   | 英訳する              | DEV  | open | -    |
| 2   | plan を作って確かめる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
