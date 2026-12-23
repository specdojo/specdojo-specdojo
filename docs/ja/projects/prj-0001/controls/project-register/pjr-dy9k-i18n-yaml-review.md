---
specdojo:
  id: prj-0001:pjr-dy9k-i18n-yaml-review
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
  registered_at: "2026-12-23T13:03:28Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-CYHR
---

# PJR-DY9K YAML の雛形と完成例の英語版を別の agent がレビューする

## 1. 概要

英訳した YAML を、原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- 2026-12-23 に indie が、0.19.3 を出さずに 0.20.0 を目指し、agent への指示書も 0.20.0 で英語にすることを承認した
- 訳すのは opus、レビューは fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 47 件を対象にする。
  - `cli:docs/en/specdojo/templates/agent-members-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-architecture-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-business-acceptance-criteria-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-business-model-bes-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-business-model-bps-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-business-model-br-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-flow-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-model-bdd-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-model-ccd-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-model-cdsd-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-model-cdt-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-model-cld-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-model-sld-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-data-model-stsd-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-external-interface-specs-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-glossary-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-impact-analysis-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-migration-planning-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-non-functional-requirements-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-operations-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-project-definition-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-project-management-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-system-acceptance-criteria-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-system-design-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-system-functions-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-test-specs-template.yaml`
  - `cli:docs/en/specdojo/templates/dct-user-interface-model-template.yaml`
  - `cli:docs/en/specdojo/templates/ifx-cmd-template.yaml`
  - `cli:docs/en/specdojo/templates/ifx-index-template.yaml`
  - `cli:docs/en/specdojo/templates/pm-members-template.yaml`
  - `cli:docs/en/specdojo/templates/pm-roles-template.yaml`
  - `cli:docs/en/specdojo/samples/bdd-sample.yaml`
  - `cli:docs/en/specdojo/samples/dct-index-sample.yaml`
  - `cli:docs/en/specdojo/samples/dct-sample.yaml`
  - `cli:docs/en/specdojo/samples/gl-sample.yaml`
  - `cli:docs/en/specdojo/samples/ifx-api-sample.yaml`
  - `cli:docs/en/specdojo/samples/ifx-cmd-sample.yaml`
  - `cli:docs/en/specdojo/samples/ifx-file-sample.yaml`
  - `cli:docs/en/specdojo/samples/ifx-index-sample.yaml`
  - `cli:docs/en/specdojo/samples/ifx-msg-sample.yaml`
  - `cli:docs/en/specdojo/samples/job-sequence.yaml`
  - `cli:docs/en/specdojo/samples/pm-members-sample.yaml`
  - `cli:docs/en/specdojo/samples/pm-roles-sample.yaml`
  - `cli:docs/en/specdojo/index.md`
  - `cli:docs/en/specdojo/schemas/v1/guide-content.schema.yaml`
  - `cli:docs/en/specdojo/schemas/v1/philosophy-content.schema.yaml`
  - `cli:docs/en/specdojo/schemas/v1/reference-content.schema.yaml`
- 原文と 1 文ずつ（表と YAML は項目ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
- 原文を見ずに英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。原文の側の誤りは直さずに一覧に書く。
- キー・ID・列挙値・構造が原文と同じで、schema の検査が通る。同じ項目名の訳が、雛形・完成例・rulebook の英語版の間で合っている。
- 日本語の原文 `cli:docs/ja/` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。

## 4. 作業内容

| No  | 作業                 | 担当 | 状態 | メモ |
| --- | -------------------- | ---- | ---- | ---- |
| 1   | 原文と照合する       | DEV  | open | -    |
| 2   | 英語だけで読んで直す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
