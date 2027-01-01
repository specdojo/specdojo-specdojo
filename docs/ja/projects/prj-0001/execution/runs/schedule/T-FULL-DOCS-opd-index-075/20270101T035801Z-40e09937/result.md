---
specdojo:
  id: prj-0001:xer-t-full-docs-opd-index-075-20270101t035801z-40e09937
  type: exec-result
  task_id: T-FULL-DOCS-opd-index-075
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-opd-index-075/20270101T035801Z-40e09937/plan.md
  started_at: "2027-01-01T03:58:15.449Z"
  completed_at: "2027-01-01T04:12:28.999Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/090-operations/opd-index.md
---

# Edit Result

## 1. 実施内容

- `opd-index` の grade 指摘のうち、文書の記述で解ける分を直した。値や境界の決定が要る指摘は、案と暫定の扱いの記述にとどめて残した。
- 分冊・`opr-index`・非機能要件の今の中身に合わせて記述を更新し、`opd-access-management` を作成済にした。
- 親 runner の検査のうち、適用された `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` は成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/090-operations/opd-index.md`: 暫定の範囲、依存先の候補、品質指標の案、P1/P2 の暫定区分、監視・変更・復旧・権限・問い合わせの暫定の扱いを記述し、`opd-access-management` を作成済にした。案の整理と決定の分担は概要の1か所にまとめ、章番号の参照は章タイトルに改めた。

## 3. 申し送り

- F011（本文の分量の増加）が解消したかは、executor の記録からは確認できない。差分は 91 行の追加と 78 行の削除であり、再採点で分量の指標を確認する。
- 判断が要る指摘: F001・F014・F015（利用可能性と復旧達成率の目標値、測定期間、判定者）、F005（対象外の境界と運用時間帯の確定）、F008（依存先の確定）、F012（公開・配布の利用可能性の閾値と障害判定者）、F016（P1 全体と P2 の期限）、F013（運用後の復元確認の頻度）、F020（窓口の確定と応答の目標）は、案と暫定の扱いまでを記述した。確定には PO の判断が必要。
- F021 は、人が決めるまで外せない `_ASSUMPTION_` の印だけの指摘のため直していない。
- PO の確認事項（F007）: opd-index の「OPS が変更の実行を担う」は変えず、opr-index の暫定の手順では公開の適用操作を PO が行うと併記した。RACI の「公開・変更の適用」（PO=A、OPS=R）を正式にどうするかは PO が決める。
- PO の確認事項: 概要の表の「判断の時期」、「運用開始」の説明（移行期を終えて恒常運用へ切り替える時点）、opr-index・非機能要件から引いた暫定の扱いは案である。
- 進め方と型の適用: 章構成は既存の12章を保った。重複のため、各章の分担の言い直し、定期運用の末尾の文、概要の表の「判断者」「決まるまでの扱い」の列を削り、判断者は表の前の文、扱いは各章の記述にまとめた。復元成功の条件の案は、opr-index の「バックアップ確認・リストア手順」の完了条件の参照に置き換えた。sample は形式の参照だけに使い、値は転記していない。
- 対象外の文書の古い記述（本文は変えていない）: nfr-operations は nfr-availability を「未作成」とし、opd-monitoring の関連ドキュメントは opd-incident-response、opr-index、opr-routine-monitoring を「未作成」としている。いずれも今は存在する。
- 型の気づき: specdojo:opd-index-rulebook の「記述ガイド」と「本文要件」に、未承認の目標の案（非機能要件の提案値）を SLO・KPI の表へ載せる書き方と、未決事項の決定の分担を概要の1か所にまとめる指針がない。そのため、値が全て未決のままになるか、同じ分担を各章で繰り返しやすい。直し方の案: 「案は `_ASSUMPTION_` と出典の要件 ID を付けて載せ、承認前は判定しない」「全章に共通する分担は概要に一度だけ書く」を加える。
- 適用外の検証: `npm run validate:history-links`（変更は cli の opd-index.md だけで、plan・result・個票を変更していない。）
- 適用外の検証: `npm run validate:catalog`（docs/ja/projects/ 配下の成果物を変更していない。）

## 4. 進め方と型の適用

章構成は既存の12章を保ち、既存の対象成果物を基準に磨き込んだ。重複を避けるため、各章の分担の言い直しと定期運用の末尾の文を削り、概要の表の「判断者」「決まるまでの扱い」の列を削った。判断者は表の前の文に、扱いは各章の記述にまとめた。復元成功の条件の案は、`opr-index` の「バックアップ確認・リストア手順」の完了条件の参照に置き換えた。sample は形式の参照だけに使い、値は転記していない。指摘の照合では、正本として `opr-index`、`opd-monitoring`、`opd-incident-response`、`opd-access-management`、`nfr-availability`、`nfr-operations` を読んだ。値や境界の決定が要る指摘は、憶測で確定せず申し送りに残した。F021 は、人が決めるまで外せない `_ASSUMPTION_` の印だけの指摘のため直していない。
