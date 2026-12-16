---
specdojo:
  id: prj-0001:xer-pjr-dz5q-20261216t131543z-89b695ad
  type: exec-result
  task_id: PJR-DZ5Q
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-DZ5Q/20261216T131543Z-89b695ad/plan.md
  started_at: "2026-12-16T13:15:52.690Z"
  completed_at: "2026-12-16T13:43:24.820Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 前回の `cli:test-unit` の失敗 1 件を直した。`tests/src/test-docs/cbt/collect.integration.test.ts` の git の起動に `gitEnvironment()` を渡した。ほかの実装と個票は変えていない。単体テストと統合テストの合否は親の検証で決まる。段 2 の実装全体（`specdojo test-docs collect` の vitest・Playwright、テスト、見本、個票の更新）は前回の実行で済んでいる。

## 2. 変更ファイル

- `cli:src/test-docs/cbt/inventory.ts`: 変更
- `cli:src/test-docs/command.ts`: 変更
- `cli:src/test-docs/reports.ts`: 変更
- `cli:src/test-docs/cbt/collect-playwright.ts`: 追加
- `cli:src/test-docs/cbt/collect-vitest.ts`: 追加
- `cli:src/test-docs/cbt/collect.ts`: 追加
- `cli:src/test-docs/cbt/collected.ts`: 追加
- `cli:tests/fixtures/test-docs-cbt/vitest/cases/broken.case.ts`: 追加
- `cli:tests/fixtures/test-docs-cbt/vitest/cases/cash-sale.case.ts`: 追加
- `cli:tests/fixtures/test-docs-cbt/vitest/cases/only-describe.case.ts`: 追加
- `cli:tests/fixtures/test-docs-cbt/vitest/cases/only-in-skip.case.ts`: 追加
- `cli:tests/fixtures/test-docs-cbt/vitest/cases/only.case.ts`: 追加
- `cli:tests/fixtures/test-docs-cbt/vitest/cases/receipt.case.ts`: 追加
- `cli:tests/fixtures/test-docs-cbt/vitest/failing.config.ts`: 追加
- `cli:tests/fixtures/test-docs-cbt/vitest/narrowed.config.ts`: 追加
- `cli:tests/fixtures/test-docs-cbt/vitest/vitest.config.ts`: 追加
- `cli:tests/src/test-docs/cbt/collect-playwright.test.ts`: 追加
- `cli:tests/src/test-docs/cbt/collect.integration.test.ts`: 追加

## 3. 申し送り

- 設計に足したこと: `--output`（必須）、`--vitest-config`、vitest の設定に絞り込みや分割があれば失敗、Playwright の出力は引数に `--list` があるものだけを受ける、Playwright の知らない引数は失敗、1 件も集まらなければ失敗。理由は個票の対応結果に書いた。
- 見分けられない絞り込み: Playwright の設定ファイルに 1 つの正規表現で書いた `grep` は、JSON で既定値と同じ `{}` になるため検出できない。`grepInvert` と配列の `grep` は失敗にする。
- Playwright の一覧の JSON はテストごとの `retries` を持たないため、`test.describe.configure` で変えた回数は分からず、project の値を使う。
- `commit` は `collect` を流したときのもの。Playwright の出力を作った commit は分からないため、同じ commit で続けて流す必要がある（`--help` に書いた）。
- Playwright の `repeatEach` が 2 以上の出力は、実物がなく確かめていない。
- `dirty` は未追跡のファイルも数える。書き出し先を `.gitignore` に入れていないと、次の収集から真になる（原因のファイルを警告に出す）。
- 段 5 で、上の制約と、vitest がテストのファイル・setup・globalSetup を読み込むことをコマンドリファレンスに書く。
- 作業内容の No 3（差分を読み、実物の入力で確かめて develop へ入れる）はオーケストレーターの担当のため `open` のまま残した。Playwright の `list.json` の成功側は executor が手で流せていないため、あわせて確かめる。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-DZ5Q` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch             | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-DZ5Q` | `cli`      | `feature/test-docs-cbt-report` | `exec/prj-0001-PJR-DZ5Q` | merged    | not applicable | `9b1cb08a555d1e09729fa83ae91d778b2769c18c` | 2026-12-16T13:51:01.596Z |
| `prj-0001:PJR-DZ5Q` | `vscode`   | `develop`                      | `exec/prj-0001-PJR-DZ5Q` | unchanged | not applicable | not applicable (no changes)                | 2026-12-16T13:51:01.596Z |

<!-- markdownlint-enable MD013 -->
