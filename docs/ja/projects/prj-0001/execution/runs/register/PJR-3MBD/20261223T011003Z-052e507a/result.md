---
specdojo:
  id: prj-0001:xer-pjr-3mbd-20261223t011003z-052e507a
  type: exec-result
  task_id: PJR-3MBD
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3MBD/20261223T011003Z-052e507a/plan.md
  started_at: "2026-12-23T01:10:15.120Z"
  completed_at: "2026-12-23T01:23:34.316Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 第 7 組の 17 件を cli:docs/en/specdojo/ に英訳し、個票の作業内容・対応結果・関連ドキュメントを更新した。整形と markdownlint は通過。構造の検査と用語の警告の確認は親の検証・orchestrator に残る。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/cnd-recipe.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cdr-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cdsd-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/clis-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cnd-mermaid-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cnd-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cop-index-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cop-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/cdr-sample.md`: 追加
- `cli:docs/en/specdojo/samples/cdsd-sample.md`: 追加
- `cli:docs/en/specdojo/samples/clis-sample.md`: 追加
- `cli:docs/en/specdojo/samples/cnd-sample.md`: 追加
- `cli:docs/en/specdojo/samples/cop-index-sample.md`: 追加
- `cli:docs/en/specdojo/samples/cop-sample.md`: 追加
- `cli:docs/en/specdojo/templates/cdfd-uc-template.md`: 追加
- `cli:docs/en/specdojo/templates/cdr-template.md`: 追加
- `cli:docs/en/specdojo/templates/cnd-template.md`: 追加

## 3. 申し送り

- specdojo-docs-lint translation-structure は executor の環境で許可されず未実施。translations.test.ts、lint:fm、lint:mermaid、lint:d2 も executor では流していない。親の検証・orchestrator で確かめる（個票の作業 3 は open のまま）。
- validate:history-links は project の package.json に該当スクリプトが無く実行できなかった。個票には Markdown リンクを書いておらず、wikilink だけを使っている。
- 日本語を残した箇所は 2 つ。cdr-sample の `顧客台帳.つけ上限`（dmd-sample の項目を特定する値）と、clis-rulebook のリンク先 `command-reference-exec#_1-実行する`。どちらも参照先の英語版が無いため。
- 英語版がまだ無い参照先の章: cdfd-uc-rulebook「描き方の選択」→ Choosing how to draw、cdfd-d2-rulebook「色と線の決まり」→ Rules for colors and lines、command-reference-exec「実行する」→ Run。英語版を作るときに見出しをそろえる。
- 用語集に無い語・訳・場所は個票の対応結果に主なものを表で載せた。`cop-*` の「完了条件」は切替作業の段の条件のため completion condition と訳しており、done criteria の用語の警告が出る見込み。
- 原文の見直しの判断が要る: cnd-mermaid-rulebook の「短い日本語で書く」と cdsd-rulebook の「日本語の単数形を基本とし」は規則を変えないよう Japanese のまま訳したが、英語の成果物には合わない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-3MBD` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-3MBD` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-3MBD` | merged    | not applicable | `167d98133a9d3d3b198be791f3446da0dadccb1c` | 2026-12-23T01:24:15.831Z |
| `prj-0001:PJR-3MBD` | `vscode`   | `develop`              | `exec/prj-0001-PJR-3MBD` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T01:24:15.831Z |

<!-- markdownlint-enable MD013 -->
