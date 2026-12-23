---
specdojo:
  id: prj-0001:pjr-4dn0-i18n-draft-review-10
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
  registered_at: "2026-12-22T22:42:16Z"
  block_reason: executor rate limit reached
  derived_from:
    - PJR-CYHR
---

# PJR-4DN0 draft の英語版を別の agent がレビューする（第 10 組／18）

## 1. 概要

opus が訳した第 10 組の 18 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 10 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 18 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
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
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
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
