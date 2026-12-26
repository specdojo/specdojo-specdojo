---
specdojo:
  id: prj-0001:pjr-hcrh-resource-limit-acceptance-docs
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T22:04:35Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-26T00:44:18Z"
  conclusion: 時間の上限と同時実行数の受入条件を、その時の有効上限で判定すると定め、足りない条件のテストを足した。antigravity に上限 3600 秒を足す案は indie の承認を待つ
  derived_from:
    - PJR-PV38
  commit_type: docs
  commit_scope: product
---

# PJR-HCRH 実行資源の受入値を「設定した上限のとおりに動くこと」にする

## 1. 概要

V-13・V-14 の受入値を設定値とする決定を仕様に反映し、足りないテストを洗い出す

## 2. 入力

- indie の決定（2026-12-26、PJR-PV38）: 固定の秒数や本数は決めず、設定した上限のとおりに止まる・待つことを合格の条件にする
- 材料は PJR-MY8Z の対応結果の「PJR-PV38 タスク実行の資源制約の受入値」。antigravity だけ時間の上限が無い

## 3. 完了条件

- タスク実行のシステム機能仕様の「実行資源と測定可能な受入制約」・V-13・V-14・「未決事項」が、決定に合わせて直っている。
- V-13・V-14 の条件ごとに、証跡になるテストの名前を対応付ける。足りない条件があれば、テストを足す。
- antigravity の時間の上限を足す設定の案を、値の根拠とともに対応結果に書く。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                 |
| --- | -------------------------------------------- | ---- | ---- | -------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 上限の実装とテストを条件ごとに照合し、足りない条件を洗い出した       |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 仕様を直し、テストを足した。対象の仕様に英訳は無い                   |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 変えたテストを流した。型検査・lint・全件のテストは親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

- [[sf-task-execution]] の「実行資源と測定可能な受入制約」に、受入値はその時の有効上限で、上限のとおりに止まる・待つことを合格の条件にする、と書いた。V-13・V-14 も同じ基準にし、V-14 は実行単位と provider 単位の両方を対象と明記した。
- 「未決事項」は、唯一の論点が決まったため章ごと除いた。rulebook でも、未決がある場合だけ書く章である。
- 足りない条件のテストを足した。製品のコードは変えていない。

### 5.2. V-13 の条件とテスト

テストの場所は `cli:tests/src/exec/` からの相対で書く。「追加」はこの項目で足したもの。

| 条件                       | 証跡になるテスト                                                                                                                                                                                                                                    | 区分 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| agent、到達前              | `run/agent-timeout.test.ts`「does not stop an agent that finishes before the limit」                                                                                                                                                                | 追加 |
| agent、超過で止まる        | `run/agent-timeout.test.ts`「sends SIGTERM at the limit and settles as timed out when the agent closes」、`run/agent-timeout.integration.test.ts`「stops a sleeping agent and its grandchild at the limit and blocks with the key」                 | 既存 |
| agent、停止段と失敗の記録  | `resource-limits.integration.test.ts`「records the executor as the stopped stage with the limit」「records the reporter as the stopped stage and does not retry it」「stops a single in-place agent and records the limit in the result」           | 追加 |
| agent、上書き              | `run/agent-timeout.test.ts`「returns the provider's limit with the key it came from」「rejects an invalid limit %s with the key」                                                                                                                   | 既存 |
| agent、省略                | `run/agent-timeout.test.ts`「returns no limit when the provider or the key is absent」、`run/agent-timeout.integration.test.ts`「keeps waiting until the agent exits when no limit is configured」                                                  | 既存 |
| 親検証、到達前             | `parent-validation-timeout.integration.test.ts`「keeps exit code, output and metrics unchanged when the validation finishes in time」                                                                                                               | 既存 |
| 親検証、超過と失敗の記録   | `parent-validation-timeout.integration.test.ts`「kills a grandchild that ignores SIGTERM and holds the pipes, then returns as timed out」、`parent-validation.test.ts`「names the elapsed time and the npm script stage of a timed-out validation」 | 既存 |
| 親検証、上限は 10 分で固定 | `parent-validation.test.ts`「limits every parent validation command to ten minutes」                                                                                                                                                                | 追加 |

親検証の上限は設定で変えられないため、上書きの条件は無い。

### 5.3. V-14 の条件とテスト

