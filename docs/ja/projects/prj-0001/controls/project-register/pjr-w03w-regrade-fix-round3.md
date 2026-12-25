---
specdojo:
  id: prj-0001:pjr-w03w-regrade-fix-round3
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
  registered_at: "2026-12-25T02:01:05Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T02:20:30Z"
  conclusion: 完成例の採点で残った 6 件と、重要フローの照合の追跡先を直した
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: kata
---

# PJR-W03W 直した完成例の採点で残った指摘を直す

## 1. 概要

直した完成例 44 件の採点で要修正になった 6 件と、重要フローの追跡先の誤りを直す

## 2. 入力

- 方針の判断が要らない直しは、オーケストレーターの判断で起票して進める。変更は `cli` の feature ブランチに入れる。採点の run は `regrade-1225-k2`
- `bdd-sample` F001・F004（86 点）: 取引 ID が「売上記録」の項目に無く、売上 ID との関係が分からない。受付状態の値が無いことを受付済みと扱わないとするが、`ifx-api-sample` は 409 を受付済みとして扱う
- `cop-sample` F008（83 点）: `otp-index-sample` が定める権限の検証が、動作確認の手順にも GO3 にも無い
- `kinuya-accounting-br-receivable-check-sample` F005（86 点）: 1〜11 月分が不一致の月は、当月の最後のファイルが照合済みにならないため、Z-02 の直し方と前提が矛盾する
- `opr-change-sample` F005（87 点）: 同じ取得日の取得は同じ世代を上書きするため、適用前の手動バックアップが、適用後の夜間の取得で上書きされうる
- `pm-communication-plan-sample` F002（90 点）: 登録簿の同行レビュー担当の情報要求に応える機会が無い
- `prj-success-criteria-and-acceptance-criteria-sample` F001（92 点）: スコープの日次売上一覧・在庫低下一覧を確かめる受入条件が無い
- `sysd-critical-flows` の `CF-U01` が、CDFD との照合の追跡先を、対象に含めていない PJR-Y2X4 にしている

## 3. 完了条件

- 「入力」の 7 件を、指摘の相手の文書で確かめてから直す。当たらないものは直さず、理由を対応結果に書く。
- `bdd-sample`: 取引 ID（`transaction_id`）と店舗の売上 ID の関係が、`ifx-api-sample` と矛盾なく分かる。409（同じ取引 ID が登録済み）は `status` が無くても受付済みとして扱うことが書いてある。
- `cop-sample`: 動作確認の手順と GO3 の条件に、`otp-index-sample` の権限の検証（両代表の各アカウントでの記録と、家族利用者代表の売価の変更の拒否）がある。所要時間の枠に収まり、`cop-index-sample` の GO3 とも合う。
- `kinuya-accounting-br-receivable-check-sample`: 1〜11 月分の照合が不一致だったとき、いつ・何をもって当月の判定を始めるかが 1 通りに読める。入力の表・R-01・Z-02・判定例と、参照元の `bps`・`bes`・`bac` の完成例と合う。どれかの文書が決めていない業務の判断が要るなら、決めずに `_UNDECIDED_` とし、案を対応結果に書く。
- `opr-change-sample`: 適用前の手動バックアップが、同じ日の夜間の取得で上書きされない条件と、取得の成功と `run_id` を確かめてから適用することが書いてある。`opr-backup-restore-sample` の世代の決まりと合う。
- `pm-communication-plan-sample`: 同行レビュー担当へ受入条件 ID・対象版・検証結果を渡し、照合結果を受ける機会の行がある。時期・手段・証跡は `prj-stakeholder-register-sample` と合う。
- `prj-success-criteria-and-acceptance-criteria-sample`: `prj-scope-sample` が対象とする日次売上一覧と在庫低下一覧を確かめる受入条件がある。条件 ID を引き継ぐ完成例（`bac-sample` など）と矛盾しない。
- `sysd-critical-flows` の `CF-U01` が、照合の対象に含めていない PJR-Y2X4 を追跡先にしていない。[[prj-0001:pjr-7d61-regrade-fix-round2]] の `sysd-index` の書き方にそろえる。
- `docs/en` に対応する文書があるものは同じ内容に直し、`index stale-translations` で古い翻訳が 0 件になる。
- 文書の `status`・実装・保護された設定・`CHANGELOG.md` は変えない。対応結果の「CHANGELOG に書く事項」の小節に、区分と文案を書く。
- 変えた範囲の整形・lint が通る。全件のテストは親の検証で、`docs:build` と採点は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                            |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 7 件とも相手の文書で確かめ、指摘は当たっていた                                  |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | `cli` の日本語 14 ファイルと英訳 9 ファイルを直した。実装とテストは変えていない |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 変えた範囲の整形・lint、schema、古い翻訳 0 件を確かめた                         |

## 5. 対応結果

### 5.1. 実施内容

7 件とも直した。見送りはない。パスは `cli` のリポジトリのもの。英訳があるものは同じ内容に直した。

