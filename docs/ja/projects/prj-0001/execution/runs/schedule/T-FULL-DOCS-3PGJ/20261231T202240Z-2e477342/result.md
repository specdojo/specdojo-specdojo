---
specdojo:
  id: prj-0001:xer-t-full-docs-3pgj-20261231t202240z-2e477342
  type: exec-result
  task_id: T-FULL-DOCS-3PGJ
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-3PGJ/20261231T202240Z-2e477342/plan.md
  started_at: "2026-12-31T20:22:53.519Z"
  completed_at: "2026-12-31T20:33:33.252Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/070-system-acceptance-criteria/sac-security-safety.md
---

# Edit Result

## 1. 実施内容

- `sac-security-safety.md`（システム受入条件: 機密性・安全性）の採点の指摘を直した。executor の報告では、major の F003・F012・F013・F014 は `SAC-SEC-08` の合否基準を provider を問わない形にして解消した。
- minor の F004・F006（`SAC-SEC-17`）は、例外の範囲の判断が要るため直していない。F010（分量）は一部の削減にとどまる。
- executor の報告の完了状態は complete。runner の検証は、適用されたものがすべて passed で、ほかは変更の種類により `not_applicable` だった。

## 2. 変更ファイル

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-security-safety.md`: `SAC-SEC-08` の合否基準を provider を問わない形にした。言い直しと経緯を削った。`cbt-contracts` を「未作成」とする記述と暫定の観測先（確認群 V1・V3・V4）を外し、リンクに替えた。「メモ / 将来課題」には、`nfr-sec-ex-001` の失効日を `_UNDECIDED_` として、影響する受入条件（`SAC-SEC-04`）・決め方・当面の扱いとともに示した。

## 3. 申し送り

- 分量の指摘（F010）は一部の対応にとどまる。大きさの指標の上限を超えた状態が残るため、次の採点で再び指摘される可能性がある。
- 判断が要る指摘（F004・F006、SAC-SEC-17）: 要件 `nfr-sec-017` は停止の機構・対象・理由を標準エラーと result の申し送りに残すと定め、例外の記録先の表に `G-01`・`G-09` はない。仕様 `sf-execution-guard` の「止めたときの表示と記録」は、`G-01` を機構名なし・result なし、`G-09` を機構名なしと定める。`G-01` を停止の対象に含めるか、両者の記録の扱いをどうするかは例外の範囲の判断になるため、直していない。案: 要件の表に `G-01`（標準エラーだけ）と `G-09`（先に止めた `G-04`・`G-05` の記録で足りる）の扱いを足し、SAC はそれを参照する。
- F010（分量）: 言い直しと経緯は削ったが、sample 比の上限（1.5 倍）には届かない。要件 18 件に 1 対 1 で対応する受入条件と章構成を保つため、これ以上は削っていない。
- 進め方と型の適用: 章構成は既存の本文を基準にし、sample は形式の参照だけに使った。`cbt-contracts` が実在することを確かめ、本書の「未作成」の記述と暫定の観測先（確認群 V1・V3・V4）を外してリンクに替えた（F015・F016・F018 に対応）。事実の確認のため、宣言外の `cbt-contracts`・`cbt-policy`・`sf-execution-guard`・`sysd-execution-security` を読み取りだけで参照した。
- 型の気づき: `specdojo:sac-rulebook`「記述ガイド」の受入条件は「代表パターンを 2〜8 件程度」とし、大きさの指標は 4 件の `specdojo:sac-sample` を基準にする。要件と受入条件を 1 対 1 で対応させる本書（18 件）では、指摘が解けない。案: 要件と 1 対 1 で対応させる場合は件数の目安の対象外とするか、条件の表にまとめる形式を rulebook に足し、大きさの指標は条件 1 件あたりで比べる。
- 適用外の検証: `npm run validate:history-links`（履歴蓄積ファイルを変更していない）
- 適用外の検証: `specdojo catalog validate`（変更は cli の product 文書だけで、docs/ja/projects/ 配下を変更していない）

## 4. 進め方と型の適用

章構成は既存の本文を基準にし、sample は形式の参照だけに使った。`cbt-contracts` が実在することを確かめ、「未作成」の記述と暫定の観測先を外してリンクに替えた（F015・F016・F018 に対応）。事実の確認のため、plan で宣言されていない `cbt-contracts`・`cbt-policy`・`sf-execution-guard`・`sysd-execution-security` を読み取りだけで参照した。これは plan の参照範囲の定めを超える参照である。F004・F006 は、要件 `nfr-sec-017` と仕様 `sf-execution-guard` で `G-01`・`G-09` の記録の扱いが合わず、例外の範囲の判断になるため直していない。F010 は、要件 18 件に 1 対 1 で対応する受入条件と章構成を保つため、言い直しと経緯の削減にとどめた。型の気づきは、executor の申し送りに記載がある（`specdojo:sac-rulebook` の件数の目安と大きさの指標）。
