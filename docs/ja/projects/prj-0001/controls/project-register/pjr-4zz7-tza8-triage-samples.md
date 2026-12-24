---
specdojo:
  id: prj-0001:pjr-4zz7-tza8-triage-samples
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-24T21:17:20Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T21:53:47Z"
  conclusion: 完成例 41 文書の重い指摘 81 件を原文と照らし、直し 43 件と判断が要る問い 12 件にまとめた
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: register
---

# PJR-4ZZ7 要修正の指摘の照合: 完成例

## 1. 概要

採点で要修正になった完成例の重い指摘を原文と照らし、直しの一覧を作る。文書は直さない

## 2. 入力

- PJR-TZA8 の要修正の指摘の照合は、2026-12-24 に indie が承認した。手直しは、直す内容の一覧を indie に見せてから行う
- 採点の記録と照らす文書は、この作業の範囲では読むだけにする

## 3. 完了条件

- 「対象」の 41 文書について、採点の記録（`docs/ja/projects/prj-0001/execution/grade/results/` の下の YAML）の `findings` のうち `severity` が `blocker` と `major` のものを、1 件ずつ文書の本文・参照先の文書・実装と照らしてある。`_TODO_` や `_ASSUMPTION_` が残ることだけを言う指摘は除く。
- 指摘ごとに、文書名、指摘の番号、判定、根拠（見たファイルと見出し、または実装のシンボル）、直す案を 1 文で、対応結果の表に書いてある。判定は「当たり」「一部だけ当たり」「外れ」「判断が要る」の 4 つとする。
- 指摘の文面や採点の点数を根拠にしない。原文を開いて確かめ、確かめられなかったものは「未確認」とし、理由を書く。
- 同じ原因の指摘（同じ文書の中の重なり、文書どうしの食い違いの両側、完成例と型で共通のもの）は 1 つの直しにまとめ、どの文書をそろえればよいかを書く。
- 「判断が要る」には、事実を新しく決めないと直せないもの、確定済み（`ready`）の文書の意味を変えるもの、担当・決裁者・方針を決めるものを入れ、選べる案を 2〜3 個とお勧めを書く。
- 直す優先の順（読み手が誤って動くもの、型の適用で必要な文書が漏れるもの、文書の間の食い違い、読みやすさ）で、直しの一覧をまとめてある。
- この個票のほかのファイルは変えない。文書・型・実装・設定の手直しはしない。手直しは indie が一覧を見てから別に行う。
- 変えた範囲の整形と Markdown の lint が通る。全件のテストは親の検証で確かめ、executor は流さない。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                               |
| --- | ------------------------------------ | ---- | ---- | -------------------------------------------------- |
| 1   | 対象の指摘を集める                   | DEV  | done | 41 文書の 81 件。印の残存だけの 9 件は除いた       |
| 2   | 1 件ずつ本文・参照先・実装と照らす   | DEV  | done | 当たり 55、一部だけ当たり 3、外れ 2、判断が要る 21 |
| 3   | 直しの一覧と判断が要るものをまとめる | DEV  | done | 直し 43 件（R-01〜R-43）、判断 12 件（Q-01〜Q-12） |

### 対象