| 指摘                                                  | 確かめたこと                                                                                                        | 直した内容                                                                                                                                                                                                                                     |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bdd-sample`                                          | `ifx-api-sample` は 409 を受付済みとして扱う。`bes-sample` は取引番号を売上 ID に当てる                             | 店舗の売上 ID は取引番号で、同じ値を `transaction_id` として送ると書いた。例を `TX-20261108-0001` の形式にした。409 は受付状態の値が無くても受付済みとし、本部売上 ID を保存すると書いた                                                       |
| `cop-sample`                                          | `otp-index-sample` は、両代表の各アカウントでの記録と、家族利用者代表の売価変更の拒否を求める                       | 動作確認の手順・完了条件・GO3 に加えた。枠は 20 分のまま。`cop-index-sample` と、GO 条件を持つ `mip-index-sample` もそろえた                                                                                                                   |
| `kinuya-accounting-br-receivable-check-sample`        | `kinuya-accounting-bps-import-reconciliation-sample` の `E-03` は、直しのファイルの照合の一致で差が解消したとみなす | 入力の表で「照合済み」を定義した。不一致の月は、直しを含むファイルの照合が一致した時点で判定を始める。Z-02 と判定例 N-03 をそろえ、N-09 を加えた。`kinuya-accounting-bps-advisor-report-sample` の S-01 に、待っていた前の月も判定すると加えた |
| `opr-change-sample`                                   | `opr-backup-restore-sample` は、同じ取得日の取得で同じ世代を上書きする                                              | 当日の夜間バックアップの成功の後に手動で取り、成功と `run_id` を確かめてから適用する手順を加えた。失敗したら適用しない                                                                                                                         |
| `pm-communication-plan-sample`                        | `prj-stakeholder-register-sample` の `STH-PEER-REVIEWER` の情報要求                                                 | 条件 ID・対象版・検証結果を渡し、照合結果を受ける行を加えた                                                                                                                                                                                    |
| `prj-success-criteria-and-acceptance-criteria-sample` | `prj-scope-sample` は日次売上一覧と在庫低下一覧を対象とする                                                         | AC-02 に両一覧の合格基準と証跡を加えた。AC-02 の対象を書く `trc-requirements-to-tests-sample`・`tsp-index-sample`・`atc-index-sample`・`stc-index-sample` もそろえた                                                                           |
| `sysd-critical-flows` の `CF-U01`                     | 現行の CDFD と境界・用語を照合した                                                                                  | 照合済みに改め、PJR-Y2X4 を追跡先から外した。「完了」が作業完了（`P-07-04`）を指すことを概要に加えた。`CF-U02`〜`CF-U04` の追跡先は変えていない                                                                                                |

### 5.2. 判断の理由

- 受入条件は新しい ID を作らず AC-02 を広げた。多くの完成例が AC-01〜AC-05 を引き継いでおり、ID を増やすと引き継ぎ先に漏れが出るため。
- つけ残高の判定の開始は、Kinuya の `bps` の完成例に決まりがあり、`_UNDECIDED_` は置いていない。`bes`・`bac` の完成例とは食い違わず、変えていない。
- `opr-change-sample` に `_ASSUMPTION_` を 1 つ置いた。P1 の復旧に要る緊急の変更でも、データの形が変わるものは閉店後に適用する。営業時間中に適用すると、適用前の世代が当日の夜間の取得で上書きされるため。
- CDFD との照合は、`cdfd-overview`・`cdfd-uc-register`・`cdfd-uc-schedule` は全体を、`cdfd-exec-cycle`・`cdfd-register` は関係する箇所を読んで行った。main 昇格と再採番は CDFD に記述がなく、照合の相手がない。

### 5.3. 検証結果

- 変えたファイルの prettier と markdownlint: 通過。
- `index stale-translations`（`cli`）: 466 件のうち古い翻訳 0 件。
- `bdd-sample.yaml`（日英）の schema の検査: 通過。
- 全件のテスト（親の検証）、`docs:build` と採点（統合の後）はここでは流していない。

### 5.4. CHANGELOG に書く事項

- 変更（Changed）: 完成例の食い違いを直した。業務データ辞書は取引 ID と売上 ID の関係と 409 の扱い、カットオーバー計画と移行計画は権限の動作確認、つけ残高の照合は判定を始める時点、変更の運用手順は適用前の手動バックアップの順序、コミュニケーション計画は同行レビュー担当への照合の依頼、受入条件は日次売上一覧と在庫低下一覧を加えた。

`sysd-critical-flows` は SpecDojo 自身の product 文書で、CHANGELOG に書く事項はない。

### 5.5. 残課題

- 統合の後に、オーケストレーターが `docs:build` と採点で確かめる。
- `opr-change-sample` の `_ASSUMPTION_`（緊急の変更の扱い）が完成例として妥当かを、採点とあわせて確かめる。

## 6. 関連ドキュメント

- 前回の直し: [[prj-0001:pjr-7d61-regrade-fix-round2]]
