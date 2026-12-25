---
specdojo:
  id: prj-0001:pjr-w03w-regrade-fix-round3
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T02:01:05Z"
  due_on: "2027-01-05"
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

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 前回の直し: [[prj-0001:pjr-7d61-regrade-fix-round2]]
