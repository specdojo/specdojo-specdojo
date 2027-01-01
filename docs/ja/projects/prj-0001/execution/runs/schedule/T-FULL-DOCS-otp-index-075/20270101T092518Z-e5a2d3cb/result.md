---
specdojo:
  id: prj-0001:xer-t-full-docs-otp-index-075-20270101t092518z-e5a2d3cb
  type: exec-result
  task_id: T-FULL-DOCS-otp-index-075
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-otp-index-075/20270101T092518Z-e5a2d3cb/plan.md
  started_at: "2027-01-01T09:25:34.442Z"
  completed_at: "2027-01-01T09:31:12.075Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - prj-0001:otp-index
---

# Edit Result

## 1. 実施内容

- 採点で残った指摘に対応して、運用切替計画（`otp-index.md`）を更新した。F001・F005・F006 は本文の修正で解消し、F002・F003 は反映済みであることを確認した（採点の対象は、`070` の修正より前の版）。
- 作成済みになった `otp-hypercare` への参照と委譲の範囲を今の内容に合わせ、章番号だけの参照を章タイトルへ直した。
- F007 の `_ASSUMPTION_` は、人の確認待ちのため残した。
- F004（minor、文書の大きさ）は一部の重複を整理したが未解消で、約 7,880 字、sample の約 1.66 倍である。
- executor が実行した対象文書の prettier と markdownlint の確認、および `catalog validate` は成功した。`catalog validate` の後の変更は本文の文言 3 か所だけで、frontmatter は変えていない。親 runner の検査のうち、適用対象となったものはすべて成功した。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/060-migration-planning/otp-index.md`: 道具の更新を凍結する期間の例外について担当を明記した。手で流す処理の行を足し、候補、選定期限、手順に書く項目、参照を示した。作成済みの `otp-hypercare` への参照と委譲の範囲を合わせ、章番号だけの参照を章タイトルへ直した。業務シナリオ 5 の説明は関連ドキュメントへ統合し、GO3 との区別はクローズ条件の章へ統合した。T+2 回までの点検の試行の備考は削除した。

## 3. 申し送り

- 判断が要る指摘（F007）: `_ASSUMPTION_` は、閾値・優先度・終了の条件を `PO` が T の前日までに、期間を `PO`・応答目標を `PM` が T の前に、再評価の回の数え方を `BA` が T の前に確かめるまで外せない。管理用リポジトリの持ち方（PJR-2BA6）が決まるまで、権限の表の仮定も残る。
- F004（minor）は未解消。約 7,880 字で sample の約 1.66 倍。さらに減らすには、権限の表や優先度の表などを分冊へ移すかの判断が要る。
- 参照した文書: plan が宣言した rulebook・sample・`depends_on`・`based_on`・プロジェクト概要に加え、指摘と「未作成」の照合のため、本文が参照する `prj-0001:imp-operations`・`prj-0001:otp-hypercare`・`prj-0001:cop-specdojo-operations`（引継ぎの箇所のみ）を読んだ。sample は形式の参照に限った。recipe は無い。
- ほかの文書の気づき: `prj-0001:mip-index` と `prj-0001:mtp-index` の関連ドキュメントは、作成済みの `dmd-*`・`cop-*`・`otp-*`（mip は `mtp-index` も）を「未作成」と書いたままである。各文書のタスクで直す。
- ほかの文書の気づき: `prj-0001:imp-operations` は、影響詳細一覧の「道具の更新」で直前 1 週間は上げないとだけ書き、対応方針では期限を待たずに上げるとしている。凍結の例外を影響詳細一覧にも書くとよい。
- 型の気づき: なし

## 4. 進め方と型の適用

指摘への対応: F001 は例外の担当を明記して解消した。F002・F003 は反映済みであることを確認した。F005・F006 は、手で流す処理の行（候補、選定期限、手順に書く項目、参照）を足して解消した。F007 の `_ASSUMPTION_` は、人の確認が必要なため残した。次のアクションは、`PO`・`PM`・`BA` がそれぞれの期限までに該当する仮定を確かめることである。F004 は重複の一部を整理したが未解消である。残りは監視、権限、クローズ条件、未決事項など判断に要る内容のため、長さだけでは削らなかった。さらに減らすには、権限の表や優先度の表などを分冊へ移すかの判断が要る。 削除・統合の根拠: 業務シナリオ 5 の説明は関連ドキュメントへ統合した。T+2 回までの点検の試行の備考は、分冊とクローズ条件に任せて削除した。GO3 との区別はクローズ条件の章へ統合した。 参照した資料: plan が宣言した rulebook、sample、`depends_on`、`based_on`、プロジェクト概要を参照した。sample は形式の参照に限った。recipe は無い。指摘と「未作成」の記述を照合するため、本文が参照する `prj-0001:imp-operations`、`prj-0001:otp-hypercare`、`prj-0001:cop-specdojo-operations`（引継ぎの箇所のみ）も読んだ。
