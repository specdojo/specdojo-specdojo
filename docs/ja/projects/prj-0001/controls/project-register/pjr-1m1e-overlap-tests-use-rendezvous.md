---
specdojo:
  id: prj-0001:pjr-1m1e-overlap-tests-use-rendezvous
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: medium
  owner: QA
  registered_at: "2026-12-28T15:20:20Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-28T17:49:07Z"
  conclusion: 別のプロセスの重なりを固定の待ちで確かめるテスト 3 件を、開始の待ち合わせに変えた。0.23.0 に入る。
  derived_from:
    - PJR-QSZQ
---

# PJR-1M1E 別のプロセスの重なりを固定の待ちで確かめるテスト 3 件を、待ち合わせに変える

## 1. 概要

PJR-QSZQ の残り。resource-limits の 2 件と queue-command の 1 件が、混んだときに落ちうる

## 2. 入力

- 直し方の手本は PJR-QSZQ の `cli:tests/src/exec/register-read-only.integration.test.ts`
- 対象は `cli:tests/src/exec/resource-limits.integration.test.ts` の「does not apply the cap to an explicitly named executor」と「runs both executors at once when the cap is omitted」、`cli:tests/src/exec/queue-command.integration.test.ts` の「runs lane argv through real children」で始まるテスト

## 3. 完了条件

- 3 件とも、相手の開始を待つ形になり、待ちの上限に達したら並ばなかったことを示して落ちる
- 製品のコードを変えていない。確かめる内容を弱めていない
- 全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業               | 担当 | 状態 | メモ                                                            |
| --- | ------------------ | ---- | ---- | --------------------------------------------------------------- |
| 1   | 3 件のテストを直す | QA   | done | 固定の待ちを開始の待ち合わせ（上限 90 秒）と `alone` 検知に置換 |

## 5. 対応結果

変えたファイルは `cli:tests/src/exec/resource-limits.integration.test.ts` と `cli:tests/src/exec/queue-command.integration.test.ts` の 2 件で、製品のコードは変えていない。

- **`cli:tests/src/exec/resource-limits.integration.test.ts`**:
  - 「does not apply the cap to an explicitly named executor」（`doc` と `deep`）と「runs both executors at once when the cap is omitted」（`PJR-AB12` と `PJR-CD34`）の固定 4 秒待ちを、もう 1 件の `start` が記録に出るまでの待ち合わせ（`MEET_LIMIT_MS = 90_000`、テストの `timeout` は 240 秒）に変えた。上限までに始まらなければ `alone` を記録し、並ばなかったことと記録の中身を示して落ちる。
  - 対になる上限 1（`max_concurrency: 1`）のテスト 2 件は、誤って重なったときに記録へ出すための 4 秒待ちを残した。
- **`cli:tests/src/exec/queue-command.integration.test.ts`**:
  - 「runs lane argv through real children, respects slots, and appends/removes pending work」の子プロセス（`child.mjs`）の固定 0.1 秒待ちを、並行する 2 列（`PJR-AAAA` と `PJR-CCCC`）の `start` の待ち合わせ（`MEET_LIMIT_MS = 90_000`、テストの `timeout` は 180 秒）に変えた。上限までに相手の列が始まらなければ `alone` を記録し、並ばなかったこととイベント列を示して落ちる。
  - 実行中の `append` と `remove` が完了するまで最初の波の子プロセスを終えないよう `edits-done` で同期し、速い機械で段 2 の削除前に段 1 が終わる競合も防いだ。引数（`--worktree`・`--if-busy wait`・`--join`・列の既定値の引き継ぎ）、各段の状態、`max_concurrent_runs: 2` のもとで `peak` が 2 になる確認はそのまま保った。
- **検証・残課題**: Prettier による整形と `npx specdojo catalog validate` を実行した。全件のテスト・型検査・lint は親の検証で確かめる。残課題はなし。

## 6. 関連ドキュメント

- [[prj-0001:pjr-qszq-read-only-parallel-test-race|PJR-QSZQ 並行の実行を確かめるテストが、混んだときに落ちないようにする]]: 派生元・待ち合わせの手本
- [[prj-0001:pjr-hcrh-resource-limit-acceptance-docs|PJR-HCRH 実行資源の受入値を「設定した上限のとおりに動くこと」にする]]: 資源上限（V-14）のテスト追加元
- [[prj-0001:pjr-2fqz-exec-queue-defaults-and-lanes|PJR-2FQZ exec queue で、agent と統合先を 1 か所で決め、列を並べて流せるようにする]]: 予約の並列列テスト追加元
- [[sf-task-execution|システム化機能（タスク実行）]]: V-14 の受入観点
