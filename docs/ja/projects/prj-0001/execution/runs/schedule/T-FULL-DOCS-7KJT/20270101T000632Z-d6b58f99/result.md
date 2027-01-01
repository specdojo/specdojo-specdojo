---
specdojo:
  id: prj-0001:xer-t-full-docs-7kjt-20270101t000632z-d6b58f99
  type: exec-result
  task_id: T-FULL-DOCS-7KJT
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-7KJT/20270101T000632Z-d6b58f99/plan.md
  started_at: "2027-01-01T00:06:45.837Z"
  completed_at: "2027-01-01T02:58:35.216Z"
  agent: carbon-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/070-system-acceptance-criteria/sac-availability.md
---

# Edit Result

## 1. 実施内容

- 可用性のシステム受入条件 `sac-availability` を下書きした（`status` は `draft`）。
- `nfr-avl-001`〜`nfr-avl-003` に対応する `SAC-AVL-01`〜`SAC-AVL-03` を定義した。稼働率・RTO・RPO の値は未決のため合否に使わず、未判定と明示した。
- 対象成果物は executor が `prettier` で整形した。親 runner の検査は、適用対象の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` がすべて passed で、残りは変更種別により非適用だった。

## 2. 変更ファイル

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-availability.md`: 可用性のシステム受入条件を下書きした。作業が中断しても停止を測れる形で記録し、リポジトリ内の正本から再開して失った範囲を特定できることを判定する条件 `SAC-AVL-01`〜`SAC-AVL-03` を定義した。稼働率・RTO・RPO の数値目標は未決として、未決事項と判断者を記した。

## 3. 申し送り

- 進め方と型の適用: draft。骨組みは `specdojo:sac-template`、構成は `specdojo:sac-rulebook` と `specdojo:sac-recipe` に従い、`specdojo:sac-sample` は形式と粒度の参考にした。業務内容や値は転記していない。
- 根拠: `nfr-availability`（適用範囲、要件一覧、測定・検証方法）、`prj-0001:prj-success-criteria-and-acceptance-criteria` の `AC-04`、`opr-index` の復元手順、`opr-incident-response` の再開手順。隣接の `sac-operations` と `sac-maintainability` で責務の境界を確認した。
- 提案値は追加していない。外部調査はしておらず、対象文書内の `_CONTEXT_:` 指示もなかった。稼働率の算出定義は `nfr-availability` の案を `_ASSUMPTION_` として使った。
- 未決（決める役割は PO）: 月間稼働率の適用と目標値、RTO・RPO、数値目標が未判定のまま可用性を受け入れてよいか、本書を GO / Not GO の条件にするか、外部受付の開始時期と回収規則。
- 次のアクション（QE）: 契約一覧 `cbt-contracts` に `nfr-avl-001`〜`nfr-avl-003` の行を足す。
- 次のアクション: `nfr-availability` の「関連ドキュメント導線」と `nfr-index` に残る「未作成」の記述を、本書の取り込み後に見直す（本タスクの対象外のため変更していない）。
- 型の気づき: `specdojo:sac-rulebook` の「本文要件」と `specdojo:sac-recipe` の「全体の作成手順」の 5。根拠の NFR の閾値がすべて未決だと、当面判定しない項目を対象外にする決まりに従うと受入条件が 0 件になる。直し方の案: 閾値が未決でも判定できる成立条件（記録、測定可能性、再開の成立）を受入条件に置き、数値は未判定と併記する書き方を認める。
- 適用外の検証: `specdojo catalog validate`（executor の変更は cli リポジトリの成果物 1 件だけで、docs/ja/projects/ 配下の変更がない）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T02:54:14.100Z に再開

## 4. 進め方と型の適用

`draft` の進め方で作成した。骨組みは `specdojo:sac-template`、構成は `specdojo:sac-rulebook` と `specdojo:sac-recipe` に従い、`specdojo:sac-sample` は形式と粒度の参考にとどめた（業務内容や値は転記していない）。根拠は `nfr-availability`（適用範囲、要件一覧、測定・検証方法）、`prj-0001:prj-success-criteria-and-acceptance-criteria` の `AC-04`、`opr-index` の復元手順、`opr-incident-response` の再開手順で、隣接の `sac-operations` と `sac-maintainability` で責務の境界を確認した。提案値は追加しておらず、外部調査もしていない。対象文書内の `_CONTEXT_:` 指示はなかった。稼働率の算出定義は `nfr-availability` の案を `_ASSUMPTION_` として使った。未決事項（決める役割は PO）は、月間稼働率の適用と目標値、RTO・RPO、数値目標が未判定のまま可用性を受け入れてよいか、本書を GO / Not GO の条件にするか、外部受付の開始時期と回収規則である。