| 文書                                                                                  | 指摘の件数 | 採点の記録                                                              |
| ------------------------------------------------------------------------------------- | ---------- | ----------------------------------------------------------------------- |
| `cli:docs/ja/specdojo/samples/atc-index-sample.md`                                    | 1          | `cli/specdojo.atc-index-sample.yaml`                                    |
| `cli:docs/ja/specdojo/samples/atc-sample.md`                                          | 1          | `cli/specdojo.atc-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/bdd-sample.yaml`                                        | 1          | `cli/specdojo.bdd-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/bes-sample.md`                                          | 1          | `cli/specdojo.bes-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/bps-sample.md`                                          | 1          | `cli/specdojo.bps-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/cbt-test-code-sample.md`                                | 1          | `cli/specdojo.cbt-test-code-sample.yaml`                                |
| `cli:docs/ja/specdojo/samples/cdfd-uc-sample.md`                                      | 2          | `cli/specdojo.cdfd-uc-sample.yaml`                                      |
| `cli:docs/ja/specdojo/samples/cop-index-sample.md`                                    | 1          | `cli/specdojo.cop-index-sample.yaml`                                    |
| `cli:docs/ja/specdojo/samples/cop-sample.md`                                          | 6          | `cli/specdojo.cop-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/cpd-sample.md`                                          | 1          | `cli/specdojo.cpd-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/dct-sample.yaml`                                        | 2          | `cli/specdojo.dct-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/dss-sample.md`                                          | 1          | `cli/specdojo.dss-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/gl-sample.yaml`                                         | 5          | `cli/specdojo.gl-sample.yaml`                                           |
| `cli:docs/ja/specdojo/samples/ifd-sample.md`                                          | 2          | `cli/specdojo.ifd-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/ifx-msg-sample.yaml`                                    | 2          | `cli/specdojo.ifx-msg-sample.yaml`                                      |
| `cli:docs/ja/specdojo/samples/imp-test-sample.md`                                     | 3          | `cli/specdojo.imp-test-sample.yaml`                                     |
| `cli:docs/ja/specdojo/samples/kinuya-accounting-bes-advisor-report-sent-sample.md`    | 1          | `cli/specdojo.kinuya-accounting-bes-advisor-report-sent-sample.yaml`    |
| `cli:docs/ja/specdojo/samples/kinuya-accounting-br-receivable-check-sample.md`        | 1          | `cli/specdojo.kinuya-accounting-br-receivable-check-sample.yaml`        |
| `cli:docs/ja/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md`            | 3          | `cli/specdojo.kinuya-accounting-prj-fact-ledger-sample.yaml`            |
| `cli:docs/ja/specdojo/samples/mtp-sample.md`                                          | 3          | `cli/specdojo.mtp-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/nfr-integrity-sample.md`                                | 1          | `cli/specdojo.nfr-integrity-sample.yaml`                                |
| `cli:docs/ja/specdojo/samples/nfr-maintainability-sample.md`                          | 4          | `cli/specdojo.nfr-maintainability-sample.yaml`                          |
| `cli:docs/ja/specdojo/samples/nfr-performance-sample.md`                              | 1          | `cli/specdojo.nfr-performance-sample.yaml`                              |
| `cli:docs/ja/specdojo/samples/nfr-reliability-sample.md`                              | 2          | `cli/specdojo.nfr-reliability-sample.yaml`                              |
| `cli:docs/ja/specdojo/samples/opd-access-control-sample.md`                           | 1          | `cli/specdojo.opd-access-control-sample.yaml`                           |
| `cli:docs/ja/specdojo/samples/opr-support-sample.md`                                  | 4          | `cli/specdojo.opr-support-sample.yaml`                                  |
| `cli:docs/ja/specdojo/samples/otp-index-sample.md`                                    | 2          | `cli/specdojo.otp-index-sample.yaml`                                    |
| `cli:docs/ja/specdojo/samples/otp-sample.md`                                          | 2          | `cli/specdojo.otp-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/pm-communication-plan-sample.md`                        | 1          | `cli/specdojo.pm-communication-plan-sample.yaml`                        |
| `cli:docs/ja/specdojo/samples/pm-orchestrator-playbook-sample.md`                     | 4          | `cli/specdojo.pm-orchestrator-playbook-sample.yaml`                     |
| `cli:docs/ja/specdojo/samples/pm-plan-sample.md`                                      | 3          | `cli/specdojo.pm-plan-sample.yaml`                                      |
| `cli:docs/ja/specdojo/samples/pr-sample.md`                                           | 1          | `cli/specdojo.pr-sample.yaml`                                           |
| `cli:docs/ja/specdojo/samples/prj-assumptions-constraints-dependencies-sample.md`     | 2          | `cli/specdojo.prj-assumptions-constraints-dependencies-sample.yaml`     |
| `cli:docs/ja/specdojo/samples/prj-charter-sample.md`                                  | 1          | `cli/specdojo.prj-charter-sample.yaml`                                  |
| `cli:docs/ja/specdojo/samples/prj-comparison-of-alternatives-sample.md`               | 1          | `cli/specdojo.prj-comparison-of-alternatives-sample.yaml`               |
| `cli:docs/ja/specdojo/samples/prj-stakeholder-register-sample.md`                     | 2          | `cli/specdojo.prj-stakeholder-register-sample.yaml`                     |
| `cli:docs/ja/specdojo/samples/prj-success-criteria-and-acceptance-criteria-sample.md` | 5          | `cli/specdojo.prj-success-criteria-and-acceptance-criteria-sample.yaml` |
| `cli:docs/ja/specdojo/samples/sf-sample.md`                                           | 2          | `cli/specdojo.sf-sample.yaml`                                           |
| `cli:docs/ja/specdojo/samples/stsd-sample.md`                                         | 1          | `cli/specdojo.stsd-sample.yaml`                                         |
| `cli:docs/ja/specdojo/samples/sysd-critical-flows-sample.md`                          | 1          | `cli/specdojo.sysd-critical-flows-sample.yaml`                          |
| `cli:docs/ja/specdojo/samples/uis-sample.md`                                          | 1          | `cli/specdojo.uis-sample.yaml`                                          |

## 5. 対応結果

### 5.1. まとめ

41 文書の重い指摘 81 件を、文書の本文・参照先・実装と照らした。文書・型・実装・設定は直していない。

| 判定           | 件数 |
| -------------- | ---- |
| 当たり         | 55   |
| 一部だけ当たり | 3    |
| 外れ           | 2    |
| 判断が要る     | 21   |

- 「未確認」の指摘はない。`_TODO_`・`_ASSUMPTION_` が残ることだけを言う 9 件（`bes-sample` F008、`atc-index-sample` F019、`ifd-sample` F009、`ifx-msg-sample` F008、`imp-test-sample` F012、`mtp-sample` F014、`opd-access-control-sample` F011、`uis-sample` F012、`prj-assumptions-constraints-dependencies-sample` F008）は除いた。
- 先に直すとよいのは、切替日の手順と引き継ぎの文書（R-01〜R-09）である。書かれたとおりに動くと、時間が足りない、端末に入れない、切り戻しを誤って発動する、のどれかが起きる。
- 判断が要る 21 件は、12 の問い（Q-01〜Q-12）にまとまる。
- 外れの 2 件は、大きさの指標が業務の測定方法の章を文書の運用の章として数えたもので、文書の直しは要らない（「残課題」）。
- `ready` の文書を直すものは、事実に合わせるだけの場合も、直しの前に人の了承を得る。該当の文書には、一覧で（`ready`）と付ける。

### 5.2. 直しの一覧（優先の順）

「そろえる文書」は日本語版の名前で書く。`cli:docs/en/specdojo/` の英語版にも同じ記述があれば、同時に直す。

#### 5.2.1. 読み手が誤って動くもの

このほか Q-01〜Q-04 も、この区分に入る。

