---
specdojo:
  id: prj-0001:pjr-fssb-test-docs-cbt-stage4-results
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
  registered_at: "2026-12-16T13:08:51Z"
  due_on: null
  block_reason: "parent validation failed: cli:test-integration"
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

| No  | 作業                                              | 担当               | 状態 | メモ |
| --- | ------------------------------------------------- | ------------------ | ---- | ---- |
| 1   | 完了条件の機能を実装する                          | DEV                | open | -    |
| 2   | 完了条件のテストを書く                            | DEV                | open | -    |
| 3   | 差分を読み、実物の入力で確かめて develop へ入れる | オーケストレーター | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
