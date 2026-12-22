---
specdojo:
  id: prj-0001:xer-pjr-yqf3-20261222t151841z-f0db24b6
  type: exec-result
  task_id: PJR-YQF3
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-YQF3/20261222T151841Z-f0db24b6/plan.md
  started_at: "2026-12-22T15:18:52.442Z"
  completed_at: "2026-12-22T15:43:47.733Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 英語版の文書・用語集・翻訳標準・CLI の見出しを indie の決定した訳語にそろえた。CLI は en で Done criteria を書き、完了条件・Done criteria・Completion criteria の 3 つの見出しを読む。関係する単体テスト、構造の検査、ESLint、typecheck、markdownlint、用語集の検査は合格した。未使用の一時ファイル tmp/yqf3-edit.py（git の管理外）は、rm が許可されず残っている。

## 2. 変更ファイル

- `cli:README.md`: 変更
- `cli:docs/en/specdojo/guides/civic-tech-starter-guide.md`: 変更
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/quick-start-guide.md`: 変更
- `cli:docs/en/specdojo/guides/register-operation-guide.md`: 変更
- `cli:docs/en/specdojo/guides/ryu-guide.md`: 変更
- `cli:docs/en/specdojo/recipes/br-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/cdfd-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/prj-issues-and-approach-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/br-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdfd-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/pjr-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/prj-issues-and-approach-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/sf-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/sld-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/cdfd-sample.md`: 変更
- `cli:docs/en/specdojo/samples/prj-issues-and-approach-sample.md`: 変更
- `cli:docs/en/specdojo/samples/sf-index-sample.md`: 変更
- `cli:docs/en/specdojo/templates/br-template.md`: 変更
- `cli:docs/en/specdojo/templates/cdfd-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-change-request-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-epic-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-issue-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-question-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-risk-template.md`: 変更
- `cli:docs/en/specdojo/templates/pjr-todo-template.md`: 変更
- `cli:docs/en/specdojo/templates/prj-issues-and-approach-template.md`: 変更
- `cli:docs/ja/product/010-business-specs/060-glossary/gl-kata.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/060-glossary/gl-planning.yaml`: 変更
- `cli:docs/ja/product/010-business-specs/060-glossary/gl-quality.yaml`: 変更
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 変更
- `cli:docs/ja/specdojo/samples/gl-sample.yaml`: 変更
- `cli:docs/ja/specdojo/standards/translation-standard.md`: 変更
- `cli:docs/specdojo/schemas/v1/dct.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/notice.schema.yaml`: 変更
- `cli:docs/specdojo/schemas/v1/register-item-frontmatter.schema.yaml`: 変更
- `cli:src/exec/messages/en.ts`: 変更
- `cli:src/exec/run/change-scope.ts`: 変更
- `cli:src/exec/smoke.ts`: 変更
- `cli:src/notice/messages/en.ts`: 変更
- `cli:src/register/messages/en.ts`: 変更
- `cli:src/register/ticket-headings.ts`: 変更
- `cli:tests/fixtures/exec-records-locale/en-progress.snap`: 変更
- `cli:tests/fixtures/notice-locale/en.snap`: 変更
- `cli:tests/fixtures/register-locale/en-screens.snap`: 変更
- `cli:tests/src/exec/register-plan-escape.test.ts`: 変更
- `cli:tests/src/exec/run/change-scope.test.ts`: 変更
- `cli:tests/src/notice/notice-locale.test.ts`: 変更
- `cli:tests/src/register/section.test.ts`: 変更
- `cli:tests/src/register/ticket-headings.test.ts`: 追加

## 3. 申し送り

- `tmp/yqf3-edit.py`（project の task worktree、git の管理外、未使用）を削除する。executor の環境では `rm` に承認が必要で消せなかった。完了条件の「一時ファイルを残さない」はこの 1 件だけ未達である
- CHANGELOG に書く事項: 英語の出力（`output_locale: en`）と英語の個票の template で、完了条件の見出しを `Completion criteria` から `Done criteria` に改めた。旧見出しの個票も引き続き読め、`register update --section` も両方の名前を受け付ける。英語版の訳語（process area・shop representative・open question・Ryu・Waza・Shu-Ha-Ri・finalize と decide の訳し分け）をそろえた
- 訳語の検索の結果: `docs/en` と `README.md` に `shop owner representative`・`point at issue`・`Practice Guide`・「プロセス領域」・「守破離」は 0 件。`completion criteria` は `exec-operation-guide.md` のコマンド例 1 件だけで、日本語の原文のコードブロックとの完全な一致が要るため残した。直すには原文も同時に変える。`settlement` は `sf-index-sample.md` の会計の精算の意味だけである
- 用語の重複を避けるため、`gl-planning.yaml` の `tm-approach` の別名から流・Ryu を外し、`gl-kata.yaml` の新しい語に移した
- 全件のテストと `docs:build` は executor では流していない。親の検証とオーケストレーターが確かめる

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-YQF3` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-YQF3` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-YQF3` | merged    | not applicable | `64ec27cf7cfd0298f568d6403b041d46099f9ea9` | 2026-12-22T15:44:29.622Z |
| `prj-0001:PJR-YQF3` | `vscode`   | `develop`              | `exec/prj-0001-PJR-YQF3` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T15:44:29.622Z |

<!-- markdownlint-enable MD013 -->