| No   | 直すこと                                                                                                                          | そろえる文書                                                            | 対象の指摘                                 |
| ---- | --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------ |
| R-01 | 商品の取り込みの枠を詰めて 2 つ目の判定点を早め、つけ残高の取り込み直しに要る 45 分の予備枠を取る。後の照合と締切の時刻も合わせる | `cop-sample`、`cop-index-sample`                                        | `cop-sample` F002                          |
| R-02 | 取り込みの前に、店番のアカウントの発行と権限の設定を行う手順を足す                                                                | `cop-sample`                                                            | F003                                       |
| R-03 | 前日の作業を、棚卸の数を転記用の表へ書き写すことと、つけ残高の最終値の更新・読み合わせの両方を含む形にそろえる                    | `cop-sample`、`cop-index-sample`                                        | `cop-sample` F005、`cop-index-sample` F007 |
| R-04 | ロールバックの条件を「記録した取引で説明できない残高の差がある」に替える                                                          | `cop-sample`                                                            | F009                                       |
| R-05 | 2 つ目の判定点の GO の条件に、サンプル照合の合格を足す                                                                            | `mip-index-sample`（GO の条件の正本）、`cop-index-sample`、`cop-sample` | `cop-sample` F010                          |
| R-06 | 15 分を超えた障害の影響度を、復旧の見込みがなければ高、あれば中と分ける                                                           | `cop-sample`                                                            | F012                                       |
| R-07 | 引き渡しの確かめで、販売の記録・取消・補記を行う人を、記録の権限を持つ店番と店主代表にする。取消の担当は Q-02 の答えに合わせる    | `otp-index-sample`                                                      | F005                                       |
| R-08 | 障害より前の当日分は許容する損失とし、気付いた直後から控えに書いた分だけを転記すると書く                                          | `otp-sample`                                                            | F003                                       |
| R-09 | 照合の条件を、補記済みの店番メモの行とシステムの販売の突き合わせだけにし、システムに記録しない問合せを外す                        | `otp-sample`                                                            | F004                                       |
| R-10 | 受付の流れに、訂正の依頼を店主代表へ渡す段と、店主代表が不在のときは受付だけを残して待つことを足す                                | `opr-support-sample`                                                    | F003                                       |
| R-11 | 記録の内容の誤りは「訂正」、記録の操作ができないものは「障害」と境界を書き、分類の例を入れ替える                                  | `opr-support-sample`、`opd-index-sample`、`opr-index-sample`            | F013                                       |
| R-12 | 棚卸の合格条件を「店番から外れて 3 か月以上たつ人の有効なアカウントが 0 件」に替える                                              | `opd-access-control-sample`、`opr-access-control-sample`                | F008                                       |
| R-13 | 移行の準備の開始を切替日の 4 週間前に早め、21 日前の第 1 回リハーサルの前に、つけ残高の読み合わせを終える                         | `mip-index-sample`                                                      | `mtp-sample` F002・F004                    |
| R-14 | 本部が拒否したとき（400・401・403・429）の状態と次の操作を、`ifx-api-sample` の決まりに合わせて足す                               | `sysd-critical-flows-sample`（`ready`）                                 | F006                                       |
| R-15 | 破壊的な操作の初期フォーカスと Escape の動きを、「中止側」ではなく「操作を実行せず戻る側」と書く                                  | `dss-sample`                                                            | F002                                       |
| R-16 | 受け手が知らない項目を無視する決まりに合わせ、スキーマの 2 か所の `additionalProperties: false` を外す                            | `ifx-msg-sample`                                                        | F004・F006                                 |
| R-17 | 起動例から `--join` を外し、`--if-busy wait` で順に流す形にする                                                                   | `pm-orchestrator-playbook-sample`                                       | F007                                       |
| R-18 | close の前の一致の条件に、売上金額と商品ごとの在庫数を足し、つけ残高は顧客ごとに比べる                                            | `pm-orchestrator-playbook-sample`                                       | F006                                       |
| R-19 | 試用開始のゲートに、決定で追加した受入条件の合格を足す                                                                            | `pm-plan-sample`（`ready`）                                             | F006                                       |
| R-20 | 5 営業日の 9 回は途中の記録とし、基準値は運用開始前の 1 か月の合計で決めると書く                                                  | `pr-sample`                                                             | F005                                       |
| R-21 | 税理士へ渡した後の再照合では、この業務イベントが起きないことを、発生しない場合に足す                                              | `kinuya-accounting-bes-advisor-report-sent-sample`                      | F003                                       |
| R-22 | 12 月分の差は、次の月ではなく同じ 12 月の直しのファイルで直すと、次の手に書く                                                     | `kinuya-accounting-br-receivable-check-sample`                          | F005                                       |

#### 5.2.2. 型の適用で必要な文書や内容が漏れるもの

このほか Q-05〜Q-08 も、この区分に入る。

| No   | 直すこと                                                                                                                                                | そろえる文書                               | 対象の指摘                        |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | --------------------------------- |
| R-23 | リハーサルのつけ販売のシナリオに、取り消しと残高が戻ることの確認を足す                                                                                  | `mtp-sample`                               | F003                              |
| R-24 | 手順の記録の項目に、切り分けの完了時刻、変更の要求日、切り戻しの決定時刻を足し、訓練の手順を書く                                                        | `opr-incident-sample`、`opr-change-sample` | `nfr-maintainability-sample` F010 |
| R-25 | 販売可能から廃棄済みへの状態と遷移を足す。条件は、廃棄を在庫記録へ登録して在庫数を減らしたこととする                                                    | `stsd-sample`                              | F004                              |
| R-26 | 受注不可と、数量の再検討が要る場合の戻りの線を足し、再提示の流れを書く                                                                                  | `cdfd-uc-sample`                           | F003・F004                        |
| R-27 | 規模のコメントを、`small` は概要と課題・対応方針、`medium` はスコープを追加、成功基準と前提は `full` だけ、に直す                                       | `dct-sample`                               | F007・F010                        |
| R-28 | スケジュールの管理行に、繁忙期（夏休み）の前に初期リリースと 2 週間の試用を終える期限を足す。間に合わない見込みを、リスクの項目として登録することも書く | `pm-plan-sample`（`ready`）                | F001・F003                        |
| R-29 | 代役・相手の契約の記録・ケースの選び方・止め方の決まりに、良い例と悪い例のコードの断片を足す。断片の形は `cbt-test-code-rulebook` の例に合わせる        | `cbt-test-code-sample`                     | F005                              |

#### 5.2.3. 文書の間の食い違い

このほか Q-09〜Q-12 も、この区分に入る。

