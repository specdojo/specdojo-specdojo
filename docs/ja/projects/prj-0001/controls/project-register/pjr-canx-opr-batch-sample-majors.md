---
specdojo:
  id: prj-0001:pjr-canx-opr-batch-sample-majors
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-15T22:33:11Z"
  derived_from:
    - PJR-4JYK
---

# PJR-CANX opr-batch-sample の major 5 件と、転記の照合の担当の食い違いを直す

## 1. 概要

12/16 の grade で opr-batch-sample に出た major 5 件を直す。紙の控えの転記の照合の担当が方針（DEV）と opr-incident-sample（OPS）で食い違うため、方針の DEV に揃える

## 2. 入力

- 2026-12-16 の grade（run kata-opr-canon-1216、評価者 sol-review-executor）で opr-batch-sample は 86 点の needs-work。指摘の正本は grade の結果 specdojo.opr-batch-sample.yaml
- 転記の照合の担当は、利用者が方針（opd-index-sample）の DEV に揃えることを承認した（2026-12-16）

## 3. 完了条件

- `opr-batch-sample` の major 5 件（grade の run `kata-opr-canon-1216` の F001・F002・F004・F010・F011）を直している。
  - 自動の取得が未実行で、実行ログに `run_id` も失敗の結果もない場合の見分け方・回数の数え方・進み先が決まっていて、上限到達と読み違えない（F001・F004）。
  - 翌朝の再実行で、前日の閉店時点の状態を取れる仕組みと前提が書いてある。`closing_date` が世代の名前か、取得する時点の指定かが読み取れる（F002）。
  - 古い世代へ戻した後の転記の対象と、失う営業日の損失の判断が、`opr-backup-restore-sample` の「復元」と一致している。同じ手順を写さず、参照で満たしてよい（F010）。
  - 再実行のログが成功でも、世代の日付・件数が合わない、または記録できない場合の優先度・担当・進み先が決まっている（F011）。
- 紙の控えの転記の照合の担当が、`opd-index-sample` の方針どおり `DEV` に揃っている。`opr-incident-sample` の転記の手順・表・報告と、`opr-index-sample`・`opr-backup-restore-sample` の記述が食い違わない（`opr-incident-sample` の F012・F013）。方針の文書は変えない。
- 直すのは cli の `docs/ja/specdojo/samples/` の `opr-batch-sample.md`・`opr-incident-sample.md` を主とし、上の食い違いを無くすのに要る場合だけ `opr-index-sample.md`・`opr-backup-restore-sample.md` も直す。minor は、major を直す箇所に関わるものだけを直す。ほかの文書を直す必要が出たら、対応結果に書いて止める。
- `CHANGELOG.md` は変えない。試行のファイルを作らない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。grade の再実行は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                                   | 担当               | 状態 | メモ                                                 |
| --- | ------------------------------------------------------ | ------------------ | ---- | ---------------------------------------------------- |
| 1   | `opr-batch-sample` の major 5 件を直す                 | DEV                | done | F001・F002・F004・F010・F011 を直した                |
| 2   | 転記の照合の担当を `DEV` に揃える                      | DEV                | done | `opr-incident-sample` と `opr-index-sample` を直した |
| 3   | 直した sample の grade を流して major の解消を確かめる | オーケストレーター | open | executor は grade を起動できない                     |

## 5. 対応結果

変更したのは cli の `docs/ja/specdojo/samples/` の 3 件で、方針の文書、`opr-backup-restore-sample.md`、`CHANGELOG.md` は変えていない。

- `opr-batch-sample.md`
  - F001・F004: 同じ取得日の `run_id` が 1 件もなく実行中でもない状態を「未実行」とし、自動の取得を 0 回と数える。上限は手動の取得の回数（1 回まで）で判定するため、未実行を上限到達と読まない。手動の取得もできない場合は「見送り」として上限到達と分けた。
  - F002: 取得日（`closing_date`）は世代の名前とし、取り出す時点は別の指定（取得日の翌日 0 時）にした。ホスティング環境が変更履歴から過去の時点を取り出せることを `_ASSUMPTION_` に書き、前提の確認と模擬に加えた。
  - F010: 損失の判断と転記の対象は、`opr-backup-restore-sample` の「復元」への参照にした。
  - F011: 完了の条件を満たさない場合の優先度・担当・進み先の表を加えた。手動の取得は上限のため、取り直さない。
  - major を直す箇所に関わる minor として、F005（取得中に記録が止まる場合は見送る）と F006（前提の確認に実行ログのエラーを加える）も直した。
- `opr-incident-sample.md`: 転記の照合、差の特定、P1 の報告、復元後の転記の照合を `DEV` に揃えた（F012・F013）。紙の販売控えの参照権限に `DEV` を足した。夜間バックアップから P1 へ移る条件は `opr-batch-sample` への参照にした（F015）。
- `opr-index-sample.md`: P1 の復旧の完了条件に照合の担当 `DEV` を書き、未実行と見送りの扱いを `opr-batch-sample` に合わせた。
- `opr-backup-restore-sample.md` は、もともと転記の照合が `DEV` で食い違いがないため変えていない。

残課題は、直した sample の grade の再実行（オーケストレーターが行う）だけである。

## 6. 関連ドキュメント

- 直した文書: [[specdojo:opr-batch-sample|運用手順（バッチ再実行）]]、[[specdojo:opr-incident-sample|運用手順（障害対応）]]、[[specdojo:opr-index-sample|運用手順（全体構成）]]
- 根拠: [[specdojo:opd-index-sample|運用方針・設計（全体構成）]]、[[specdojo:opr-backup-restore-sample|運用手順（バックアップ確認・リストア）]]
