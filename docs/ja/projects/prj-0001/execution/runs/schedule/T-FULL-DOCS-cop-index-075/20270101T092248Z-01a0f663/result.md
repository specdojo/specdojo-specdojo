---
specdojo:
  id: prj-0001:xer-t-full-docs-cop-index-075-20270101t092248z-01a0f663
  type: exec-result
  task_id: T-FULL-DOCS-cop-index-075
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-cop-index-075/20270101T092248Z-01a0f663/plan.md
  started_at: "2027-01-01T09:23:04.156Z"
  completed_at: "2027-01-01T09:26:55.353Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - prj-0001:cop-index
---

# Edit Result

## 1. 実施内容

- plan に展開された F001〜F009 は、前段の `T-FULL-DOCS-cop-index-070` の修正で解消済みであることを、現在の本文と関連文書に照らして確認した（executor の報告）。plan の指摘はその修正より前の版を採点したもので、現在の版は未採点である。
- 本タスクで `cop-index.md` に加えた変更は、F003 に関係して残っていた「締めの順序」の食い違いを、未決事項として 1 段落追記したことだけである（2 行の追加）。
- 判断が要る指摘（締めの順序、時間案と窓口手段の確定、活動停止 0 分の前提）は、申し送りに残した。
- 親の検証では、`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` のうち実行されたものはすべて成功した。変更の種類が適用条件に当たらない検査は非適用である。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/060-migration-planning/cop-index.md`: 「作業手順チェックリスト」に、締めの順序の食い違いを未決事項（`_UNDECIDED_`。決める人は PM、時期は手順 2 の前）として 1 段落追記した。順序そのものは変えていない。

## 3. 申し送り

- 再採点: 現在の版の grade を実行し、F001〜F009 が解消したかを確認する。
- 採点の版: plan の指摘は 2027-01-01T08:59Z の採点で、T-FULL-DOCS-cop-index-070 の修正（09:20Z）より前の版が対象である。今の版は未採点のため、再採点で結果を確かめる。
- 指摘ごとの確認: F001 は計画値（案）と見積の内訳があり、合計と分冊の不等式（`G &gt; B+D+S`、`B &gt; W+R`、`H &lt; J`、`J+K &lt; E`）を満たす。F002・F007 は分冊・データ移行設計・運用切替計画が実在し、リンクと参照先の章がある。F003 は手順 2・3 が「移行手順」の手順番号と証跡に対応する。F004 は窓口ごとに通常と不通時の手段（案）がある。F005 は T+0 分の完了条件が報告の開始になっている。F006・F008 は登録簿を開けないときの補記の対象・停止中の完了条件・復旧後の再照合がある。F009 は論点を示す `_ASSUMPTION_` の目印が残っていない（手順 2 の備考にある記法の説明だけ）。
- 判断が要る指摘（締めの順序、F003 に関係）: 移行計画と本書は移し替えの後に締め、データ移行設計（Slack の議論と記録）は移し替えの前に締める。後者が PM の未決事項としているため、本書では順序を変えず `_UNDECIDED_` を 1 段落足した。PM が手順 2 を始める前に決め、`mip-index`・`cop-index` か `dmd-index`・`dmd-slack-records` のどちらかをそろえる。
- 判断が要る指摘（F001・F004 の残り）: 分数の案（`G` 1,440、`B` 240、`J` 60、`E` 150）と窓口の手段は案である。PM がリハーサルの実測と疎通確認で確定し、PO が T の前日までに承認する。
- 判断が要る指摘（F009 の残り）: 活動の停止 0 分の前提は `mip-index` で `_ASSUMPTION_` のままである。PO が準備の開始前に確かめる。
- ほかの文書の見直し: `mip-index` と `mtp-index` の関連ドキュメントに、作成済みの文書を「未作成」とする記述が残る。`cop-specdojo-operations` の記号の分数は未確定のままで、本書の案を採るなら反映する。本タスクではほかの文書の本文を変えない決まりのため直していない。
- 参照と型の適用: rulebook を構造の基準とし、sample は形式の確認だけに使った。recipe は plan で `_MISSING_`、template は読んでいない。plan の参照一覧にない `cop-specdojo-operations`・`dmd-index`・`dmd-slack-records`・`otp-index`・`otp-hypercare` は、指摘が名指しし plan が存在の確認を求めるため読み取りだけで参照した。後の 4 つは見出しと該当箇所だけを確かめた。既存記述の削除・統合はない。
- 型の気づき: なし
- 適用外の検証: `npm run validate:history-links`（変更したのは cop-index.md だけで、個票・plan・result を変更していないため）

## 4. 進め方と型の適用

rulebook を構造の基準とし、sample は形式の確認だけに使った。recipe は plan で `_MISSING_` であり、template は読んでいない。plan の参照一覧にない `cop-specdojo-operations`、`dmd-index`、`dmd-slack-records`、`otp-index`、`otp-hypercare` は、指摘が名指しし、plan が存在の確認を求めるため、読み取りだけで参照した。このうち後の 4 文書は見出しと該当箇所だけを確認した。F001〜F009 は現在の本文と関連文書に照らし、解消済みと判断して本文を変えていない。締めの順序は、移行計画と本書が移し替えの後に締めるのに対し、データ移行設計（Slack の議論と記録）は移し替えの前に締める。後者が PM の未決事項としているため、順序は変えず `_UNDECIDED_` の段落を追記した。既存記述の削除と統合はない。型の気づき: なし。
