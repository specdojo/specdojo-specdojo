---
specdojo:
  id: prj-0001:pjr-psfy-i18n-docs-glossary-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-22T03:46:43Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-CYHR
---

# PJR-PSFY 用語集を訳語の正本にし、英語版の構造の照合の検査を作る

## 1. 概要

型でよく使う語を用語集に足して訳語の正本とし、翻訳の決まりの文書と、原文と英語版の構造を突き合わせる検査を作って、今ある英語版 41 件にかける

## 2. 入力

- indie の依頼（2026-12-22）: 文書と型の英語化（PJR-CYHR）を、対訳表と照合の検査、試しの訳 10 件から進める
- indie の判断（2026-12-22）: 対訳表は用語集に集約する

## 3. 完了条件

- 訳語の正本は、製品の用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`）の `englishName` と `aliases` とし、別の対訳表は作らない（indie の判断、2026-12-22）。
- 型（`cli:docs/ja/specdojo/` の rulebook・recipe・template・sample とガイド）でよく使うのに用語集に無い語を洗い出し、用語集に足す。足す先のファイル（既存の `gl-*.yaml` か、型の語の新しいファイルか）は、用語集の分け方に合わせて決め、理由を対応結果に書く。定義は原文の使い方から書き、推測で作らない。
- 語でない訳し方の決まり（文体、よく使う言い回しの訳し方、訳さない語: コマンド名・ファイル名・id・設定キーなど）は、翻訳の決まりの短い文書にまとめる。置き場所は、既存のガイド・standard の構成を読んで決める。
- 原文と英語版の構造を突き合わせる検査を作る。少なくとも次を確かめる: 見出しの数と階層、`specdojo.id`、リンクと wikilink の参照先、コードブロックの数と中身、表の行数、元の文書の版（`translated_from`）。用語集の訳語と違う訳語を使っていないかも、検査できる範囲で確かめる。既存の `cli:src/docs/translation-staleness.ts` と、検査の置き場（`cli:packages/docs-lint/` など）の今の作りに合わせる。
- 今ある英語版（`cli:docs/en/` の 41 件）に検査と、古い訳の検出（`translation-staleness`）をかけ、結果を対応結果に一覧で書く。英語版の文書そのものは、この項目では直さない。
- 検査のテストを足す。英語の固定の文の検査（`cli:tools/check-japanese-literals.mjs`）に当たらないようにする。
- 範囲の外の文書と、保護された設定（`package.json` など）は変えない。npm のスクリプトを足す必要があれば、案を対応結果に書く。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- typecheck・lint（ESLint は、新しく足したテストのファイルも含めて流す。型にしか使わない import は `import type` にする）・関係する単体テストを流す。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
