---
specdojo:
  id: prj-0001:xer-t-full-docs-888g-20270101t041714z-f2667109
  type: exec-result
  task_id: T-FULL-DOCS-888G
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-888G/20270101T041714Z-f2667109/plan.md
  started_at: "2027-01-01T04:17:26.522Z"
  completed_at: "2027-01-01T04:20:51.604Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/070-system-acceptance-criteria/sac-availability.md
---

# Edit Result

## 1. 実施内容

- `sac-availability` の採点指摘のうち F001〜F012 を直しました。
- F013（major、未解決の `_ASSUMPTION_`）は `PO` の確定が要る「判断が要る指摘」として残しました。
- runner が実行した検査のうち、適用対象となった `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` はすべて成功しました。

## 2. 変更ファイル

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-availability.md`: 採点指摘 F001〜F012 に対応しました。概要には、対象者（利用者・貢献者）と、停止や記録の喪失を放置した場合の影響を加えています。`SAC-AVL-03` は一時の remote と作業ツリーで試験する形にし、`opr-index` の「復元演習」を複製元だけ替えて行うようにしました。外部受付の切替は、メモの表で「概要」の対象外を参照する記述にしています。ほかに F003、F004、F006、F007、F010〜F012 の指摘箇所を直しました。

## 3. 申し送り

- 判断が要る指摘（F013）: 「SAC-AVL-01」の前提の `_ASSUMPTION_`（算出の定義は可用性要件の案を使う）は、`PO` が `nfr-availability` の「測定・検証方法」を確定するまで外せない。確定後に要件を直し、本書の目印を外す。
- 「メモ / 将来課題」の `_TODO_`（`cbt-contracts` に `nfr-avl-*` の行がない）は現状も該当するため残した。`QE` が契約一覧に行を足す。
- 本タスクの範囲外: `nfr-availability` の「関連ドキュメント導線」は `sac-availability` を「未作成」としている。次にその文書を直すときにリンクへ替える。
- 型の気づき: `specdojo:sac-rulebook` の「メモ / 将来課題」と `specdojo:sac-recipe` は仮置きの明記を求めるが、`_ASSUMPTION_` の扱いを定めていない。そのため、承認待ちの仮置きを残すと採点で major（未解決の目印）になる。直し方の案: 承認待ちの仮置きは `_UNDECIDED_` として「メモ / 将来課題」に寄せると rulebook に書くか、採点側で承認待ちの目印を減点の対象から外す。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイル（個票・plan・result）を変更していない）
- 適用外の検証: `npx specdojo catalog validate --project prj-0001`（成果物の変更は cli リポジトリの `docs/ja/product/` 配下だけで、`docs/ja/projects/` 配下を変更していない）

## 4. 進め方と型の適用

参照した型は `sac-rulebook`、`sac-recipe`、`sac-sample` です。正本には `nfr-availability`、成功基準と受入条件の文書、プロジェクト概要を使いました。F003 と F005 の事実確認のため、指摘が挙げる `sac-reliability`、`sac-operations`、`opr-index`、`opr-incident-response` の該当箇所も読みました。 F013 は未解消です。算出の定義は可用性要件の案を使う仮置きで、`PO` が `nfr-availability` の「測定・検証方法」を確定するまで `_ASSUMPTION_` を外せません。次のアクションは、`PO` の確定後に要件を直し、本書の目印を外すことです。 整形は対象文書に `prettier` を実行して行いました。
