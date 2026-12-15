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

| No  | 作業                                                   | 担当               | 状態 | メモ                             |
| --- | ------------------------------------------------------ | ------------------ | ---- | -------------------------------- |
| 1   | `opr-batch-sample` の major 5 件を直す                 | DEV                | open | -                                |
| 2   | 転記の照合の担当を `DEV` に揃える                      | DEV                | open | -                                |
| 3   | 直した sample の grade を流して major の解消を確かめる | オーケストレーター | open | executor は grade を起動できない |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
