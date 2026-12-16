---
specdojo:
  id: prj-0001:pjr-fssb-test-docs-cbt-stage4-results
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
  registered_at: "2026-12-16T13:08:51Z"
  due_on: null
  completed_at: "2026-12-16T15:54:41Z"
  conclusion: 実行の記録を作る stamp と、結果を契約・道筋に結ぶ処理を cli の develop に入れた
  derived_from:
    - PJR-6FRM
  depends_on:
    - PJR-DZ5Q
    - PJR-ANCB
  commit_type: feat
  commit_scope: test-docs
---

# PJR-FSSB test-docs の CBT 向けの派生レポートの段 4（結果と版）を実装する

## 1. 概要

test-docs stamp で実行の記録を作り、同じ版・環境の実行結果だけを照合の結果に結ぶ

## 2. 入力

- 設計の正本は PJR-6FRM の対応結果。段 1 は PJR-M6VJ で実装した（対応結果に申し送りがある）
- 2026-12-16、indie が 0.19.0 に段 2〜5 と PJR-QQRN を含め、実行から手元の develop への取り込みと close まで進めることを承認した
- Playwright 1.66.0 の実物の出力を、オーケストレーターが 2026-12-16 に録って integration branch の tests/fixtures/test-docs-cbt/playwright-1.66.0/ に入れた。--list の出力に test.only の印が残らないこと、--forbid-only なら errors に出ること、名前の絞り込みが config.argv にだけ残ることを確かめた
- 人が行うテストの記録は、有無だけを示し、合格に数えない（2026-12-16、indie の決定）

## 3. 完了条件

- PJR-6FRM の設計の段 4（結果と版）を cli の `src/test-docs/` に実装している: `specdojo test-docs stamp` が、段 1 の実行の記録の schema（`test-run.schema.yaml`）に合う JSON を書く。実行レポート（JUnit XML・Playwright の JSON）を収集一覧と結び、段 3 の照合の結果に、環境・回・分割ごとの結果を足す。
- 失敗を後の成功で消さない。道具の再実行で通ったものと、同じ commit・環境で前の回に失敗があるものを `flaky`、収集一覧の `retry` が 1 以上で JUnit のものを `retry-unknown` とし、どちらも `passed` に数えない。収集一覧にあって結果のないものは `not_run` とする。対象の環境ですべて `passed` の行だけを `all_passed` とする。
- 収集一覧とすべての実行の記録の commit が同じで `dirty` が偽のときだけ結ぶ。commit の違い、`--commit` との違い、SHA-256 の違い、設定にある環境の記録の不足、分割の不足、設定にない `suite`・環境、導通テストの `deployed_version` の不足、Playwright の知らない `status`、JUnit の件数の食い違いは、検査不能（終了コード 2）として理由を示し、何も書かない。
- 段 3 で除いた `duplicate-result`・`uncollected-test` に、当たる例と当たらない例のテストがある。
- 人が行うテストの記録（設定の `manual_records`）は、記録のファイルの有無だけを示し、合格に数えない（2026-12-16、indie の決定）。記録の中の合否は読まない。
- Playwright の結果は、integration branch に commit 済みの実物の出力（`tests/fixtures/test-docs-cbt/playwright-1.66.0/run.json`。合格・失敗・skip・fixme・2 回目で通るものを含む）で確かめる。JUnit は、cli の開発用の vitest が出す形で確かめる。
- 今の `aggregateResults` と `mergeTestRecords` は新しい形で使わず、まとめる前の結果を返す関数を切り出す。旧形式はその上で今の集約を続ける。
- 設計の受入の例 E5（結果の側）・E7・E8 をテストにしている。
- 出力のファイル・`--check`・`--fail-on` の引数は段 5 で作る。コマンドリファレンスと `CHANGELOG.md` は変えない。`stamp` の使い方は `--help` に出す。
- 正本が `_UNDECIDED_` の契約の行は、テストの結果を示すが `all_passed` には数えない（段 3 の申し送りへの判断、2026-12-16）。当たる例のテストがある。
- 道筋の行は、段 3 のとおり頻度のない導通テストの `suites` にだけ結ぶ。
- 設計（PJR-6FRM の対応結果）と違う形にする必要が出たら、違いと理由を対応結果に書く。決めていないことが要るなら、推測で決めずに止める。
- 旧形式（`kind` のない設定）の出力・診断・終了コードは変えない。旧形式の既存のテストが期待値を変えずに通る。
- 依存と `package.json` は変えない。試行のファイルを作らない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                              | 担当               | 状態 | メモ                                                               |
| --- | ------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------ |
| 1   | 完了条件の機能を実装する                          | DEV                | done | `cbt/stamp.ts`・`cbt/runs.ts`・`cbt/results.ts`・`cbt/evaluate.ts` |
| 2   | 完了条件のテストを書く                            | DEV                | done | executor は流していない。合否は親の検証で決まる                    |
| 3   | 差分を読み、実物の入力で確かめて develop へ入れる | オーケストレーター | done | 確かめて cli の develop へ取り込んだ（`2f4e015`）                  |

## 5. 対応結果

### 5.1. 実施内容

変更はすべて cli にあり、コードは `src/test-docs/`、テストは `tests/src/test-docs/` に置いた。

