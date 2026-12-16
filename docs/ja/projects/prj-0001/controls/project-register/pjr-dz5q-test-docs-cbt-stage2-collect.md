---
specdojo:
  id: prj-0001:pjr-dz5q-test-docs-cbt-stage2-collect
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-16T13:08:13Z"
  due_on: null
  completed_at: "2026-12-16T14:51:23Z"
  conclusion: vitest と Playwright のテストの一覧を集める test-docs collect を cli の develop に入れた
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

| No  | 作業                                              | 担当               | 状態 | メモ                                                                   |
| --- | ------------------------------------------------- | ------------------ | ---- | ---------------------------------------------------------------------- |
| 1   | 完了条件の機能を実装する                          | DEV                | done | `cbt/collect.ts`・`cbt/collect-vitest.ts`・`cbt/collect-playwright.ts` |
| 2   | 完了条件のテストを書く                            | DEV                | done | executor は流していない。合否は親の検証で決まる                        |
| 3   | 差分を読み、実物の入力で確かめて develop へ入れる | オーケストレーター | done | 実物の入力で確かめ、cli の develop へ取り込んだ（`6d02c8a`）           |

## 5. 対応結果

### 5.1. 実施内容

変更はすべて cli にあり、コードは `src/test-docs/`、テストは `tests/src/test-docs/cbt/` に置いた。

- `specdojo test-docs collect` を足した。誤りがあれば終了コード 2 で止まり、一覧を書かない。書く前に、読み手と同じ schema で検査する。
- 一覧はファイルと project の順に並べ、その中は書いた順を保つ。
- `reports.ts` は、project ごとの tag と状態を返すようにした。旧形式が使う結果の組み立て方は変えていない。
- vitest の実物の見本を `tests/fixtures/test-docs-cbt/vitest/` に足した。名前を `*.case.ts` にし、cli 自身のテストには混ぜていない。

### 5.2. 確かめたこと

- 設計の仮定は正しかった。vitest 5.1.2 の Node API の `collect` は、skip と todo も返す。表駆動の各行・tag・`describe` の並び・`retry`・行番号も残る。
- `.only` の印は、`collect` の結果では `run` に変わって消える。このため `allowOnly` を切り、vitest に誤りとして出させる。`describe.skip` の中の `.only` だけは誤りにならず、印で見分ける。
- `collect` を手で流し、vitest の見本と cli の全テスト（unit・integration）を集められること、`.only`・読み込みの失敗・設定の `testNamePattern` で止まることを確かめた。
- Playwright は、実物の出力のうち `list.json` 以外の 6 つが、それぞれの理由で止まることを手で確かめた。`list.json` は記録した場所（`/work/app`）がリポジトリの外のため手では変換できず、成功する側は単体テストと統合テストに入れた。

### 5.3. 設計に足したこと

| 足したこと                                                  | 理由                                                                                   |
| ----------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `--output`（必須）                                          | 設計に書き出し先の指定がない。標準出力はテストのファイルの出力と混ざりうる             |
| `--vitest-config`                                           | 段ごとに vitest の設定を分けるリポジトリでは、既定の設定だけでは集められない           |
| vitest の設定に絞り込みや分割があれば失敗                   | 設定の値を黙って外すと、実際に流すテストと一覧が食い違う                               |
| Playwright の出力は、引数に `--list` があるものだけを受ける | 設計の「実行レポートを収集一覧の代わりにしない」を守る                                 |
| Playwright の知らない引数は失敗                             | 絞り込みかどうかを決められない。引数の一覧は Playwright の公式の文書とソースから書いた |
| 1 件も集まらなければ失敗                                    | 設定の誤りを、空の一覧で見逃さない                                                     |

### 5.4. 残課題と申し送り

- 見分けられない絞り込み: Playwright の設定ファイルに 1 つの正規表現で書いた `grep` は、JSON で既定値と同じ `{}` になる。`grepInvert` と、配列で書いた `grep` は失敗にする。
- 残らない再実行: Playwright の一覧の JSON は、テストごとの `retries` を持たない。`test.describe.configure` で変えた回数は分からず、project の値を使う。
- 見分けられない古い出力: `commit` は `collect` を流したときのもので、Playwright の出力を作った commit は分からない。同じ commit で続けて流す必要があり、`--help` に書いた。
- 未確認: Playwright の `repeatEach` が 2 以上の出力は、実物がなく確かめていない。
- `dirty` は未追跡のファイルも数える。書き出し先を `.gitignore` に入れていないと、次の収集から真になる。そのときは原因のファイルを警告に出す。
- 段 5: 上の制約と、vitest がテストのファイル・setup・globalSetup を読み込むことを、コマンドリファレンスに書く。

### 5.5. オーケストレーターの確認（2026-12-16）

- 実物の Playwright 1.66.0 の出力から 20 件を正しく集め、`.only`・分割・絞り込み・壊れた出力・実行結果は、どれも終了コード 2 で止まり書き込まなかった。
- cli 自身の vitest から 6,971 件を 39 秒で集めた。
- cli の develop へ取り込み（`6d02c8a`）、型検査と関係するテストが通った。

## 6. 関連ドキュメント

- 設計: [[prj-0001:pjr-6frm-test-docs-cbt-report-design|PJR-6FRM]]
- 先行（段 1）: [[prj-0001:pjr-m6vj-test-docs-cbt-stage1|PJR-M6VJ]]
