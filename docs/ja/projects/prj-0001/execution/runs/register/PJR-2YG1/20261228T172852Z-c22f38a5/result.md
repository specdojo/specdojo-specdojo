---
specdojo:
  id: prj-0001:xer-pjr-2yg1-20261228t172852z-c22f38a5
  type: exec-result
  task_id: PJR-2YG1
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2YG1/20261228T172852Z-c22f38a5/plan.md
  started_at: "2026-12-28T17:29:06.838Z"
  completed_at: "2026-12-28T17:49:24.127Z"
  agent: terra-executor
  block_reason: "parent validation failed: cli:test-integration, cli:test-unit"
---

# Edit Result

## 1. 実施内容

- テストが利用者の Git 共通ディレクトリに触れる原因は、`orchestrator attach` が渡す `SPECDOJO_REGISTER_CHANGES_CURSOR` をテストが引き継ぐことだった。使い捨てのリポジトリで `register ... --commit` を流すと利用者の既読カーソルを書き換え、警告は書けないときだけ出ていた。
- テストの共通の準備で、`SPECDOJO_` で始まる変数を、残すもの以外すべて除くようにした。残すのは、テストの動かし方の指定と Windows の Git Bash の場所だけである。製品側は、渡された場所に書く設計どおりに動いているため変えていない。
- 記帳の経路を通る 18 ファイルを特定し、「本物役」のリポジトリを使う検査を足した。executor の実行では追加した検査 4 件が通過し、共通の準備からカーソルの除去を外すと 2 件が落ち、戻すと通過した。
- 親の検証では、cli の `npm run test:unit` と `npm run test:integration` の全件実行がいずれも exit 1 で失敗した。`lint:ts`（エラー 0、警告 66）、`typecheck`、`validate:schema`、変更分の Markdown と frontmatter の lint は通過した。

## 2. 変更ファイル

- `cli:tests/setup/git-environment.ts`: テストの共通の準備を、`SPECDOJO_` で始まる変数を残すもの（`KEPT_SPECDOJO_VARIABLES`）以外すべて除く形にした。Git のグローバル設定は空の一時ファイルへ向け、システム設定は読まない。
- `cli:tests/src/shared/git-environment-isolation.test.ts`: 共通の準備による環境の隔離を確かめる既存のテストを変更した。変更の細部は executor の evidence に記載がない。
- `cli:tests/fixtures/real-project-isolation/register-commit.probe.ts`: 新規追加。隔離の検査で子の Vitest から流し、記帳と `git config --global` を行うための probe。
- `cli:tests/repo/real-project-isolation.integration.test.ts`: 新規追加。使い捨ての「本物役」リポジトリの場所を渡して子の Vitest を起動し、記帳と `git config --global` の後も本物役が変わらないことを確かめる。共通の準備を外すと本物役に書くことも対照として確かめる。

## 3. 申し送り

- 親の検証の `test:integration` は失敗した。出力の抜粋では、`tests/setup/git-environment.ts` の 13 行目（`afterAll` で一時ディレクトリを削除する行）を指す箇所で、期待値 0 に対して 1 となる不一致が出ている。原因は evidence からは確定できないため、`parent-validation-attempt-1-cli_test-integration.log` の確認が必要。
- 親の検証の `test:unit` は失敗した。出力の抜粋には `src/shared/plan-conventions.ts` の `Plan conventions version not found` のエラーがある。今回の変更との関係は evidence からは確定できないため、`parent-validation-attempt-1-cli_test-unit.log` の確認が必要。
- PJR-YH30 の 2 回の警告は、同項目が流した 6 本のうち記帳の経路を通る `sync-lock-batch` と `sync-worktree-root` から出たと推定した。当時の記録に警告の全文とテスト名が無く、1 対 1 の対応は確かめられない。出どころが別でも、個票に挙げた 18 ファイルのどれかであり、同じ直しで防げる。
- `SPECDOJO_` で始まる変数は、テストの共通の準備で残すものだけを挙げる形にした。今後、外からテストの動かし方を渡す変数を足すときは、cli の tests/setup/git-environment.ts の `KEPT_SPECDOJO_VARIABLES` に加える必要がある。
- CHANGELOG に書く事項: なし（テストの隔離のみ）。
- 適用外の検証: `npm run validate:history-links`（プロジェクトのリポジトリの package.json に validate:history-links の script が無い。個票の参照は wikilink だけで書いた）

## 4. 進め方

再開の指示に従い、前の回で足した共通の準備での変数の除去を残した。そのうえで、記帳の経路を通るテストをコードから特定し、本物役のリポジトリが変わらないことを確かめる検査と、準備を外すと本物役に書くことを確かめる対照を足した。全件のテストと lint は executor では流さず、親の検証に任せた。
