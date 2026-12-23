---
specdojo:
  id: prj-0001:pjr-mjh6-i18n-develop-1224
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  owner: DEV
  registered_at: "2026-12-23T18:28:59Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-CYHR
---

# PJR-MJH6 develop から取り込んだ文書の変更を英語版に合わせる

## 1. 概要

文書の一式を作るガイドと事実の台帳の型などを英訳し、変わった文書の訳を合わせる

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。develop から取り込んだ変更を英語版に合わせる。

- 次の新しい 7 件の英語版がある。雛形の見出しは `cli:src/shared/document-headings.ts` の表の語に従い、差し込みの目印の数と綴りは原文と同じにする。
  - `cli:docs/en/specdojo/exec-templates/xep-cross-deliverable-check-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-cross-deliverable-check-template.md`
  - `cli:docs/en/specdojo/guides/document-set-guide.md`
  - `cli:docs/en/specdojo/recipes/prj-fact-ledger-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/prj-fact-ledger-rulebook.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md`
  - `cli:docs/en/specdojo/templates/prj-fact-ledger-template.md`
- 次の 19 件の英語版が、今の原文と同じ内容になっている。原文で変わった所だけを直し、ほかの訳は変えない。変わった所は、英語版の `source_hash` と原文を比べるか、原文と英語版を章ごとに照らして見つける。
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
- frontmatter の `translated_from` は今の原文に合わせてある。`index stale-translations` で、上の文書が古いと出ない。
- 新しいガイドを英語のサイトのメニューからも開ける。メニューの設定は `cli:packages/docs-site/.vitepress/sidebar-config.ts` である。
- ガイド「文書の一式を作る」の「作る文書を選ぶ」に、`catalog scaffold --size small` が最小の構成と同じ組を作ることを、日本語版と英語版の両方に 1〜2 文で足す。この 1 件だけは日本語版 `cli:docs/ja/specdojo/guides/document-set-guide.md` を変えてよい。
- 用語は用語集の `englishName` と、先に訳した英語版の語に合わせる。用語集に無い語は対応結果に一覧で書く。
- ほかの日本語の原文は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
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
