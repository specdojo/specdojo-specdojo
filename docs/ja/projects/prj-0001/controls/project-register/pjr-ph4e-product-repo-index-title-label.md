---
specdojo:
  id: prj-0001:pjr-ph4e-product-repo-index-title-label
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-11T12:58:30Z"
  completed_at: "2026-12-11T13:20:47Z"
  conclusion: "取り込んだ製品の入口のページの見出しを、サイドバーと同じ productSectionText で「プロダクト: `<label>`」にした（cli fa79f64）"
  derived_from:
    - PJR-2TQS
  commit_type: fix
  commit_scope: docs-site
---

# PJR-PH4E 取り込んだ製品の入口のページの見出しをサイドバーの区画の名前に揃える

## 1. 概要

docs.specdojo.org の LP の入口のページの見出しが「プロダクト: specdojo-lp」で、サイドバーの区画「プロダクト: lp」と揃っていない。SPECDOJO_DOCS_PRODUCT_REPOS の label を見出しにも使う

## 2. 入力

- 2026-12-11 の /next/ で確かめた: /next/ja/product/specdojo-lp/ の H1 は「プロダクト: specdojo-lp」、サイドバーは「プロダクト: lp」（label は deploy.yml の `SPECDOJO_DOCS_PRODUCT_REPOS` で lp）
- label を設定しないときは今までどおりリポジトリ名を使う

## 3. 完了条件

- 取り込んだ製品のリポジトリの入口のページ（`cli:packages/docs-site/.vitepress/product-repos.ts` が作る `/<locale>/product/<リポジトリ名>/` の index）の見出しを、サイドバーの区画と同じ「プロダクト: `<label>`」にする。`label` は `SPECDOJO_DOCS_PRODUCT_REPOS` の `label` とし、無ければ今までどおりリポジトリ名を使う。
- 入口のページの本文の、どのリポジトリから取り込んだかの説明（リポジトリ `<リポジトリ名>` の `docs/ja/product/` から取り込んだ旨）は、リポジトリ名のまま残す。
- 見出しとサイドバーの区画の名前を、同じ関数（または同じ値）から作り、二か所で別々に組み立てない。
- `label` がある場合と無い場合の入口のページの見出しを、`cli:tests/packages/docs-site/product-repos.test.ts` で確かめる。環境変数を設定しない既定の組み立ての動きは変えない。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。

## 4. 作業内容

| No  | 作業                                                | 担当                  | 状態 | メモ                                                                                                                                                                      |
| --- | --------------------------------------------------- | --------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 入口のページの見出しを label から作り、テストを足す | executor              | done | 実装とテストを追加。検証は親の検査に委ねる                                                                                                                                |
| 2   | 確かめて cli の develop へ取り込む                  | specdojo-orchestrator | done | 見出しがサイドバーと同じ productSectionText から作られることを差分で確かめ、cli の develop へ fa79f64 で取り込んだ。tests/packages/docs-site は 216 件が通った（未 push） |

## 5. 対応結果

- `cli:packages/docs-site/.vitepress/product-repos.ts` の `defaultIndexPage` に `label` を渡せるようにし、見出しをサイドバーの区画と同じ `productSectionText(label ?? repoName)` で作る。本文のリポジトリ名の説明は変えない。
- `cli:tests/packages/docs-site/product-repos.test.ts` に label がある場合のテストを追加した。label が無い場合は既存のテストが引き続き確かめる。
- 残課題: 作業 2（develop への取り込み）はオーケストレーターが行う。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
