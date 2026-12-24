---
specdojo:
  id: prj-0001:xer-pjr-cakz-20261223t234618z-ea5b81cb
  type: exec-result
  task_id: PJR-CAKZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CAKZ/20261223T234618Z-ea5b81cb/plan.md
  started_at: "2026-12-23T23:46:38.172Z"
  completed_at: "2026-12-24T00:00:58.610Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 監査の指摘 6 件を仕分け、No 6・16・17・19 を再現テスト付きで直した。No 13 は設計どおりのため直さず、No 9 は選択肢とお勧めを個票に書いた。変更ファイルは、cli の `src/test-docs/`（`reports.ts`・`xml.ts`・`generate.ts`・`analyze.ts`・`tags.ts`・`messages/ja.ts`・`messages/en.ts`）、`src/trace/`（`specs-analyze.ts`・`specs-generate.ts`・`specs-render.ts`）、`src/shared/text.ts`、`src/schedule/strategy-generate-document.ts`、`packages/docs-lint/src/glob-files.ts`、`packages/docs-site/.vitepress/`（`own-value.ts`・`external-links.ts`・`exec-record-links.ts`・`site-scope.ts`・`config.mts`・`theme/FrontmatterTable.vue`）、日本語と英語の `command-reference-deliverables.md`、対応するテストと `tests/helpers/default-locale.ts`、および project の個票。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:packages/docs-lint/src/glob-files.ts`: 変更
- `cli:packages/docs-site/.vitepress/config.mts`: 変更
- `cli:packages/docs-site/.vitepress/exec-record-links.ts`: 変更
- `cli:packages/docs-site/.vitepress/external-links.ts`: 変更
- `cli:packages/docs-site/.vitepress/site-scope.ts`: 変更
- `cli:packages/docs-site/.vitepress/theme/FrontmatterTable.vue`: 変更
- `cli:src/schedule/strategy-generate-document.ts`: 変更
- `cli:src/shared/text.ts`: 変更
- `cli:src/test-docs/analyze.ts`: 変更
- `cli:src/test-docs/generate.ts`: 変更
- `cli:src/test-docs/messages/en.ts`: 変更
- `cli:src/test-docs/messages/ja.ts`: 変更
- `cli:src/test-docs/reports.ts`: 変更
- `cli:src/test-docs/tags.ts`: 変更
- `cli:src/test-docs/xml.ts`: 変更
- `cli:src/trace/specs-analyze.ts`: 変更
- `cli:src/trace/specs-generate.ts`: 変更
- `cli:src/trace/specs-render.ts`: 変更
- `cli:tests/packages/docs-lint/glob-files.test.ts`: 変更
- `cli:tests/packages/docs-site/external-links.test.ts`: 変更
- `cli:tests/packages/docs-site/site-scope.test.ts`: 変更
- `cli:tests/src/test-docs/generate.test.ts`: 変更
- `cli:tests/src/test-docs/report-details.test.ts`: 変更
- `cli:tests/src/test-docs/reports.test.ts`: 変更
- `cli:tests/src/trace/specs-generate.test.ts`: 変更
- `cli:packages/docs-site/.vitepress/own-value.ts`: 追加
- `cli:tests/helpers/default-locale.ts`: 追加
- `cli:tests/src/shared/text-order.test.ts`: 追加

## 3. 申し送り

- No 9（信頼する文書の範囲）は方針の決定が要る。案 A は描画する文書をすべて信頼すると決めてガイドに書く。案 B は A に加え、docs-lint に `script` の要素・イベントの属性・`javascript:` のリンク・コードの外の Vue の式を見つける規則を足す。案 C は `repos` の文書だけ、許した HTML の要素のほかを文字として描画する。お勧めは B（最初の版は警告にとどめる）で、0.20.0 の後に回す候補。決めるのは indie。
- No 13 は直さない。`trc-requirements-to-tests-rulebook` が、テストの合否を扱わず、対応テストの有無と有効かどうかで充足を判定すると定めているため。
- オーケストレーターへ: サイトの組み立て（`docs:build`）で、Frontmatter の値と wikilink に `constructor` を書いたページが描画できることを確かめる。`FrontmatterTable.vue` と `config.mts` の描画は、テストで直接は動かしていない。
- `site-scope.ts` のテスト 1 件は、直した後に足したため、直す前に落ちることは確かめていない。No 6・16・17・19 のほかのテスト 17 件は、直す前に落ちることを確かめた。
- 個票にない問題（直していない。コードを読んだだけ）: CBT の経路（`src/test-docs/cbt/run-report.ts`）は `testcase` の数だけを照らすため、読めない `failure` の要素があると、そのテストを合格と読む。旧形式に足した `findUnreadableTag` を使えば止められる。
- 個票にない問題（直していない。コードを読んだだけ）: ロケールを指定しない `localeCompare` が `src/dashboard/`・`src/catalog/`・`src/exec/`・`src/build/` などにも残る。commit する生成物を作る所から `compareInFixedLocale` に替えるのがよい。
- 個票にない問題（直していない。コードを読んだだけ）: docs-site の `product-repos.ts` と `site-scope.ts` は、文書そのものの id が `constructor` のとき、重複と見なして索引に入れない。
- CHANGELOG に書く事項は、個票の対応結果の「CHANGELOG に書く事項」にある（`CHANGELOG.md` は変えていない）。docs-lint と docs-site の package も変わった。
- 一時ファイル `tmp/cakz-tests.py` を project の worktree に消せずに残した（削除のコマンドが許可されていない）。`tmp/` 配下のため commit には入らない。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CAKZ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CAKZ` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-CAKZ` | merged    | not applicable | `3fcbd49cbcb2af15e768640673621ee9a17e7fca` | 2026-12-24T00:01:51.348Z |
| `prj-0001:PJR-CAKZ` | `vscode`   | `develop`              | `exec/prj-0001-PJR-CAKZ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T00:01:51.348Z |

<!-- markdownlint-enable MD013 -->
