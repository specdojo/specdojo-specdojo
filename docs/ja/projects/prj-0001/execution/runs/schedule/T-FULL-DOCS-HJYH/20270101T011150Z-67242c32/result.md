---
specdojo:
  id: prj-0001:xer-t-full-docs-hjyh-20270101t011150z-67242c32
  type: exec-result
  task_id: T-FULL-DOCS-HJYH
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-HJYH/20270101T011150Z-67242c32/plan.md
  started_at: "2027-01-01T01:12:08.733Z"
  completed_at: "2027-01-01T01:29:24.340Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-availability.md
---

# Edit Result

## 1. 実施内容

- `nfr-availability` の採点の指摘 F001〜F013 を修正した。F014（major、未解決の `_ASSUMPTION_` が残る）は、根拠となる決定がなく人の判断が要るため残した。
- RTO・RPO に暫定の合否条件と候補値を置き、目標値を決めて確認するまでの着手順を 4 段に分けた。候補値は確定した目標ではなく、`PO` の判断が要る。
- 既存の要件 ID・見出し・status は変えていない。
- 対象ファイルへの `prettier` と `markdownlint` は成功した。親 runner の検査では、適用対象の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` が成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-availability.md`: 採点の指摘 F001〜F013 に対応した。RTO・RPO の暫定の合否条件と候補値を置き、予備試験、目標値の決定、方式の具体化、確認試験の 4 段の順序を示した。未送信 commit の扱い、測定する環境の範囲、RTO の起点、記録先、関連文書への導線を補った。

## 3. 申し送り

- 判断が要る指摘 F014（major）: `_ASSUMPTION_` は、再開判断の担当、測定定義、暫定の合否条件、RTO・RPO の候補に残る。根拠となる決定がなく、外すと仮説を確定値に見せるため残した。次のアクション: 予備試験の記録を得て `PO` が承認した後に外す。
- `PO` の判断: RTO は案 A（24 時間以内）か案 B（48 時間以内）、未送信 commit・未コミット差分の RPO は案 A（最後の送信時点まで）か案 B（24 時間以内）を選ぶ。RTO の候補は `nfr-mnt-001`・`nfr-mnt-002` の仮の値（各 24 時間以内）から置いた案で、業務影響の実績に基づく値ではない。
- `PO` の確認: 従来の「暫定の合格値を設けない」を、F008・F009 に従い、時間の目標を含まない暫定の合否条件（`_ASSUMPTION_`）へ改めた。この条件を試験に使ってよいか確認する。
- 参照範囲の記録: F004・F005・F007・F010・F013 の事実確認のため、指摘が名指しする `nfr-operations`、`nfr-maintainability`、`opd-index`、`opd-monitoring`、`opd-incident-response`、`opr-index`、`opr-incident-response`、`cbt-contracts` を読み取りだけで参照した。F012 はプロジェクト登録簿の一覧の件名と概要を語句検索して確かめ、個票の本文は精査していない。
- ほかの文書の古い記述（本タスクでは未変更）: `nfr-index` の分冊一覧は `nfr-availability` などを未作成とし、`nfr-maintainability`・`nfr-reliability`・`nfr-operations` の導線も `nfr-availability` を未作成としている。各文書のタスクで作成済みの表記とリンクへ直す。
- 未作成の接続先: `sac-availability` と、`cbt-contracts` の `nfr-avl-001`〜`nfr-avl-003` の行はまだない。作成時に暫定の合否条件と登録簿の記録を接続する。
- 型の気づき: `nfr-availability-rulebook` の「可用性要件一覧」「未決事項」には、基準が未決の間の暫定の合否条件と、承認者が選ぶ候補値の置き場の決まりがない。今回は `nfr-availability` の「測定・検証方法」と「未決事項」に分けて置いた。直し方の案: rulebook の「未決事項」の記述ガイドに、候補・影響・決める順を書いてよいことと、暫定の合否条件は「測定・検証方法」に置くことを足す。
- 型の気づき: rulebook は初期仮説に `_ASSUMPTION_` を付けるよう求める一方、`vp-qe-config-validity` の採点は残った `_ASSUMPTION_` を major とするため、型どおりに書いた `draft` の文書が必ず指摘を受ける。直し方の案: `draft` で未決事項と対応する `_ASSUMPTION_` は major としない扱いを、採点の側で検討する。
- 適用外の検証: `npm run validate:catalog`（変更は cli リポジトリの docs/ja/product/ 配下だけで、docs/ja/projects/ 配下の成果物を変更していないため）

## 4. 進め方と型の適用

指摘のうち F001〜F013 は本文の修正で対応した。F014 は、`_ASSUMPTION_` を外すと仮説を確定値に見せることになるため、未解消として残した。次のアクションは、予備試験の記録を得て `PO` が承認した後に `_ASSUMPTION_` を外すことである。F008・F009 への対応では、従来の「暫定の合格値を設けない」という扱いを、時間の目標を含まない暫定の合否条件へ改めた。RTO の候補は `nfr-mnt-001`・`nfr-mnt-002` の仮の値から置いた案で、業務影響の実績には基づかない。事実確認では、指摘が名指しする文書を読み取りだけで参照した。参照した文書の一覧と、型の不足に関する気づきは、申し送りに記載のとおり。rulebook・recipe・sample の使い分けは、executor の報告に記録がない。
