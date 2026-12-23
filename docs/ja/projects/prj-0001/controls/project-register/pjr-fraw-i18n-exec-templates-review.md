---
specdojo:
  id: prj-0001:pjr-fraw-i18n-exec-templates-review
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
  registered_at: "2026-12-23T13:00:58Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-CYHR
---

# PJR-FRAW agent への指示書の英語版を別の agent がレビューする

## 1. 概要

英訳した指示書とレビューの観点の一覧を、原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- 2026-12-23 に indie が、0.19.3 を出さずに 0.20.0 を目指し、agent への指示書も 0.20.0 で英語にすることを承認した
- 訳すのは opus、レビューは fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 43 件とレビューの観点の一覧の英語版を対象にする。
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
  - `cli:docs/en/specdojo/exec-templates/xer-condense-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-cross-deliverable-dedup-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-human-bootstrap-finalize-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-human-draft-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-human-finalize-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-template.md`
  - `cli:docs/en/specdojo/exec-templates/xp-common-conventions-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-common-conventions-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-freeform-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-fully-guided-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-job-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-recipe-guided-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-recipe-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-register-post-run-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-retrofit-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-rulebook-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-sample-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-template-maintenance-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrp-template.md`
  - `cli:docs/en/specdojo/exec-templates/xrr-template.md`
- 原文と 1 文ずつ（表と YAML は項目ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
- 原文を見ずに英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。原文の側の誤りは直さずに一覧に書く。
- 見出しがコードの対応の表と同じで、差し込みの目印の数と綴りが原文と同じである。agent が英語の指示だけで、日本語の指示と同じ作業と報告をできるかを確かめている。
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
