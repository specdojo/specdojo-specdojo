---
specdojo:
  id: prj-0001:pjr-dz5q-test-docs-cbt-stage2-collect
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-16T13:08:13Z"
  due_on: null
  block_reason: "parent validation failed: cli:test-unit"
  derived_from:
    - PJR-6FRM
  commit_type: feat
  commit_scope: test-docs
---

# PJR-DZ5Q test-docs の CBT 向けの派生レポートの段 2（収集）を実装する

## 1. 概要

test-docs collect で、vitest と Playwright のテストの一覧を道具によらない 1 つの形で集める

## 2. 入力

- 設計の正本は PJR-6FRM の対応結果。段 1 は PJR-M6VJ で実装した（対応結果に申し送りがある）
- 2026-12-16、indie が 0.19.0 に段 2〜5 と PJR-QQRN を含め、実行から手元の develop への取り込みと close まで進めることを承認した
- Playwright 1.66.0 の実物の出力を、オーケストレーターが 2026-12-16 に録って integration branch の tests/fixtures/test-docs-cbt/playwright-1.66.0/ に入れた。--list の出力に test.only の印が残らないこと、--forbid-only なら errors に出ること、名前の絞り込みが config.argv にだけ残ることを確かめた

## 3. 完了条件

- PJR-6FRM の設計の段 2 を cli の `src/test-docs/` に実装している: `specdojo test-docs collect --tool vitest` と `--tool playwright --input <path>` が、段 1 の収集一覧の schema（`test-inventory.schema.yaml`）に合う JSON を書く。
- vitest は、対象のリポジトリの `vitest/node` を読み、静的な解析を切って集める。skip・todo・tag・表駆動（`it.each`）の各行・`describe` の並び・`retry` が残る。設計の仮定（Node API の `collect` が skip と todo も返す）を最初に実物で確かめ、違えば対応結果に書く。cli の開発用の vitest で、実物を集めるテストがある。
- vitest は、名前・tag・変更の絞り込みと分割をかけずに集める。`only`、読み込みに失敗するファイル、必要な API のない版では、理由を示して失敗し、一覧を書かない。
- Playwright は、integration branch に commit 済みの実物の出力（`tests/fixtures/test-docs-cbt/playwright-1.66.0/`、説明は同じ場所の `README.txt`）を入力にして確かめる。skip・fixme・tag（レポーターは先頭の `@` を外す）・annotation の `req`・表駆動の各行・入れ子・`describe` の外のテスト・project・project ごとの `retries` が残る。
- Playwright の `--list` の出力には `test.only` の印が残らない（実物で確かめた）。このため `config.forbidOnly` が真の出力だけを受け付け、そうでなければ `--forbid-only` を付けて作り直すよう案内して失敗する。`errors` がある出力も失敗にする。
- Playwright の分割は `config.shard`、project の絞り込みは `config.filteredProjects` と `config.projects` の差で見分けて失敗にする。名前の絞り込みは `config.grep` に残らず `config.argv` にだけ残るため、引数から見分ける。見分けられない絞り込みが残れば、対応結果に書く。
- `commit` と `dirty` を対象のリポジトリの Git から取り、ファイルのパスを対象のリポジトリの根からの相対にする。絶対パスを一覧に残さない。
- 設計の受入の例 E5 のうち、収集の側（収集できないと失敗し、書き込まない）をテストにしている。検査不能の終了コードは 2 とする。
- `--help` に使い方を出すが、コマンドリファレンスと `CHANGELOG.md` は変えない（段 5 で書く）。照合（`generate`）は変えない。
- 設計（PJR-6FRM の対応結果）と違う形にする必要が出たら、違いと理由を対応結果に書く。決めていないことが要るなら、推測で決めずに止める。
- 旧形式（`kind` のない設定）の出力・診断・終了コードは変えない。旧形式の既存のテストが期待値を変えずに通る。
- 依存と `package.json` は変えない。試行のファイルを作らない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                              | 担当               | 状態 | メモ |
| --- | ------------------------------------------------- | ------------------ | ---- | ---- |
| 1   | 完了条件の機能を実装する                          | DEV                | open | -    |
| 2   | 完了条件のテストを書く                            | DEV                | open | -    |
| 3   | 差分を読み、実物の入力で確かめて develop へ入れる | オーケストレーター | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
