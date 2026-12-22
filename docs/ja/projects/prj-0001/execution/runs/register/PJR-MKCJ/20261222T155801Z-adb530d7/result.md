---
specdojo:
  id: prj-0001:xer-pjr-mkcj-20261222t155801z-adb530d7
  type: exec-result
  task_id: PJR-MKCJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-MKCJ/20261222T155801Z-adb530d7/plan.md
  started_at: "2026-12-22T15:58:19.430Z"
  completed_at: "2026-12-22T16:09:32.147Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 6 点の訳し分けを用語集（共通）と翻訳標準に入れ、英語版 3 件の読みにくい訳を直し、pjr-rulebook の英語版を今の原文から訳し直した。ほかの英語版 9 件も検索して直した。構造の検査は親の cli:test-docs で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/ryu-guide.md`: 変更
- `cli:docs/en/specdojo/recipes/cdfd-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/prj-issues-and-approach-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdfd-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/pjr-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/prj-issues-and-approach-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/sch-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/prj-issues-and-approach-sample.md`: 変更
- `cli:docs/en/specdojo/samples/sf-index-sample.md`: 変更
- `cli:docs/en/specdojo/templates/cdfd-template.md`: 変更
- `cli:docs/en/specdojo/templates/prj-issues-and-approach-template.md`: 変更
- `cli:docs/ja/product/010-business-specs/060-glossary/gl-common.yaml`: 変更
- `cli:docs/ja/specdojo/standards/translation-standard.md`: 変更

## 3. 申し送り

- CHANGELOG に書く事項: 英語版の流のガイド・概念データフロー図の rulebook・登録簿運用ガイドなどの読みにくい訳を直し、プロジェクト登録簿の rulebook の英語版を今の原文から訳し直した。用語集の「記帳」の英語名を `recording` に変え、翻訳標準に訳し分けを足した。
- 検索の結果: 直した後の `docs/en` で `record-keeping`・`Selectable`・`supplement`・`pass over` は 0 件。「見直す」の意味の `review` は `cdfd-recipe.md`、`prj-issues-and-approach` の rulebook・recipe・sample・template、`sf-index-sample.md` で直し、レビュー・審査・人による確かめの意味のものだけを残した。
- 構造の検査の CLI（`specdojo-docs-lint translation-structure`）は承認が要り executor では実行できなかった。親の `cli:test-docs` に含まれる `translations.test.ts` で、`pjr-rulebook.md` と 3 件の error が 0 件であることを確かめる。
- 原文の食い違い: `register-operation-guide.md` の原文は、内容が変質したときに type を `register update` で見直すと書くが、用語集（登録簿）は `register update` では分類を変えられないとする。原文は対象外のため変えていない。どちらが正しいかを確かめて原文を直す。
- `exec-operation-guide.md` の英語版は個票の「作業内容」の表を “Work content” と訳しているが、英語版の template の見出しは `Work items` である。6 点の外のため変えていない。
- 用語 ID `tm-record-keeping` は、`bdd-register-entry.yaml` などが参照しているため変えていない。
- worktree の `tmp/mkcj-edit.py` は削除に承認が要り消せなかったため空にした。commit の対象外で、worktree を外すと消える。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-MKCJ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-MKCJ` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-MKCJ` | merged    | not applicable | `20cb944d7e7b9d16b051c0c853e7c89ef8bd6758` | 2026-12-22T16:10:42.313Z |
| `prj-0001:PJR-MKCJ` | `vscode`   | `develop`              | `exec/prj-0001-PJR-MKCJ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T16:10:42.313Z |

<!-- markdownlint-enable MD013 -->