- `specdojo test-docs stamp`（`cbt/stamp.ts`）: レポートごとに実行の記録を 1 つ書く。書く前に、レポートが読めることと、読み手と同じ schema に合うことを確かめる。
- 記録とレポートの読取（`cbt/runs.ts`・`cbt/run-report.ts`）: 版・環境・分割・SHA-256 を確かめる。1 つでも合わなければ検査不能とする。
- 結果の結合（`cbt/results.ts`）: 収集一覧のテストと結び、契約と道筋の行に、環境・回・分割ごとの結果と `allPassed` を足す。`duplicate-result`・`uncollected-test` を出す。
- まとめ（`cbt/evaluate.ts`）: 入力の読取から照合と結果までを 1 つの関数にした。段 5 はこの戻り値を出力にする。
- `test-docs generate` は、CBT 向けの設定で結果の読取まで行ってから、今までと同じ文面と終了コード 2 で止まる。`--commit` を足した。
- `reports.ts` から、JUnit の名前を分ける前の結果を返す `readJunitCases` を切り出した。旧形式の関数はその上で同じ値を返す。

### 5.2. 設計に足したこと

| 足したこと                                                                                                    | 理由                                                                                         |
| ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 記録の `report.path` は、記録のあるディレクトリからの相対とする                                               | 設計に基準の指定がない。文書とコードのリポジトリが別でも、記録とレポートを一緒に運べば読める |
| `stamp` は既にあるファイルへ書かない                                                                          | 前の回の失敗の記録を、後の回の記録で消さないため                                             |
| `stamp` の JUnit では `--started-at` を必須とする                                                             | JUnit XML に開始日時が残らない。Playwright はレポートから読む                                |
| `--deployed-version` がタグなら、指す commit を今の commit と比べる。タグでなければ `--commit` を必須とする   | 配置した版の commit を推測しないため                                                         |
| `retry` が 1 以上の JUnit でも、失敗と skip はそのまま示す                                                    | `retry-unknown` に変えると失敗が見えなくなる                                                 |
| 失敗の後に飛ばしたテストは `failed` のまま、流さなかった回はほかの回の結果を変えない                          | 通ったときだけ `flaky` とする設計に、残りの組み合わせがない                                  |
| commit が同じ別の CI の run も、開始日時の順に前の回として扱う                                                | 別の run の失敗を、後の run の成功で消さないため                                             |
| 同じ名前のテスト（`duplicate-test`）には、いちばん悪い結果を付ける                                            | どのテストの結果か見分けられない                                                             |
| 同じテストを複数の vitest の project で流した JUnit は、testsuite の名前が project 名でなければ検査不能とする | JUnit XML に project が残らない。`suiteNameTemplate: "{displayName}"` を案内する             |
| `in_scope: false`・`evidence: external` の `suite` の記録があれば検査不能とする                               | 設定と実行が食い違っている                                                                   |
| `runs` の中の、実行の記録でない JSON は読み飛ばす                                                             | Playwright の JSON を同じ場所に置けるようにするため                                          |

### 5.3. 残課題と申し送り

- 未確認: テストと型検査は executor では流していない。手で確かめたのは `stamp --help` の表示だけで、vitest の実物の JUnit XML を使う通しのテスト（`stamp.integration.test.ts`）も親の検証で初めて流れる。
- 分割したテストは、やり直しの回ごとに全部の分割が要る。失敗したジョブだけをやり直すと、その回の分割が足りず検査不能になる。段 5 でコマンドリファレンスに書く。
- 判断が要ること: 2 回目の記録があって 1 回目の記録がないとき、検査不能にはならない。1 回目の失敗を見落としうるため、段 5 の前に、止めるか示すだけにするかを決める。
- 判断が要ること: vitest の `beforeAll`・`afterAll` の失敗とファイルの外の誤りは、`uncollected-test`（既定で失敗）として示す。その行の `allPassed` は、テストがすべて通っていれば真のままになる。
- 判断が要ること: Playwright のレポート全体の `errors`（globalTeardown の失敗など）は読んでいない。設計に扱いがないため、段 5 の前に決める。
- 段 5: 件数は、結果を示す契約と道筋の行の、テストと環境の組で数える。どの行にも結ばれないテストは件数に入らない。

### 5.4. オーケストレーターの確認（2026-12-17）

- vitest の実物の JUnit XML で `stamp` を動かし、記録が書かれること、同じ先への 2 回目が終了コード 2 で止まることを確かめた。
- 1 回目の run は、関係のない登録簿のテストの時間切れ（負荷）で止まったため、親の検証から流し直した。
- 判断が要るとした 3 点は、失敗を見落とさない側に決め、段 5（PJR-XJ16）の完了条件に入れた。

## 6. 関連ドキュメント

- 設計: [[prj-0001:pjr-6frm-test-docs-cbt-report-design|PJR-6FRM]]
- 先行: [[prj-0001:pjr-dz5q-test-docs-cbt-stage2-collect|PJR-DZ5Q（段 2）]]、[[prj-0001:pjr-ancb-test-docs-cbt-stage3-match|PJR-ANCB（段 3）]]
- 後続: [[prj-0001:pjr-xj16-test-docs-cbt-stage5-output|PJR-XJ16（段 5）]]
