---
specdojo:
  id: prj-0001:pjr-1c91-i18n-yaml-samples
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
  registered_at: "2026-12-23T13:02:32Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-CYHR
---

# PJR-1C91 YAML の完成例と本文の schema を英訳する

## 1. 概要

外部連携や用語集などの YAML の完成例と、文書の種類ごとの schema を英訳する

## 2. 入力

- 2026-12-23 に indie が、0.19.3 を出さずに 0.20.0 を目指し、agent への指示書も 0.20.0 で英語にすることを承認した
- きぬやの会計の人物「算野」の読みは Sanno（2026-12-23 に indie が確認）

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 12 件の英語版が下のパスにある。原文は cli の日本語版の同じファイル名である。非推奨の tml-sample は訳さない。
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
- 次の 3 件の schema の英語版が下のパスにある。英語の文書の見出しで検査できる中身にし、英語版のガイド・考え方・リファレンスのうち、日本語版が通るものは英語版も通る。
  - `cli:docs/en/specdojo/schemas/v1/guide-content.schema.yaml`
  - `cli:docs/en/specdojo/schemas/v1/philosophy-content.schema.yaml`
  - `cli:docs/en/specdojo/schemas/v1/reference-content.schema.yaml`
- 訳すのは、人が読む値とコメントだけである。キー・ID・列挙値・パスの形は原文と同じで、YAML の構造（キーの並びと数）も同じである。先頭の schema の指定で検査が通る。用語集の完成例は、英語の利用者が用語集を作る手本として読めるようにし、`term`・`englishName`・`locale` の扱いを決めて理由を対応結果に書く。
- きぬやの完成例の人名・店名・用語は、先に訳した英語版の完成例と同じである（算野は Sanno）。
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従い、先に訳した英語版の文書と同じ語を使う。規則の強さ・条件・例外・数値・範囲が原文と同じである。英語だけで読んで意味が通る。
- 人が読む文・表・説明・コメントに日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で対応結果に一覧にする。
- 日本語の原文 `cli:docs/ja/` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。

## 4. 作業内容

| No  | 作業                | 担当 | 状態 | メモ |
| --- | ------------------- | ---- | ---- | ---- |
| 1   | 英訳する            | DEV  | open | -    |
| 2   | schema の検査を通す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
