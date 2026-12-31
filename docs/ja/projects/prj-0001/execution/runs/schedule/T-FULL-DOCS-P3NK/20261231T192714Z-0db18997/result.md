---
specdojo:
  id: prj-0001:xer-t-full-docs-p3nk-20261231t192714z-0db18997
  type: exec-result
  task_id: T-FULL-DOCS-P3NK
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-P3NK/20261231T192714Z-0db18997/plan.md
  started_at: "2026-12-31T19:27:26.796Z"
  completed_at: "2026-12-31T19:38:02.091Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/090-operations/opd-incident-response.md
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/090-operations/opd-incident-response.md` の grade の指摘を直しました。major の指摘は F015 を除いて直し、F015 と一部の minor は判断が要る指摘として申し送ります。
- F006・F007・F011・F014: 実在する `opr-index` と `opr-incident-response` を「作成済」のリンクにし、`exec運用ガイド` の備考を「コマンドの正本」に改めました。
- F010・F013・F008: 「自動の retry はしない」という方針は変えず、実装に照らした暫定措置を追記しました。内容は、`exec resume --due` を流さない、`rtn-exec-cycle` を有効にしない、`--on-rate-limit wait` と見張りの `watch` を設定しない、の各点です。
- F001: `PO` が選ぶ 2 つの対応を追記しました。判断時期は未定です。
- F009: 回数の目安は `opr-index` の提案、止め方は `opr-incident-response` を参照する形にし、`_ASSUMPTION_` は残しました。
- 整形と runner の検査は、適用されたものがすべて `passed` でした。変更の種類により適用されない検査は `not_applicable` です。

## 2. 変更ファイル

- `cli:docs/ja/product/090-operations/opd-incident-response.md`: `opr-index` と `opr-incident-response` の状態を「作成済」のリンクに更新し、`exec運用ガイド` の備考を「コマンドの正本」に改めました。quota の自動再開について、方針と実装の差に対する暫定措置と `PO` が選ぶ 2 つの対応を追記しました。同じ原因で失敗が続く場合の回数の目安と止め方は、運用手順を参照する形にしました。

## 3. 申し送り

- 判断が要る指摘 F015: 「体制・責任分界」の `OPS` の担当と `PO` への引き上げ条件の `_ASSUMPTION_` は、`opd-index` の体制が未決のため残しました。`PO` の確定が必要です。
- 判断が要る指摘 F001・F008・F012: quota の自動再開の差を、実装の変更と方針（`scp-RET-002`）の改定のどちらで解消するか、いつまでに決めるか、公開・運用開始を留保する条件を `PO` が決める必要があります。実装を直す場合の案は、対象が `src/exec/limit.ts`、受入条件が「quota で止まった対象が `--due` と見張りの手当てで再開されない」です。
- 判断が要る指摘 F003・F004: quota の自動再開の差を追跡する登録簿の項目が本書で特定できていません。`OPS` が既存の項目（`PJR-0136` などが候補で、内容は未確認）を確かめるか起票し、本書に追跡先を記してください。
- 判断が要る指摘 F002・F005: 優先度・応答期限などを決める時期と契機、周知の条件・対象・手段は新しい決定になるため、直していません。`OPS` が案を整理し、`PO` が決めてください。
- ほかの文書の食い違い（本タスクでは変えていません）: `opr-incident-response` の「利用制限からの復旧」は `--due` でのまとめた再開を案内しており、本書の暫定措置（quota の対象がある間は `--due` を流さない）に合わせる直しが要ります。
- ほかの文書の古い記述（本タスクでは変えていません）: `opd-index` と `opr-index` は `opd-incident-response` などを「未作成」としています。`sysd-cross-cutting-policy` の `scp-RET-003` も `opr-incident-response` を未作成としています。
- 型の気づき: なし
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していません。）
- 適用外の検証: `specdojo catalog validate`（`docs/ja/projects/` 配下の成果物を変更していません。）

## 4. 進め方と型の適用

指摘を照合して直し、方針の意味を変えないと解けないものや新しい決定が要るものは直さず申し送りました。型の扱いは、recipe が `_MISSING_` のため、rulebook と既存の構成を基準にしました。指摘の照合のために、plan で宣言されていない `opr-index`、`opr-incident-response`、実装ソース、`rtn-exec-cycle` も読みました。quota の暫定措置の根拠は `src/exec/limit.ts`、`src/exec/run/agent.ts`、`src/exec/watch-remedy.ts`、`scp-RET-002` です。未解消の指摘の理由と次のアクションは次のとおりです。F015 は `opd-index` の体制が未決のため `_ASSUMPTION_` を残し、`PO` の確定が必要です。F001・F008・F012 は、実装の変更か方針の改定かの選択と判断時期を `PO` が決める必要があります。F003・F004 は、`OPS` による追跡先の確認か起票が必要です。F002・F005 は新しい決定になるため、`OPS` が案を整理して `PO` が決めます。
