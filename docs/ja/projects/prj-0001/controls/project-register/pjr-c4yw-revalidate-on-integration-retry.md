---
specdojo:
  id: prj-0001:pjr-c4yw-revalidate-on-integration-retry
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
  registered_at: "2027-01-02T00:26:07Z"
  completed_at: "2027-01-02T01:21:19Z"
  conclusion: schedule の統合だけの再開でも、統合先を取り込んだら検証を流し直すようにした
  derived_from:
    - PJR-M6XM
---

# PJR-C4YW schedule で統合だけをやり直す再開でも、取り込みの後に検査を流し直す

## 1. 概要

schedule のタスクの統合だけの再開は、統合先の変更を取り込んでも親の検証を流し直さず、commit の hook だけで統合する。登録項目の再開と同じ扱いにそろえる

## 2. 入力

- 決定: PJR-M6XM の「回答・結論」の表。案の全文は PJR-8WP9（D-01〜D-14）と PJR-V8PM（J-01〜J-07）の「人が決めること」の表
- 今の実装: cli:src/exec/run/schedule-integrate.ts（「merge integration target before integration retry」の周り）。そろえる先は登録項目の再開の処理
- 業務の文書（bps-parallel-sync-integration）は別の項目が直すので、ここでは変えない

## 3. 完了条件

- schedule のタスクを統合だけの段から再開し、統合先の変更を取り込んだとき、親の検証が流れる。検証に落ちると統合せず、理由と次の操作が残る。テストで確かめている。
- 取り込むものが無いときは、今までどおり検証を流し直さない。テストで確かめている。
- 登録項目の再開の動きは変わっていない。
- `exec-operation-guide` の「統合段だけの再開」の説明（日本語・英語）が、直した後の動きと合う。英語版の `source_hash` もそろっている。
- `CHANGELOG.md` の未公開の節に 1 行ある。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                         | 担当 | 状態 | メモ                                                                 |
| --- | ---------------------------- | ---- | ---- | -------------------------------------------------------------------- |
| 1   | 登録項目の再開と照らして直す | DEV  | done | `prepareIntegrationRetry` を足し、取り込みと検証を commit の前に行う |
| 2   | テストと説明を直す           | DEV  | done | テストの実行は親の検証で確かめる                                     |

## 5. 対応結果

schedule のタスクの統合だけの再開で、統合先の新しい commit を取り込んだら、親の検証をすべて流し直すようにした。失敗したら統合せず、落ちた検証と次の操作を block の理由と result に残す。

- 実装: `cli:src/exec/run/schedule-integrate.ts` に `prepareIntegrationRetry` を足し、`cli:src/exec/run/schedule-task.ts` から呼ぶ。検証は数分かかるため、登録項目の再開と同じく、登録簿の記帳と共有するロックの外で流す。登録項目の再開のコードは変えていない。
- 取り込むものが無く、記録済みの検証がそろって成功していれば、流し直さない。前の再試行で検証に落ちたときは、取り込むものが無くてもすべて流し直す。落ちたまま次の再試行で統合されるのを防ぐためである。
- executor の証跡が無いか run と合わないときは、検証できないため、取り込む前に止める。今までは止まらなかった。
- テスト: `cli:tests/src/exec/product-commit-hooks.integration.test.ts` に、流し直す・流し直さない・落ちたら commit しない・証跡が無い、の 4 つを置いた。`cli:tests/src/exec/pipeline-e2e-resume-integrate.integration.test.ts` に、落ちて blocked になり、直った後の再開で統合されるまでの通しを足した。
- 既存のテスト 1 件の期待を変えた。取り込んだ後の内容を検証し直すため、その検証が覆う commit の hook は流さない。今までは、取り込んだら hook をすべて流していた。
- 説明: `exec-operation-guide` と `exec-outcome-guide`（日本語・英語、`source_hash` も更新）、`sysd-agent-settings`、`CHANGELOG.md`。

残課題:

- 前回の停止を runner が記帳した commit も、統合先の新しい commit に数える。このため、記帳の commit が入る通常の運用では、統合だけの再開のたびに検証が流れる。登録項目の再開と同じ判定にそろえた。減らすなら、両方の再開をまとめて変える別の項目にする。
- 取り込みの後、検証が終わる前に runner が落ちた場合と、人が作業場所へ統合先を手で取り込んだ場合は、次の再開で取り込むものが無く、検証は流れない。コードを読んだ限り、登録項目の再開も同じである。直すなら別の項目にする。

### 確かめ（specdojo-orchestrator、2027-01-02）

- 差分を読んだ。取り込んだときの流し直し・証跡が無いときの停止・落ちたときの停止・取り込みの有無の判定を 1 つずつ外すと、対応するテストが落ちた。
- 前回落ちたときに「すべて」流す指定を外してもテストは落ちなかった。その場合も、落ちた検証があれば変更の種類で選んだ検証は流れる（`refreshParentValidationsForReporterResume`）ため、検証なしで統合されることは無い。
- 変更は cli の `feature/business-flow-decisions` にある。全テストは `develop` へ取り込む前に流す。

## 6. 関連ドキュメント

- 決定: [[prj-0001:pjr-m6xm-business-flow-decisions-2]]（J-07）
- 案の全文: [[prj-0001:pjr-v8pm-fable-recheck-business-flow-4]]
- 説明: [[specdojo:exec-operation-guide]]、[[specdojo:exec-outcome-guide]]
