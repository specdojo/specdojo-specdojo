---
specdojo:
  id: prj-0001:pjr-c73q-i18n-draft-translate-10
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
  registered_at: "2026-12-22T22:40:43Z"
  derived_from:
    - PJR-CYHR
---

# PJR-C73Q draft の文書と型を英訳する（第 10 組／18）

## 1. 概要

draft の英訳のうち第 10 組の 18 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 18 件の英語版が、下のパスにある。原文は cli の日本語版の同じ相対パスで、`specdojo.id` は原文と同じである。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/en/specdojo/recipes/mtp-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/mtp-rulebook.md`
  - `cli:docs/en/specdojo/samples/mtp-sample.md`
  - `cli:docs/en/specdojo/templates/mtp-template.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-availability-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-availability-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-index-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-integrity-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-integrity-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-maintainability-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-maintainability-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-operations-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-operations-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-performance-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-performance-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-reliability-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-reliability-sample.md`
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
