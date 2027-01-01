---
specdojo:
  id: prj-0001:xer-t-full-docs-4e98-20270101t090907z-67ba6516
  type: exec-result
  task_id: T-FULL-DOCS-4E98
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-4E98/20270101T090907Z-67ba6516/plan.md
  started_at: "2027-01-01T09:09:20.951Z"
  completed_at: "2027-01-01T09:19:40.066Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - prj-0001:cop-specdojo-operations
---

# Edit Result

## 1. 実施内容

- `cop-specdojo-operations.md` の採点の指摘 F001〜F011（major 1 件、minor 10 件）をすべて直した。
- major の F011 は `_ASSUMPTION_` を外し、開催の予定か `PO` の判断の記録で確かめられる条件に書き換えた。`PO` が準備の開始前に決めるという扱いは変えていない。
- F001 の登録簿への項目追加の制限は、`PO` の判断が要る `_UNDECIDED_` の論点として残した。
- rulebook の 10 章構成、見出し、ID、`status: draft`、`based_on` は変えていない。変更ファイルはこの 1 件だけである。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/060-migration-planning/cop-specdojo-operations.md`: 採点の指摘 F001〜F011 を反映した。対象は、未決事項と前提の書き方（F001、F011）、関連する文書との整合（F002〜F005）、重複の整理（F006）、代替時の版の控え方（F007）、コマンドの合格値と失敗時の扱い（F008）、「控え欄」の初出の説明（F009）、当日の欠員への対応（F010）である。

## 3. 申し送り

- 判断が要る点（`PO`、T の前日まで）: 報告の終了から GO2 の判定まで、登録簿への新しい項目の追加を欠落の補正に限るか。本文では `_UNDECIDED_` とした。期限は、本書のほかの未決事項にそろえて置いた案である。
- 確認の依頼（`PO`・`PM`）: F008 の「T+J 分までに終了コードが 0 にならなければ GO2 を不合格とする」は、本書に既にある「照合が終わっていない場合も不合格」と、`dmd-slack-records` の構造の検査（終了コード 0）から導いた。意図と違えば手順 8 の備考を直す。
- 確認の依頼（`PM`）: F007 の代替（手順 2 が間に合わないときは T-B 分の時点の最新の commit を控える）は、後からの補記を対応表の番号で見分けられることを前提にしている。リハーサルの業務シナリオ 4 で確かめる。
- ほかの文書の気づき（本タスクでは変えていない）: `cop-index` は `cop-specdojo-operations`・`dmd-*`・`otp-*` を、`dmd-index` は `cop-specdojo-operations` を、`otp-index` は `otp-hypercare` を「未作成」と書いたままである。それぞれの文書を直すときにリンクへ替える。`cop-index` の T-B 分の完了条件は、作業と担当の決定が T-(B-W) 分までかかることを書くと、本書との対応が読み取りやすい。
- 作業用の `tmp/e.py` は、削除コマンドが許可されず残っている。中身は実行できなかった編集用スクリプトで、`tmp/` 配下のため commit の対象外である。
- 型の気づき: なし
- 適用外の検証: `npm run validate:history-links`（個票・plan・result などの履歴蓄積ファイルを変更していないため）

## 4. 進め方と型の適用

指摘への対応は F001〜F011 のすべてで、未解消として残した finding はない。章構成は rulebook の 10 章構成を保った。sample は形式の確認だけに使い、値は転記していない。recipe は `_MISSING_` のため使っていない。F002・F003・F005 の突き合わせのため、指摘が名指しする `dmd-index`・`dmd-slack-records`・`otp-index`・`otp-hypercare` を読み取りだけで参照した。F006 と F009 の重複は、代替の操作は手順の備考を正本に、控え欄の説明は当日タイムラインの冒頭を正本にしてまとめた。
