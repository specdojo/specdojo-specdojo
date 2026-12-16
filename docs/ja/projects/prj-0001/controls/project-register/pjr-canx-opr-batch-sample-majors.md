---
specdojo:
  id: prj-0001:pjr-canx-opr-batch-sample-majors
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-15T22:33:11Z"
  completed_at: "2026-12-16T12:04:29Z"
  conclusion: opr-batch-sample の major を無くし、転記の照合の担当を DEV に揃えて、cli の develop へ取り込んだ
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

2 回目（2026-12-16。grade の run `kata-opr-batch-1216` の `opr-batch-sample` の major 3 件）。直すのは `docs/ja/specdojo/samples/opr-batch-sample.md` だけとする。

- P2 の条件と対応（開店前に成功記録がない → 再実行）を「失敗検知」の節に 1 回だけ書き、障害対応とアラート対応の章はそこへの参照と差分だけにしている（F001）。
- 再実行の前の確認に、本番の前日の販売件数と日次締め記録の照合がある。本番だけが合わない場合も P1 へ切り替える条件が、障害対応の章・前提の確認・完了の条件で一致している（F003）。
- 日次締めを翌朝へ持ち越した日に、完了した締めの記録を含まない世代を通常の完了にしない。`opr-backup-restore-sample` の「前日の締めまで戻せないとき」の扱いへ引き継ぐことが読み取れる（F006）。同じ手順は写さない。
- 1 回目で直した major 5 件（run `kata-opr-canon-1216` の F001・F002・F004・F010・F011）の判断は残っている。
- 本文の分量を、2 回目を始める前より減らしている（目安は grade の指標で 6,700 字以下。今は 7,202 字）。同じ説明は 1 か所にまとめ、`opr-index-sample` にある規約は参照にする。減らすために手順の分岐や判断の条件を落とさない。
- `CHANGELOG.md` とほかの文書は変えない。直す必要が出たら対応結果に書いて止める。検証と grade の扱いは 1 回目と同じとする。

## 4. 作業内容

| No  | 作業                                                   | 担当               | 状態 | メモ                                                 |
| --- | ------------------------------------------------------ | ------------------ | ---- | ---------------------------------------------------- |
| 1   | `opr-batch-sample` の major 5 件を直す                 | DEV                | done | F001・F002・F004・F010・F011 を直した                |
| 2   | 転記の照合の担当を `DEV` に揃える                      | DEV                | done | `opr-incident-sample` と `opr-index-sample` を直した |
| 3   | 直した sample の grade を流して major の解消を確かめる | オーケストレーター | done | kata-opr-batch-1216-r2 は pass（94 点）、major 0 件  |
| 4   | 2 回目の major 3 件を直し、本文の分量を減らす          | DEV                | done | `opr-batch-sample` の F001・F003・F006 を直した      |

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

2 回目（grade の run `kata-opr-batch-1216` の指摘）は、`opr-batch-sample.md` だけを変えた。1 回目の判断は残している。

- F001: P2 の条件と対応は「失敗検知」に 1 回だけ書き、障害対応とアラート対応の章は参照と差分だけにした。失敗・未実行・実行中の見分け方も「失敗検知」へ移した。
- F003: 再実行の前の確認に、本番の前日の販売件数と日次締め記録の照合を加えた。本番だけが合わない場合も P1 とする条件を、障害対応の章・前提の確認・完了の条件で揃えた。このとき世代の件数が合っていれば、その世代は「復元に使わない」とはしない。
- F006: 世代に完了した前日の締めの記録と調整後の在庫数があることを、完了の条件に加えた。ない世代（日次締めを翌朝へ持ち越した日など）は「前日の締めまで戻せない」と記録して上限到達として扱い、復元が要るときは `opr-backup-restore-sample` の「前日の締めまで戻せないとき」へ引き継ぐ。
- F002（分量）: 本文は 7,202 字から 6,689 字になった（grade の指標と同じ数え方で手元で数えた値）。上限回数と世代の上書きは `opr-index-sample` への参照にした。
- 直した箇所に関わる minor として、F004（項目名を「連絡先」にする）、F005（アラート対応を template の段階表にする）、F007（実行中の取得が当日の閉店までに終わらなければ見送る）も直した。

残課題は、直した sample の grade の再実行（オーケストレーターが行う）だけである。

2 回目の grade（run `kata-opr-batch-1216-r2`、sol）は pass（94 点）で、major は 0 件、minor は 3 件だった。本文は 6,689 字。オーケストレーターが本文を読み、1 回目の major 5 件の判断が残っていることも確かめ、cli の develop へ取り込んだ（`dd48948`）。

残した minor: 保管期間が未決の間の証跡の扱い（F001）、障害対応の表の列を template に揃える（F002）、手動の取得が閉店まで終わらない場合の扱い（F003）。

## 6. 関連ドキュメント

- 直した文書: [[specdojo:opr-batch-sample|運用手順（バッチ再実行）]]、[[specdojo:opr-incident-sample|運用手順（障害対応）]]、[[specdojo:opr-index-sample|運用手順（全体構成）]]
- 根拠: [[specdojo:opd-index-sample|運用方針・設計（全体構成）]]、[[specdojo:opr-backup-restore-sample|運用手順（バックアップ確認・リストア）]]
