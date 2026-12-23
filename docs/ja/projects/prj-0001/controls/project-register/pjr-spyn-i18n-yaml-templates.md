---
specdojo:
  id: prj-0001:pjr-spyn-i18n-yaml-templates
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
  registered_at: "2026-12-23T13:01:27Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-CYHR
---

# PJR-SPYN YAML の雛形を英訳する

## 1. 概要

成果物カタログなどの YAML の雛形と、型の入口の文書を英訳する

## 2. 入力

- 2026-12-23 に indie が、0.19.3 を出さずに 0.20.0 を目指し、agent への指示書も 0.20.0 で英語にすることを承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 31 件の英語版が下のパスにある。原文は cli の日本語版の同じファイル名である。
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
- 型の入口の文書 `cli:docs/en/specdojo/index.md` があり、中のリンクが英語版を指す。
- 訳すのは、人が読む値（名前・題・説明・完了条件など）とコメントだけである。キー・ID・列挙値・パスの形・差し込みの目印は原文と同じで、YAML の構造（キーの並びと数）も同じである。先頭の schema の指定で検査が通る。
- `kata_locale` を `en` にして成果物カタログを作るコマンド（`catalog scaffold` など）を流し、英語の雛形から作られ、`catalog validate` が通ることをテストか実物で確かめている。日本語の値に頼って動く箇所が見つかれば、直すか、対応結果に書く。
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従い、先に訳した英語版の文書と同じ語を使う。規則の強さ・条件・例外・数値・範囲が原文と同じである。英語だけで読んで意味が通る。
- 人が読む文・表・説明・コメントに日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で対応結果に一覧にする。
- 日本語の原文 `cli:docs/ja/` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。

## 4. 作業内容

| No  | 作業                     | 担当 | 状態 | メモ |
| --- | ------------------------ | ---- | ---- | ---- |
| 1   | 英訳する                 | DEV  | open | -    |
| 2   | カタログを作って確かめる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