| No   | 直すこと                                                                                                                                                                                               | そろえる文書                                                                                                                                                                                                                             | 対象の指摘                                                                                                                                                                                                              |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R-30 | 非推奨の課題ログ・リスク登録簿・変更要求ログ・決定記録への参照を、プロジェクト登録簿の `issue`・`risk`・`change-request`・`decision` の項目に替える                                                    | `prj-success-criteria-and-acceptance-criteria-sample`、`prj-assumptions-constraints-dependencies-sample`、`prj-comparison-of-alternatives-sample`、`pm-communication-plan-sample`、`pm-quality-management-plan-sample`（すべて `ready`） | `prj-success-criteria-and-acceptance-criteria-sample` F001・F003・F004、`prj-assumptions-constraints-dependencies-sample` F002・F003、`prj-comparison-of-alternatives-sample` F007、`pm-communication-plan-sample` F002 |
| R-31 | USB へのバックアップ・30 営業日・リストアの記述を、ホスティング環境の夜間バックアップと、保管期間が未決であることに合わせる                                                                            | `otp-index-sample`、`otp-sample`                                                                                                                                                                                                         | `otp-index-sample` F007                                                                                                                                                                                                 |
| R-32 | 問い合わせの分類の正本に「権限・設定の依頼」を足す                                                                                                                                                     | `opd-index-sample`、`opr-index-sample`                                                                                                                                                                                                   | `opr-support-sample` F011                                                                                                                                                                                               |
| R-33 | 監視方針を参照する目的を死活とバックアップの監視に改め、エラー件数と異常終了は、アプリの記録と障害記録の月次の集計で測ると書く                                                                         | `nfr-reliability-sample`                                                                                                                                                                                                                 | F010                                                                                                                                                                                                                    |
| R-34 | 照合の相手を、`nfr-integrity-sample` と同じ「現物・ノート・入金の控え」に替える                                                                                                                        | `nfr-reliability-sample`                                                                                                                                                                                                                 | F014                                                                                                                                                                                                                    |
| R-35 | 期限を「適用した日の翌営業日の 10:00」とし、営業時間中の P1 の切り戻しは `nfr-mnt-003` で扱うと書く                                                                                                    | `nfr-maintainability-sample`                                                                                                                                                                                                             | F002・F008                                                                                                                                                                                                              |
| R-36 | 商品コードの入力の桁数を、8 桁固定から 4〜13 桁に替える                                                                                                                                                | `uis-sample`                                                                                                                                                                                                                             | F003                                                                                                                                                                                                                    |
| R-37 | 存在しない運用手順の参照を、`opr-access-control-sample` と `opr-incident-sample` に替える。応答時間は、`sac-sample` の仮の値（2 秒）への参照を足す                                                     | `sf-sample`（`ready`）                                                                                                                                                                                                                   | F005・F012                                                                                                                                                                                                              |
| R-38 | 本部との照合の手掛かりを、店舗端末が採番する取引 ID と書き、正本の `ifx-api-sample` を参照する                                                                                                         | `bdd-sample`（`ready`）                                                                                                                                                                                                                  | F001                                                                                                                                                                                                                    |
| R-39 | `payment_status` と `unconfirmed` を、店番が観測できる業務の事実の文に替える。未決事項の行も合わせる                                                                                                   | `bes-sample`（`ready`）                                                                                                                                                                                                                  | F005                                                                                                                                                                                                                    |
| R-40 | `kinuya-test-data` を `cbt-policy-sample` が定めるとする文をやめ、データの中身（商品 A、単価 30 円、在庫 5 個、架空の常連顧客 1 名）を書く。定義元の `tsp-index-sample` は非推奨なので、参照先にしない | `pm-orchestrator-playbook-sample`                                                                                                                                                                                                        | F002                                                                                                                                                                                                                    |
| R-41 | 商品を本書で定義し、共通の用語集にない `tm-common-product` への参照を外す                                                                                                                              | `gl-sample`                                                                                                                                                                                                                              | F008                                                                                                                                                                                                                    |
| R-42 | 分類の定義を「業務に関わる人・組織・外部システム」に広げる                                                                                                                                             | `gl-sample`                                                                                                                                                                                                                              | F004                                                                                                                                                                                                                    |

#### 5.2.4. 読みやすさ

| No   | 直すこと                                                           | そろえる文書 | 対象の指摘 |
| ---- | ------------------------------------------------------------------ | ------------ | ---------- |
| R-43 | 2 つの用語に重なる別名 `sale on credit` を、片方（233 行）から消す | `gl-sample`  | F012・F014 |

### 5.3. 判断が要るもの

