---
specdojo:
  id: prj-0001:xer-pjr-3g1q-20261221t214143z-ab806d7f
  type: exec-result
  task_id: PJR-3G1Q
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3G1Q/20261221T214143Z-ab806d7f/plan.md
  started_at: "2026-12-21T21:41:54.794Z"
  completed_at: "2026-12-21T22:05:45.958Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- test-docs の固定の文を cli:src/test-docs/messages/ の日英の表へ移し、設定の `output_locale` で test-docs generate の文書・画面の表示・エラーを英語にできるようにした。日本語の出力は、変える前の実装で作った期待値と一致する。人が書く表と前の版の文書は日英どちらの名前でも読む。cbt-report.schema.yaml に英語の side・layer の値を足し、日本語の固定の文の検査の対象に src/test-docs を入れ、設定リファレンス・コマンドリファレンス・個票を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference-deliverables.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:docs/specdojo/schemas/v1/cbt-report.schema.yaml`: 変更
- `cli:src/test-docs/analyze.ts`: 変更
- `cli:src/test-docs/cbt/config.ts`: 変更
- `cli:src/test-docs/cbt/contracts.ts`: 変更
- `cli:src/test-docs/cbt/evaluate.ts`: 変更
- `cli:src/test-docs/cbt/generate.ts`: 変更
- `cli:src/test-docs/cbt/load.ts`: 変更
- `cli:src/test-docs/cbt/match.ts`: 変更
- `cli:src/test-docs/cbt/report-markdown.ts`: 変更
- `cli:src/test-docs/cbt/report.ts`: 変更
- `cli:src/test-docs/cbt/runs.ts`: 変更
- `cli:src/test-docs/cbt/smoke.ts`: 変更
- `cli:src/test-docs/cbt/table.ts`: 変更
- `cli:src/test-docs/cbt/types.ts`: 変更
- `cli:src/test-docs/command.ts`: 変更
- `cli:src/test-docs/config.ts`: 変更
- `cli:src/test-docs/generate.ts`: 変更
- `cli:src/test-docs/render.ts`: 変更
- `cli:src/test-docs/requirements.ts`: 変更
- `cli:src/test-docs/types.ts`: 変更
- `cli:tests/src/shared/message-catalogs.test.ts`: 変更
- `cli:tests/src/test-docs/cbt/documents.test.ts`: 変更
- `cli:tools/check-japanese-literals.mjs`: 変更
- `cli:src/test-docs/cbt/stage.ts`: 追加
- `cli:src/test-docs/messages/en.ts`: 追加
- `cli:src/test-docs/messages/index.ts`: 追加
- `cli:src/test-docs/messages/ja.ts`: 追加
- `cli:tests/fixtures/test-docs-locale/en-cbt-errors.snap`: 追加
- `cli:tests/fixtures/test-docs-locale/en-cbt-minimal.snap`: 追加
- `cli:tests/fixtures/test-docs-locale/en-cbt-unmet.snap`: 追加
- `cli:tests/fixtures/test-docs-locale/en-cbt.snap`: 追加
- `cli:tests/fixtures/test-docs-locale/en-legacy-empty.snap`: 追加
- `cli:tests/fixtures/test-docs-locale/en-legacy-error.snap`: 追加
- `cli:tests/fixtures/test-docs-locale/en-legacy-handwritten.snap`: 追加
- `cli:tests/fixtures/test-docs-locale/en-legacy.snap`: 追加
- `cli:tests/fixtures/test-docs-locale/ja-cbt-errors.snap`: 追加
- `cli:tests/fixtures/test-docs-locale/ja-cbt-minimal.snap`: 追加
- `cli:tests/fixtures/test-docs-locale/ja-cbt-unmet.snap`: 追加
- `cli:tests/fixtures/test-docs-locale/ja-cbt.snap`: 追加
- `cli:tests/fixtures/test-docs-locale/ja-legacy-empty.snap`: 追加
- `cli:tests/fixtures/test-docs-locale/ja-legacy-error.snap`: 追加
- `cli:tests/fixtures/test-docs-locale/ja-legacy-handwritten.snap`: 追加
- `cli:tests/fixtures/test-docs-locale/ja-legacy.snap`: 追加
- `cli:tests/helpers/test-docs-locale-fixture.ts`: 追加
- `cli:tests/src/test-docs/test-docs-locale.test.ts`: 追加

## 3. 申し送り

- 言語の設定の名前は、PJR-E83H の確認が終わるまで `output_locale` のままとした。
- `test-docs generate` は言語を選ぶために `.specdojo/specdojo.config.json` を読むようになった。ファイルが無ければ日本語で動く。内容が不正なときは止まる（終了コードは旧形式の設定で 1、`kind: cbt-report` で 2）。
- `cbt-report.json` の `side`・`layer`・`stage` は、契約一覧と設定ファイルに書いたとおりの言語の値を残す。英語の契約一覧では英語の値になるため、schema の `side`・`layer` の値を足した。日本語の契約一覧から作る値は変わらない。
- `Smoke tests` と `Scenario contract tests` は、日本語の設定でも決まった段の名前として読む。この英語の名前を自由に決めた段の名前として使っていた場合は扱いが変わる。
- 要求文書の要約の列は、今までどおり日本語の列の名前で探す。英語の表では、項目 ID でない最初のセルを要約にする。英語の列の名前を足すと、言語を設定していない利用者の出力が変わりうるため足していない。
- rulebook と CBT の文書の型の英語版は、この項目の範囲の外。
- CHANGELOG に書く事項は個票の対応結果に書いた。`CHANGELOG.md` は変えていない。
- 個票に対する history-links の検査（`npx specdojo-docs-lint history-links`）は、直接の実行に承認が要り流せなかった。Markdown リンクがないことは検索で確かめた。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links の script がなく、検査コマンドの直接の実行は承認が要るため。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-3G1Q` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-3G1Q` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-3G1Q` | merged    | not applicable | `d43fbfa5bb3fa7cf28e15e53198471a1e413ef63` | 2026-12-21T22:06:43.345Z |
| `prj-0001:PJR-3G1Q` | `vscode`   | `develop`              | `exec/prj-0001-PJR-3G1Q` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T22:06:43.345Z |

<!-- markdownlint-enable MD013 -->