| 条件                                 | 証跡になるテスト                                                                                                                                                                                                | 区分 |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| 実行単位、上限内と超過               | `run/lock.test.ts`「shareable な主 run へ join の枠数まで合流でき、枠が埋まると skip する」、`concurrent-claims.integration.test.ts`「gives the last run slot to exactly one of the simultaneous joining runs」 | 既存 |
| 実行単位、枠の解放後に始まる         | `run/lock.test.ts`「枠が埋まっている間の wait は待ち、枠の解放後に合流する」                                                                                                                                    | 追加 |
| 実行単位、上書きと省略               | `agent-config.test.ts`「未指定・不正値は既定値にし、正の整数はそのまま使う」                                                                                                                                    | 既存 |
| provider 単位、上限 1                | `agent-config.test.ts`「同じ provider の処理を max_concurrency までに制限する」「lockRoot を共有する別の gate（別プロセス相当）とも max_concurrency を共有する」                                                | 既存 |
| provider 単位、上書き（2）と省略     | `agent-config.test.ts`「上限を 2 に変えると 2 件まで 同時に動かし、残りは枠の解放後に動かす」「上限を省略すると 4 件とも 同時に動かし、残りは枠の解放後に動かす」                                               | 追加 |
| 適用する経路、schedule の自動選択    | `resource-limits.integration.test.ts`「keeps auto-selected agents within the cap and starts the deferred task after the release」                                                                               | 追加 |
| 適用する経路、登録簿の worktree 実行 | `resource-limits.integration.test.ts`「queues the second executor at a cap of 1」「runs both executors at once when the cap is omitted」                                                                        | 追加 |
| 適用しない経路、schedule の明示指名  | `resource-limits.integration.test.ts`「does not apply the cap to an explicitly named executor」                                                                                                                 | 追加 |

### 5.4. antigravity の時間の上限の案

保護された設定のため変えていない。`.specdojo/exec-defaults.yaml` の `providers.antigravity` に次の 1 行を足す。

```yaml
providers:
  antigravity:
    agent_timeout_seconds: 3600
```

- 値の根拠: `execution/runs/` に残る antigravity の executor の記録（2026-09-26〜12-19）で、成功したものの最長は 1,864 秒（約 31 分、2026-12-06 の `carbon-executor`）だった。その約 2 倍とした。
- 7200 秒にしなかった理由: PJR-MY8Z の案は、ほかの provider に合わせた仮の値だった。antigravity は `max_concurrency` が 1 で、固まると後続がすべて待つため、短いほうがよい。
- 留意点: 途中で止めた実行は block になり、再開が要る。これまでより大きい作業を antigravity に任せるなら 7200 秒にする。
- 未確認: `agy` には `--print-timeout` があるが、今の起動コマンドでは渡していない。CLI 側の既定の動きは調べていない。

### 5.5. 迷った点と選んだ理由

- テストの対応表は仕様に載せず、この個票に置いた。仕様は受入条件を定める文書で、テスト名を写すと名前を変えるたびに古くなる。
- Job の時間切れは、経路ごとのテストを足していない。止める処理は executor などと共通で、上の表のテストが通る。Job の経路で上限を渡していることは、コードを読んで確かめた。
- schedule の再開にゲートを適用しないことは、テストを足していない。明示の指名と違って単独の実行で、同時に動かす場面を CLI の経路で作っていないため。要るなら別の項目で足す。

### 5.6. 検証結果

- 足した・変えたテスト: `resource-limits.integration.test.ts` の 7 件と、`agent-config`・`parent-validation`・`agent-timeout`・`lock` の単体テストのファイルがすべて通った。
- 整形: 変えたファイルに Prettier を流した。
- 型検査・lint・全件のテスト: 親の検証で確かめる。

### 5.7. 申し送り

- 「antigravity の時間の上限の案」の反映は、保護された設定のため人の判断が要る。
- `grade run` も provider の `max_concurrency` で待つが、[[specdojo:exec-config-guide]] の「provider ごとの設定」にある適用範囲の一覧には載っていない。ゲートの範囲は今のガイドのとおりという決定のため、ガイドは変えていない。載せるかどうかを決める。

### 5.8. CHANGELOG に書く事項

なし。受入条件の文書とテストだけの変更で、利用者から見える動きは変わらない。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-pv38-task-execution-resource-acceptance]]