| No   | 決めること                                                                                                                                             | 選べる案                                                                                                                                                                                                     | お勧めと理由                                                                                  | 決まったら直す文書                                                                                                                                    |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q-01 | 顧客の氏名とつけ残高を、ホスティング環境に置いてよいか                                                                                                 | (a) 概要の方針を「販売管理システムと店内の記録だけに置き、外へ出さない」に改める。(b) `ifd-sample` に、概要と食い違うことと見直しが要ることを注記する。(c) 配置を店内に改める                                | (a)。構成と運用の文書はどれもホスティング環境を前提にしている。(c) は直す文書が最も多い       | (a) は `prj-overview-sample`（`ready`）と、同じ文を持つ `prj-stakeholder-register-sample`（`ready`）。(b)・(c) は `ifd-sample`（`ready`）と運用の文書 |
| Q-02 | 店番の家族利用者代表が、つけ販売を取り消してよいか                                                                                                     | (a) 当日分で締めの前なら取り消せ、締めの後の訂正は店主代表だけが行う。(b) 取り消しは店主代表だけが行う                                                                                                       | (a)。店番も取り消すとする文書が多く、店主代表が不在の日も店番を続けられる                     | `opr-support-sample`、`opd-access-control-sample`、`otp-index-sample`。(b) は `cop-sample`・`cop-index-sample`・`otp-sample`・`opr-index-sample` も   |
| Q-03 | 変更の要求から適用までの期限と、前日の閉店時の掲示のどちらを優先するか                                                                                 | (a) 期限を「要求日の翌々営業日の 10:00」に延ばす。(b) 掲示を「適用日の閉店前まで」に縮める                                                                                                                   | (a)。利用者への周知の時間を削らない                                                           | (a) は `nfr-maintainability-sample`、(b) は `opr-change-sample`                                                                                       |
| Q-04 | 憲章の「本格実行開始」の品質の合格条件を何にするか                                                                                                     | (a) 品質基準と確認方法の合意など、実装の前に確かめられる条件に替え、2 つのゲートの合格は初期リリース・店頭試用開始の判断に任せる。(b) 本格実行開始を店頭試用の開始と定義し、実装までを初期準備として認可する | (a)。初期受入の判断は `pm-plan-sample` に既にある。(b) は憲章で認可する範囲が広がる           | `prj-charter-sample`（`ready`）                                                                                                                       |
| Q-05 | 販売で在庫数が減ることを、どの受入条件で確かめるか                                                                                                     | (a) AC-05 の在庫数の増減に「販売」を足す。(b) AC-01 に「在庫数が販売数だけ減る」を足す。(c) 足さず、業務受入条件に任せると書く                                                                               | (a)。在庫数の増減を AC-05 の 1 か所にまとめられる                                             | `prj-success-criteria-and-acceptance-criteria-sample`（`ready`）                                                                                      |
| Q-06 | 販売受付が保存済みの結果と発行の状況を読む経路を、構成の図に足すか                                                                                     | (a) 販売受付から記録アクセスへの参照（`REL-10`）を、図・関係の表・検証の対象に足す。(b) この図では扱わない理由と、引き継ぐ文書を書く                                                                         | (a)。同じ文書が交代時の確認と照合を求めている                                                 | `cpd-sample`（`ready`）                                                                                                                               |
| Q-07 | ステークホルダー登録簿に、同行レビュー担当（`QE`）と、ほかのロールの対応を載せるか                                                                     | (a) `QE` の行を各章に足し、対応 Role code をメンバー定義に合わせる。(b) 行は足さず、Role code の列は主なロールだけを示すと書いて、全体はメンバー定義を参照する                                               | (a)。受入結果を照合する相手が登録簿から読める。期待・懸念・合意の中身は新しく決める必要がある | `prj-stakeholder-register-sample`（`ready`）。(a) は Role code を写す `prj-charter-sample`（`ready`）も                                               |
| Q-08 | 後の文書が使っていて事実の台帳にないこと（会計サービスの画面での仕訳の直し方、締めの結果の取り出し方、開始残高の買掛金の出どころ）を、どう台帳に書くか | (a) 足りない事実の行に上げ、後の文書の書き方を仮の値として置く。(b) 出どころを定めて、事実の行として書く                                                                                                     | (a)。出どころを作らずに済み、足りない事実の扱い方の見本にもなる                               | `kinuya-accounting-prj-fact-ledger-sample`。取り出し方の仮の値は、後の文書にもないため新しく決める                                                    |
| Q-09 | 確認で差し戻した補充の依頼を、店主代表が反映しないときにどうするか                                                                                     | (a) 数量を改めて渡し直すか、取り消しを仕入グループへ返すかの、どちらかを必ず行うと決める。21 行は依頼の取り消しを対象外とするので、差し戻しへの返事だけは対象に含めると直す。(b) 未決事項の表に足す          | (a)。`cdfd-sample` の `E-01-01` は店主代表の承認まで待つため、返事がないと依頼が止まる        | `bps-sample`                                                                                                                                          |
| Q-10 | 「発注点」と「補充基準」は同じものか                                                                                                                   | (a) 同じものとして片方を別名に寄せ、比べる数量（販売可能数か現在庫か）を 1 つに決める。(b) 別の設定値として、違いと使い分けを書く                                                                            | (a)。どちらも補充を判断する境の値で、使い分けを書いた文書がない                               | `gl-sample`。(a) は比べる数量により `br-sample`（`ready`）か、`bes-index-sample` などの補充基準の側も                                                 |
| Q-11 | 非推奨の完成例（`atc-index-sample`・`atc-sample`・`imp-test-sample`）を直すか                                                                          | (a) 直さず、採点の対象から外す。(b) 指摘の 5 件を直す                                                                                                                                                        | (a)。新しい文書の手本にしない文書で、直しても使う人がいない                                   | (a) は採点の対象の設定。(b) は 3 文書                                                                                                                 |
| Q-12 | 回答待ちの決まりについて、運用メモに当面の扱いを書いてよいか。rulebook の 99 行は仮の決まりを禁じ、119 行は決まるまでの扱いを添えるとする              | (a) 99 行を「答えを先取りした決まりは書かない」に改め、当面の扱いは書けるとする。完成例は変えない。(b) 119 行から当面の扱いを外し、完成例からも消して `question` の個票に移す                                | (a)。当面の扱いがないと、答えが出るまで担当が動けない                                         | (a) は `pm-orchestrator-playbook-rulebook`。(b) は `pm-orchestrator-playbook-sample` も                                                               |

### 5.4. 判定の表

「根拠」の行番号は、照らした時点の日本語版のファイルの行である。文書名だけの行番号は、`cli:docs/ja/specdojo/samples/` の下のファイルを指す。判定が「判断が要る」の行は、指摘の内容が正しいかも根拠に書く。

