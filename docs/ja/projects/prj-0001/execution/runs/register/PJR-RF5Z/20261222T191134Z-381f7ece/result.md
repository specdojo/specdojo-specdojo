---
specdojo:
  id: prj-0001:xer-pjr-rf5z-20261222t191134z-381f7ece
  type: exec-result
  task_id: PJR-RF5Z
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-RF5Z/20261222T191134Z-381f7ece/plan.md
  started_at: "2026-12-22T19:11:47.002Z"
  completed_at: "2026-12-22T19:27:56.904Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 第 8 組の 39 件の英語版を cli:docs/en/specdojo/ に作成した（新規 22 件、`pjr-*` テンプレートの訳し直し 17 件）。個票の作業内容・対応結果・関連ドキュメントも記入した。整形と markdownlint は通り、構造の検査は親の検証に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/templates/pjr-change-request-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-decision-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-dependent-items-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-derived-items-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-epic-items-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-epic-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-handoff-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-handoffs-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-index-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-issue-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-note-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-question-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-risk-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-todo-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-views-by-owner-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-views-by-priority-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-views-by-status-template.md`: 変更
- `cli:docs/en/specdojo/recipes/exec-human-finalize-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/ifd-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/ifx-cmd-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/ifx-index-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/pm-communication-plan-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/pm-members-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/pm-organization-recipe.md`: 追加
- `cli:docs/en/specdojo/recipes/pm-plan-recipe.md`: 追加
- `cli:docs/en/specdojo/rulebooks/dct-index-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/ifd-mermaid-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/ifx-file-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/ifx-index-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/pm-communication-plan-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/pm-members-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/pm-organization-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/pm-plan-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/ifd-sample.md`: 追加
- `cli:docs/en/specdojo/samples/pm-communication-plan-sample.md`: 追加
- `cli:docs/en/specdojo/samples/pm-organization-sample.md`: 追加
- `cli:docs/en/specdojo/templates/ifd-template.md`: 追加
- `cli:docs/en/specdojo/templates/pm-communication-plan-template.md`: 追加
- `cli:docs/en/specdojo/templates/pm-organization-template.md`: 追加

## 3. 申し送り

- 構造の検査 cli:tests/docs/specdojo/translations.test.ts は、sandbox で検査の CLI の起動が許可されず実行していない。用語の warning も見ていない。親の cli:test-docs で確かめる。
- 残した日本語は、ifx-index-rulebook の `ファイル`・`メッセージ`・`コマンド`・`その他` と、ifx-file-rulebook の `kind: ファイル` だけ。ifx-index.schema.yaml が値を日本語で定めているため。
- 登録項目のステータスは、pjr-rulebook の英語版に合わせて Status と訳した。cli:src/register/messages/en.ts の `column.status` は State のままで、食い違っている（変更していない）。
- exec-human-finalize-recipe の `judgement` の値は Approved / Sent back と訳した。exec の result テンプレートの英語版を作るときに合わせる。
- 用語集に無い語の訳、英語版がまだ無い参照先、原文側の論点は個票の対応結果に書いた。
- 個票の Markdown リンクを調べる npm run validate:history-links は、この project の package.json に script が無く実行できなかった。個票に追記した参照は wikilink とインラインコードだけである。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-RF5Z` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-RF5Z` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-RF5Z` | merged    | not applicable | `571041ff8d36815fe75eea9f0ccb5bdda7383f75` | 2026-12-22T19:28:40.150Z |
| `prj-0001:PJR-RF5Z` | `vscode`   | `develop`              | `exec/prj-0001-PJR-RF5Z` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T19:28:40.150Z |

<!-- markdownlint-enable MD013 -->
