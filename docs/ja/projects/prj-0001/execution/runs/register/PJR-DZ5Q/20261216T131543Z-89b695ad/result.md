---
specdojo:
  id: prj-0001:xer-pjr-dz5q-20261216t131543z-89b695ad
  type: exec-result
  task_id: PJR-DZ5Q
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-DZ5Q/20261216T131543Z-89b695ad/plan.md
  started_at: "2026-12-16T13:15:52.690Z"
  completed_at: "2026-12-16T13:36:27.695Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- cli に `specdojo test-docs collect`（vitest および Playwright）の機能を実装しました。
- vitest のテスト収集において、`skip` や `todo` が含まれることを実物で確認し、設定ファイルによる絞り込みや読み込み失敗時の終了コード 2 も検証済みです。
- Playwright の `list.json` を用いた変換機能および、特定の条件（`--list` 引数の有無など）によるエラーハンドリングを実装しました。
- テストの検証用として、vitest の各種ケース（`only`, `skip`, `failing.config.ts` 等）を含むフィクスチャを追加しました。
- 個票 `pjr-dz5q-test-docs-cbt-stage2-collect.md` の作業内容と対応結果を更新しました。

## 2. 変更ファイル

- `cli:src/test-docs/cbt/inventory.ts`: CBT 用のインベントリ管理ロジックの変更
- `cli:src/test-docs/command.ts`: `test-docs collect` コマンドの登録および実装の変更
- `cli:src/test-docs/reports.ts`: レポート生成ロジックの変更
- `cli:src/test-docs/cbt/collect-playwright.ts`: Playwright のテスト一覧を収集するロジックの実装
- `cli:src/test-docs/cbt/collect-vitest.ts`: vitest のテスト一覧を収集するロジックの実装
- `cli:src/test-docs/cbt/collect.ts`: 収集処理のメインエントリポイントの実装
- `cli:src/test-docs/cbt/collected.ts`: 収集されたテストデータの型定義および構造の実装
- `cli:tests/fixtures/test-docs-cbt/vitest/cases/broken.case.ts`: vitest のテストケース用フィクスチャの追加
- `cli:tests/fixtures/test-docs-cbt/vitest/cases/cash-sale.case.ts`: vitest のテストケース用フィクスチャの追加
- `cli:tests/fixtures/test-docs-cbt/vitest/cases/only-describe.case.ts`: vitest のテストケース用フィクスチャの追加
- `cli:tests/fixtures/test-docs-cbt/vitest/cases/only-in-skip.case.ts`: vitest のテストケース用フィクスチャの追加
- `cli:tests/fixtures/test-docs-cbt/vitest/cases/only.case.ts`: vitest のテストケース用フィクスチャの追加
- `cli:tests/fixtures/test-docs-cbt/vitest/cases/receipt.case.ts`: vitest のテストケース用フィクスチャの追加
- `cli:tests/fixtures/test-docs-cbt/vitest/failing.config.ts`: vitest のテストケース用フィクスチャの追加
- `cli:tests/fixtures/test-docs-cbt/vitest/narrowed.config.ts`: vitest のテストケース用フィクスチャの追加
- `cli:tests/fixtures/test-docs-cbt/vitest/vitest.config.ts`: vitest のテストケース用フィクスチャの追加
- `cli:tests/src/test-docs/cbt/collect-playwright.test.ts`: Playwright 収集機能のテスト追加
- `cli:tests/src/test-docs/cbt/collect.integration.test.ts`: 収集機能の統合テストの追加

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

1. 個票 `pjr-dz5q-test-docs-cbt-stage2-collect.md` を読み、`test-docs collect` コマンドの実装および、vitest/Playwright の収集ロジックの構築という目的を把握した。 2. `cli:src/test-docs/` 配下に、vitest 用および Playwright 用の収集ロジックを実装した。 3. 収集の挙動（`skip`/`todo` の扱い、設定による絞り込み、エラー時の終了コード等）を検証するため、`tests/fixtures/test-docs-cbt/vitest/cases/` に各種テストケースを追加した。 4. `npm run test:integration` を用いて、実装した収集機能が期待通りに動作することを確認した。 5. 最後に個票の作業内容と対応結果を更新した。
