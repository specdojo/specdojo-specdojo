---
specdojo:
  id: prj-0001:xer-pjr-91ds-20261221t150909z-22be787b
  type: exec-result
  task_id: PJR-91DS
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-91DS/20261221T150909Z-22be787b/plan.md
  started_at: "2026-12-21T15:14:29.592Z"
  completed_at: "2026-12-21T15:35:25.441Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- cli:src/trace/ の固定の文を日本語と英語の表へ移し、設定の `output_locale` が en のとき trace specs の対応表と検査の表示、trace stale --report の朝報告を英語で書くようにした。日本語の出力は、変更前の実装で作った期待値と一致する。cli:src/trace/ を日本語の固定の文の検査の対象に加え、設定リファレンス、コマンドリファレンス、個票を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:src/trace/command.ts`: 変更
- `cli:src/trace/specs-analyze.ts`: 変更
- `cli:src/trace/specs-config.ts`: 変更
- `cli:src/trace/specs-generate.ts`: 変更
- `cli:src/trace/specs-handwritten.ts`: 変更
- `cli:src/trace/specs-render.ts`: 変更
- `cli:src/trace/specs-types.ts`: 変更
- `cli:src/trace/stale-report.ts`: 変更
- `cli:tests/src/shared/message-catalogs.test.ts`: 変更
- `cli:tests/src/trace/specs-generate.test.ts`: 変更
- `cli:tools/check-japanese-literals.mjs`: 変更
- `cli:src/trace/messages/en.ts`: 追加
- `cli:src/trace/messages/index.ts`: 追加
- `cli:src/trace/messages/ja.ts`: 追加
- `cli:tests/fixtures/trace-locale/en-empty.snap`: 追加
- `cli:tests/fixtures/trace-locale/en-full.snap`: 追加
- `cli:tests/fixtures/trace-locale/en-handwritten.snap`: 追加
- `cli:tests/fixtures/trace-locale/en-satisfied.snap`: 追加
- `cli:tests/fixtures/trace-locale/en-stale-empty.snap`: 追加
- `cli:tests/fixtures/trace-locale/en-stale-full.snap`: 追加
- `cli:tests/fixtures/trace-locale/ja-empty.snap`: 追加
- `cli:tests/fixtures/trace-locale/ja-full.snap`: 追加
- `cli:tests/fixtures/trace-locale/ja-handwritten.snap`: 追加
- `cli:tests/fixtures/trace-locale/ja-satisfied.snap`: 追加
- `cli:tests/fixtures/trace-locale/ja-stale-empty.snap`: 追加
- `cli:tests/fixtures/trace-locale/ja-stale-full.snap`: 追加
- `cli:tests/src/trace/trace-locale.test.ts`: 追加

## 3. 申し送り

- 以前の版が日本語だけで書いた章の見出しと表は、読み戻しの目印のため訳さず、`i18n-exempt` のコメントで検査から外した。英語の設定でも、手書きの章が残っているときの案内には、前の文書にある日本語の見出しが引用符の中に出る。
- `trace specs` は、言語を選ぶために `.specdojo/specdojo.config.json` を読むようになった。ファイルが無ければ今までどおり日本語で動く。内容が不正なときは、ほかのコマンドと同じくエラーで止まる。
- 生成した対応表は、どちらの言語でも日本語の `trc-requirements-to-specs-rulebook` を指す。rulebook の英語版はこの項目の範囲の外。
- 要求→テストの対応表（`cli:src/test-docs/`）は対象のフォルダの外のため、日本語のまま残した。
- CHANGELOG に書く事項（区分: 追加）: 設定の `output_locale` を `en` にすると、`specdojo trace specs` が作る要求→仕様の対応表と検査の表示、`specdojo trace stale --report` が書く朝報告も英語で書きます。設定していない場合の出力は変わりません（PJR-91DS）。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-91DS` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-91DS` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-91DS` | merged    | not applicable | `cb08f6b448f40b5d44195dc950656c5e97b8b39f` | 2026-12-21T15:36:02.780Z |
| `prj-0001:PJR-91DS` | `vscode`   | `develop`              | `exec/prj-0001-PJR-91DS` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T15:36:02.780Z |

<!-- markdownlint-enable MD013 -->