| 文書                                                  | 指摘             | 判定           | 根拠                                                                                                                                                                                                                                                              | 直し |
| ----------------------------------------------------- | ---------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| `atc-index-sample`（非推奨）                          | F013             | 判断が要る     | 指摘は正しい。67 行は AC-05 を割り当てるが、83〜91・108〜117 行に在庫とつけの更新の観点・条件がない                                                                                                                                                               | Q-11 |
| `atc-sample`（非推奨）                                | F001             | 判断が要る     | 指摘は正しい。46・59 行の AC-04 の確かめ方が、`prj-success-criteria-and-acceptance-criteria-sample` 54・66 行（開発担当の文書照合）と違う                                                                                                                         | Q-11 |
| `bdd-sample`                                          | F001             | 当たり         | 167 行に照合の手掛かりがない。`ifx-api-sample` 102〜106 行の `transaction_id`（取引 ID）が当たる                                                                                                                                                                  | R-38 |
| `bes-sample`                                          | F005             | 当たり         | 49 行は `payment_status`・`unconfirmed` で書く。`bes-rulebook` 35 行は、観測できる業務の事実で書くとする                                                                                                                                                          | R-39 |
| `bps-sample`                                          | F006             | 判断が要る     | 指摘は正しい。77・89・103 行に、`T-02` で戻した依頼を反映しない場合の担い手がない。`cdfd-sample` 322 行の `E-01-01` は承認まで待つ                                                                                                                                | Q-09 |
| `cbt-test-code-sample`                                | F005             | 一部だけ当たり | 悪い例は 1 件もなく、代役などの決まりにはコードの断片もない。ただし 29・84 行に、名前と止め方の良い例の断片はある。`cbt-test-code-rulebook` 130〜163 行には両方の例がある                                                                                         | R-29 |
| `cdfd-uc-sample`                                      | F003・F004       | 当たり         | 255 行の戻りは依頼の不足だけ。`cdfd-sample` 322 行の `E-01-01` にある受注不可と数量の再検討の戻りがない                                                                                                                                                           | R-26 |
| `cop-index-sample`                                    | F007             | 当たり         | 45 行の前日の作業は在庫だけ。`mip-index-sample` 40 行はつけ残高の最終値の更新と読み合わせも求める                                                                                                                                                                 | R-03 |
| `cop-sample`                                          | F002             | 当たり         | 32 行の予備枠は 25 分。`dmd-sample` 87 行は 1 回 45 分、取り込み直しを含めて 90 分とする                                                                                                                                                                          | R-01 |
| `cop-sample`                                          | F003             | 当たり         | 手順にアカウントの発行がない。`otp-index-sample` 48 行と `cop-index-sample` 47 行は、取り込みの前に行うとする                                                                                                                                                     | R-02 |
| `cop-sample`                                          | F005             | 当たり         | 47〜48 行に、棚卸の数を転記用の表へ書き写す作業がない。`cop-index-sample` 45 行にはある                                                                                                                                                                           | R-03 |
| `cop-sample`                                          | F009             | 当たり         | 99・117 行の「つけ残高が取り込み後に変わった」は、並行記録中の正しいつけ販売でも成り立つ                                                                                                                                                                          | R-04 |
| `cop-sample`                                          | F010             | 当たり         | 94 行にサンプル照合がない。`dmd-index-sample` 40・45 行は 3 種別とも必須とする。`cop-index-sample` 88 行と `mip-index-sample` 78・117 行にもない                                                                                                                  | R-05 |
| `cop-sample`                                          | F012             | 当たり         | 117 行は 15 分を超えたら一律に高とする。`cop-index-sample` 118・119 行は復旧の見込みで高と中に分ける                                                                                                                                                              | R-06 |
| `cpd-sample`                                          | F001             | 判断が要る     | 指摘は正しい。48〜56・108〜118 行に、保存済みの結果と発行の状況を読む経路がない。78・151 行は交代時の確認と照合を求める                                                                                                                                           | Q-06 |
| `dct-sample`                                          | F007・F010       | 当たり         | 22〜24 行のコメントが、`dct-project-definition-template` の `sizes` と `dct-index-rulebook` 92・93 行に合わない                                                                                                                                                   | R-27 |
| `dss-sample`                                          | F002             | 当たり         | 84・119 行は中止側を安全な側とする。`uis-sample` 108・109 行では「中止する」が破棄の確定で、「戻る」が取りやめになる                                                                                                                                              | R-15 |
| `gl-sample`                                           | F004             | 当たり         | 16 行の分類の定義に、41・42・51・202 行などで分類した用語が収まらない                                                                                                                                                                                             | R-42 |
| `gl-sample`                                           | F008             | 当たり         | 10 行の `tm-common-product` が、`docs/ja/product/010-business-specs/060-glossary/gl-common.yaml` にない                                                                                                                                                           | R-41 |
| `gl-sample`                                           | F009             | 判断が要る     | 指摘は正しい。84〜88 行の「発注点」は `br-sample` 45 行で販売可能数と比べ、533〜536 行の「補充基準」は `bes-index-sample` 28 行で現在庫と比べる。二つの関係を書いた所がない                                                                                       | Q-10 |
| `gl-sample`                                           | F012・F014       | 当たり         | 123 行と 233 行に同じ別名がある。`gl-rulebook` 151 行は重複を禁じる                                                                                                                                                                                               | R-43 |
| `ifd-sample`                                          | F001・F002       | 判断が要る     | 指摘は正しい。20・65・90 行は顧客とつけの正本をホスティング環境に置く。`prj-overview-sample` 114 行は店内の記録だけに置くとする                                                                                                                                   | Q-01 |
| `ifx-msg-sample`                                      | F004・F006       | 当たり         | 17 行は知らない項目を無視するとするが、60・97 行の `additionalProperties: false` は拒否する。`ifx-msg-rulebook` 104 行も無視を前提とする                                                                                                                          | R-16 |
| `imp-test-sample`（非推奨）                           | F005             | 判断が要る     | 指摘は一部だけ正しい。バーコードの会計は 66 行にある。未登録の値・本部 API・レシート印字の試験は、一覧にも対象外（22 行）にもない                                                                                                                                 | Q-11 |
| `imp-test-sample`（非推奨）                           | F006             | 判断が要る     | 指摘は正しい。74 行の期限 2026-05-16 が、`imp-data-sample` 79 行と `imp-interface-sample` 77 行の 2026-05-22 より早い                                                                                                                                             | Q-11 |
| `imp-test-sample`（非推奨）                           | F009             | 判断が要る     | 指摘は正しい。68 行は既存のケースが分岐を網羅するとし、29 行は値引き後の金額を確かめていないとする                                                                                                                                                                | Q-11 |
| `kinuya-accounting-bes-advisor-report-sent-sample`    | F003             | 当たり         | 37〜38 行に、渡した後の再照合の扱いがない。`kinuya-accounting-bps-advisor-report-sample` 30 行の `T-01` は起動しないとする                                                                                                                                        | R-21 |
| `kinuya-accounting-br-receivable-check-sample`        | F005             | 当たり         | 68 行の Z-02 は 12 月分を分けない。`kinuya-accounting-bps-import-reconciliation-sample` 78 行の `E-03` は、同じ 12 月の直しのファイルで直す                                                                                                                       | R-22 |
| `kinuya-accounting-prj-fact-ledger-sample`            | F001             | 判断が要る     | 指摘は正しい。41 行の F-14 は取り込みで直せないことだけを書く。画面で直せるかは、事実にも足りない事実にもない                                                                                                                                                     | Q-08 |
| `kinuya-accounting-prj-fact-ledger-sample`            | F002             | 判断が要る     | 指摘は正しい。39・40 行と 100 行の S-04 は画面で見た項目だけ。`kinuya-accounting-prj-scope-sample` 30 行も「読む」とだけ書き、取り出し方を決めた文書がない                                                                                                        | Q-08 |
| `kinuya-accounting-prj-fact-ledger-sample`            | F005             | 判断が要る     | 指摘は正しい。52 行の F-20 に買掛金の出どころがない。`kinuya-accounting-dmd-opening-balance-sample` 28 行は、経費帳と問屋の請求書から取るとする                                                                                                                   | Q-08 |
| `mtp-sample`                                          | F002・F004       | 当たり         | 28 行の第 1 回は 21 日前で、43 行は準備で読み合わせたデータを使う。`mip-index-sample` 39 行の準備は 2 週間前に始まる                                                                                                                                              | R-13 |
| `mtp-sample`                                          | F003             | 当たり         | 64・78 行のつけ販売に取り消しがない。`cop-index-sample` 30・89 行と `mip-index-sample` 118 行は求める                                                                                                                                                             | R-23 |
| `nfr-integrity-sample`                                | F005             | 外れ           | 71〜90 行の「測定・検証方法」は要件ごとの業務の測定方法で、文書の運用の再掲も文書の品質の検査もない。`nfr-integrity-rulebook` 65 行はこの章を必須とする。`cli:src/grade/size-metrics.ts` の `measureOperationsCharacters` が章名で数えた                          | なし |
| `nfr-maintainability-sample`                          | F002・F008       | 当たり         | 40 行の「翌営業日」に起点がない。26 行は P1 の切り戻しを営業時間中も認め、58 行は決定の時刻から測る                                                                                                                                                               | R-35 |
| `nfr-maintainability-sample`                          | F010             | 当たり         | 83 行の訓練の基準が `opr-incident-sample` になく、同 145 行に切り分けの完了時刻、`opr-change-sample` 125〜128 行に要求日と決定時刻の欄がない                                                                                                                      | R-24 |
| `nfr-maintainability-sample`                          | F015             | 判断が要る     | 指摘は正しい。42・60 行は要求日の翌営業日 10:00 を期限とする。`opr-change-sample` 72・92 行は前日の閉店時に掲示して閉店後に適用するため、最短で翌々営業日になる                                                                                                   | Q-03 |
| `nfr-performance-sample`                              | F007             | 外れ           | 59〜69 行の「測定・検証方法」は要件ごとの業務の測定方法。`nfr-performance-rulebook` 65 行はこの章を必須とする。原因は `nfr-integrity-sample` F005 と同じ                                                                                                          | なし |
| `nfr-reliability-sample`                              | F010             | 当たり         | 97 行はエラー件数と異常終了の監視方針を参照する。`opd-monitoring-sample` 27 行の自動の監視は、死活と夜間バックアップに限る                                                                                                                                        | R-33 |
| `nfr-reliability-sample`                              | F014             | 当たり         | 75 行は紙の控えと照合する。控えは `opd-index-sample` 97 行で、記録できないときだけ書く。`nfr-integrity-sample` 86 行は現物・ノート・入金の控えと照らす                                                                                                            | R-34 |
| `opd-access-control-sample`                           | F008             | 当たり         | 50 行は外れてから 3 か月は停止しないとし、98 行は予定表にない人が 0 件を合格とする                                                                                                                                                                                | R-12 |
| `opr-support-sample`                                  | F003             | 一部だけ当たり | 82〜90 行の流れに、訂正を渡す段と店主代表が不在のときの扱いがない。実施者は 36 行に、理由を残すことは `opr-index-sample` 158 行にある                                                                                                                             | R-10 |
| `opr-support-sample`                                  | F011             | 当たり         | 78 行の「権限・設定の依頼」が、17 行で従うとした `opd-index-sample` 157〜161 行にない。`opr-index-sample` 157〜160 行にもない                                                                                                                                     | R-32 |
| `opr-support-sample`                                  | F013             | 当たり         | 95〜96 行の例は 77 行の分類に当たるが、72 行の優先の決まりと 79 行の例とで分類が割れる                                                                                                                                                                            | R-11 |
| `opr-support-sample`                                  | F014             | 判断が要る     | 指摘は正しい。97 行は店番も取り消すが、`opd-access-control-sample` 35・36 行は訂正を管理の区分だけとする。`otp-index-sample` 44〜45 行は店主代表だけ、`cop-sample` 53 行・`cop-index-sample` 51 行・`otp-sample` 49 行・`opr-index-sample` 157 行は店番も取り消す | Q-02 |
| `otp-index-sample`                                    | F005             | 当たり         | 82・83 行は開発担当が販売を記録・取消・補記する。44・46 行では、その権限がない                                                                                                                                                                                    | R-07 |
| `otp-index-sample`                                    | F007             | 当たり         | 33・34 行は USB と 30 営業日とする。`opr-backup-restore-sample` 25・34 行と `opd-index-sample` 117〜126 行は、ホスティング環境で保管期間は未決とする                                                                                                              | R-31 |
| `otp-sample`                                          | F003             | 当たり         | 35 行は障害前の当日分も控えから戻すが、29・43 行では正本を切り替えた後の控えがない。`opd-index-sample` 128 行は許容する損失とする                                                                                                                                 | R-08 |
| `otp-sample`                                          | F004             | 当たり         | 34 行は問合せも突き合わせるが、問合せはシステムに記録されない                                                                                                                                                                                                     | R-09 |
| `pm-communication-plan-sample`                        | F002             | 当たり         | 29・30・36・45〜50・54・58・67 行が単独のログを記録先とし、58 行の参照先は 3 つとも `deprecated`。`pm-plan-sample` 72 行は登録簿の項目を正本とする                                                                                                                | R-30 |
| `pm-orchestrator-playbook-sample`                     | F002             | 当たり         | 19 行が指す `cbt-policy-sample` 63〜71 行に `kinuya-test-data` の定義がない。`tsp-index-sample`（非推奨）97 行にある                                                                                                                                              | R-40 |
| `pm-orchestrator-playbook-sample`                     | F005             | 判断が要る     | 86 行は回答待ちの間の扱いを書く。`pm-orchestrator-playbook-rulebook` 99 行には反するが、119 行には沿う。原因は rulebook の中の食い違いにある                                                                                                                      | Q-12 |
| `pm-orchestrator-playbook-sample`                     | F006             | 当たり         | 60 行は売上・在庫の処理を変えた項目も、つけ残高の合計の一致だけで合格とする                                                                                                                                                                                       | R-18 |
| `pm-orchestrator-playbook-sample`                     | F007             | 当たり         | 38 行の `--join` は、`cli:src/exec/run/shared.ts` と `lock.ts` で、動いている run に並んで流す指定である。43 行の「列は 1 本」に反する                                                                                                                            | R-17 |
| `pm-plan-sample`                                      | F001・F003       | 当たり         | 31 行の M-02 に期限がなく、92・94 行の依存とリスクはベースラインだけを扱う。`prj-overview-sample` 32 行は、繁忙期の前に初期公開と 2 週間の定着を終えるとする                                                                                                      | R-28 |
| `pm-plan-sample`                                      | F006             | 当たり         | 48 行は未決事項の解消だけを求める。`pm-quality-management-plan-sample` 74 行と `prj-success-criteria-and-acceptance-criteria-sample` 81 行は、追加した条件の合格も求める                                                                                          | R-19 |
| `pr-sample`                                           | F005             | 当たり         | 24 行は 5 営業日の 9 回を基準値とする。`prj-success-criteria-and-acceptance-criteria-sample` 37・65 行は、運用開始前の 1 か月の記録を基準とする                                                                                                                   | R-20 |
| `prj-assumptions-constraints-dependencies-sample`     | F002・F003       | 当たり         | 69〜71 行の記録先が `deprecated` の 3 文書。`pm-plan-sample` 72 行は登録簿の項目を正本とする                                                                                                                                                                      | R-30 |
| `prj-charter-sample`                                  | F001             | 判断が要る     | 指摘は正しい。107 行は初期受入のゲートの合格を本格実行開始の条件とする。25・26 行が認可するのは初期準備までで、合格に要る実装を始められない                                                                                                                       | Q-04 |
| `prj-comparison-of-alternatives-sample`               | F007             | 当たり         | 136 行の記録先 `dec-sample` は `deprecated` で、その 11 行は登録簿の `decision` を見るよう案内する                                                                                                                                                                | R-30 |
| `prj-stakeholder-register-sample`                     | F002             | 判断が要る     | 指摘は正しい。20 行は関係者が担う Role を `PO`・`DEV` だけとする。`pm-members-sample` 18・29・49・55 行は、同じ人に `OPS`・`PM`・`BA`・`ARC`・`UX` も割り当てる                                                                                                   | Q-07 |
| `prj-stakeholder-register-sample`                     | F003             | 判断が要る     | 指摘は正しい。`pm-members-sample` 37〜40 行の同行レビュー担当（`QE`）が、24〜28 行の一覧と後の章にない                                                                                                                                                            | Q-07 |
| `prj-success-criteria-and-acceptance-criteria-sample` | F001・F003・F004 | 当たり         | 70 行の参照先は 2 つとも `deprecated` で、81 行も同じ記録先を書く。`prj-scope-sample` 93 行は登録簿の `change-request` の項目とする                                                                                                                               | R-30 |
| `prj-success-criteria-and-acceptance-criteria-sample` | F002・F005       | 判断が要る     | 指摘は正しい。51 行の AC-01 は販売記録だけ、55 行の AC-05 は入荷・棚卸・廃棄だけで、販売で在庫数が減ることを確かめる条件がない                                                                                                                                    | Q-05 |
| `sf-sample`                                           | F005             | 当たり         | 103・113・114・140 行の `opr-pos-operation`・`opr-sales-recovery` が、`opr-index-sample` の分冊にない                                                                                                                                                             | R-37 |
| `sf-sample`                                           | F012             | 一部だけ当たり | 参照先がないのは F005 と同じ。応答時間は 102・140 行と `nfr-performance-sample` 52 行のどちらも未決で、食い違いはない。仮の値 2 秒への参照だけが足りない                                                                                                          | R-37 |
| `stsd-sample`                                         | F004             | 当たり         | 21 行と状態一覧（37〜44 行）に廃棄がない。`prj-scope-sample` 21・41 行と AC-05 は、廃棄の登録を対象に含む                                                                                                                                                         | R-25 |
| `sysd-critical-flows-sample`                          | F006             | 当たり         | 72〜74 行に、本部が拒否したときの状態がない。`ifx-api-sample` 53〜78 行は、400・401・403・429 で次の操作を分ける                                                                                                                                                  | R-14 |
| `uis-sample`                                          | F003             | 当たり         | 40・124・141 行は 8 桁固定。`ifx-api-sample` 127 行は 4〜13 桁とする                                                                                                                                                                                              | R-36 |

### 5.5. 残課題

- indie が R-01〜R-43 のうち直す範囲を選び、Q-01〜Q-12 を決める。手直しはその後に別の項目で行う。
- R-30 を直すときは、`pm-issue-log`・`pm-decision-log` を記録先に書く `cop-index-sample`・`mtp-sample`・`bds-sample`（`ready`）も合わせるかを決める。重い指摘にはなっていない。
- 外れの 2 件は、`cli:src/grade/size-metrics.ts` の `resolveBodyHeadings` が template の見出しだけを本体の章とみなすために起きる。非機能要件の型には template がないため、必須の「測定・検証方法」が文書の運用の章に数えられる。同じ章を持つほかの非機能要件の文書でも起きうるので、採点の側を直すかを別に決める。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
