---
specdojo:
  id: prj-0001:xer-t-full-docs-khpr-20270101t043036z-4f5262b7
  type: exec-result
  task_id: T-FULL-DOCS-KHPR
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-KHPR/20270101T043036Z-4f5262b7/plan.md
  started_at: "2027-01-01T04:30:52.902Z"
  completed_at: "2027-01-01T04:36:43.831Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-reporting.md
---

# Edit Result

## 1. 実施内容

- `bac-reporting.md` の採点指摘を直した。`status` は `draft` のまま。
- major の F006・F017・F018・F027 は本文で対応した。F027 のうち、議事録を作る手順を業務プロセス仕様へ反映するかは判断待ちとして残した。
- F015（分量の超過）は解消していない見込み（文字数は再計測していない）。
- executor の整形と markdownlint は passed。runner の検査では `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` が passed で、変更種別に該当しない検査は `not_applicable`。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-reporting.md`: 根拠を AC-01 の SC-03 の分担・継承にそろえ、AC-02 と AC-04 の記録は本書の対象外とした。PM の確認は、報告本文か関連する個票に対応付けた確認結果を暫定の観測先にした。会議の議事録の `_ASSUMPTION_` の段落は、更新責務の参照と仮の条件に置き換え、未決は「メモ / 将来課題」の表に残した。ほかにケース C-20・C-21 と判定方法の行を追加し、受け手・判断時点・起票者を明記し、重複を削った。週次報告は、定義 `rtn-weekly-report` が削除済みであることを追記した。

## 3. 申し送り

- 暫定の観測先と項目（確認者、確認時点、対象と報告時点、確認した範囲）は案。`PO`・`PM`・`ARC` が受入の試行前に確かめる。経路・保存先・保持期間は未決のまま。
- 「未起票」の論点は、「担当・判断者」の先頭の担当が受入の試行前に起票する案を本文に書いた。担当の割り当てに異論がないか `PM` が確かめる。
- 判断が要る指摘（F002・F027 の一部）: 業務プロセス仕様に議事録を作る手順がない。`BA` と `PM` が反映を決めるまで、BAC-06 は仮の条件で、承認済み・合格と扱わない。
- PJR-3TMC の概要・完了条件と、`bps-reporting-monitoring-detection`・`bps-reporting-consistency-delegation` の週次 routine を「無効」とする記述は、定義の削除前のままになっている。`PM` が個票を更新して扱いを決める（本タスクの対象外のため未変更）。
- F015: 不足していた条件と判定行を足したため、sample 比の分量は上限超過のままと見込む（文字数は再計測していない）。重複した記述の削減にとどめた。
- 型の気づき: なし
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- 適用外の検証: `specdojo catalog validate`（`docs/ja/projects/` 配下を変更していない）

## 4. 進め方と型の適用

参照した型は bac の rulebook・recipe・sample。指摘の照合には、3つの報告の業務プロセス仕様、`cdsd-sharing`、`job-weekly-report`、PJR-3TMC、成果物カタログも読んだ。根拠の限定（F001・F006・F009）は、根拠を AC-01 の SC-03 の分担・継承にそろえて解いた。PM の確認（F016〜F018）は、進捗報告確定の業務プロセス仕様の当面の扱いに沿って暫定の観測先を置いた。議事録（F002・F027）は仮の条件にとどめ、`BA` と `PM` が反映を決めるまで BAC-06 を承認済み・合格と扱わない。週次報告（F004・F010）は、`rtn-weekly-report.yaml` が commit `ada32c755` で削除済みであることを確かめて追記した。F015 は、不足していた条件と判定行を足したため、重複した記述の削減にとどめた。型の気づき: なし。
