---
specdojo:
  id: prj-0001:xer-t-full-docs-hk7r-20261231t205647z-110fc9d2
  type: exec-result
  task_id: T-FULL-DOCS-HK7R
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-HK7R/20261231T205647Z-110fc9d2/plan.md
  started_at: "2026-12-31T20:57:00.606Z"
  completed_at: "2026-12-31T21:01:03.606Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/br-deprecation-route-selection.md
---

# Edit Result

## 1. 実施内容

- `br-deprecation-route-selection` を draft で新規作成した。対象文書の扱いを、経路A（ID を変えない呼び方・置き場所の変更）、経路B（新 ID への切替）、後継のない廃止、同一文書の改訂、判定保留に分ける判定ルールを記述し、入力・出力・例外・判定例・未決事項も含めた。
- カタログの `overview` は経路A と経路B の選択を定めているが、`bps-deprecation-process` は後継のない廃止か置換かの判断も求めているため、本文は両方を扱った。
- runner の検証では `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` が通過した。その他の検査は変更の種類により非適用である。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/br-deprecation-route-selection.md`: 非推奨化の経路選択ルールを draft で新規作成した。経路A、経路B、後継のない廃止、同一文書の改訂、判定保留を判定する規則と、入力、出力、例外、判定例、未決事項を記述した。

## 3. 申し送り

- 本ルールの承認の条件は、「入力」の `_ASSUMPTION_` を PO が確認し、未決事項の表の扱いを決めるか、保留のまま運用すると合意することである（作成した本文の記述による）。
- 進め方と型の適用: br の rulebook・recipe・sample・template に沿って作成した。根拠は `bps-deprecation-process`、ID・ファイル命名標準の「IDの変更・置換ルール」、ドキュメントメタ情報標準の「文書の改訂・廃止とライフサイクル変更管理」、`stsd-deliverable` の `T-03`〜`T-05`、`cdfd-deprecation`。外部調査と値の選定はなく、`_CONTEXT_` の指示もなかった。
- 食い違い: カタログの `overview` は経路A と経路B の選択を定めるが、`bps-deprecation-process` は扱いの判断規則に「後継のない廃止か置換か」を求める。本文は両方を含めた。カタログの `overview` の見直しを PO・BA が判断する。
- 追従（対象外のため未編集）: `bps-deprecation-process` は本 BR を未作成として扱っている（入力の表、根拠参照の段落、検証・受入観点の「BR 未作成期間」、未決事項）。BR の確定に合わせて `[[br-deprecation-route-selection]]` への参照と規則 ID の記録へ更新する。
- 未決（PO・PM）: `draft` の文書を後継なしで終える扱い（`E-07`）。
- 未決（PO・ARC）: 別の役割を持つ既存文書へ吸収する場合の扱い（`E-06`）。標準の経路B は新しい ID を前提にしている。
- 未決（PO）: 内容の改訂と再定義を分ける基準。あわせて、一部を切り出して旧 ID を残す場合を「内容の改訂」とする `_ASSUMPTION_` の確認。
- 型の気づき: なし

## 4. 進め方と型の適用

draft の進め方で、br の rulebook・recipe・sample・template に沿って作成した。根拠は `bps-deprecation-process`、ID・ファイル命名標準の「IDの変更・置換ルール」、ドキュメントメタ情報標準の「文書の改訂・廃止とライフサイクル変更管理」、`stsd-deliverable` の `T-03` から `T-05`、`cdfd-deprecation` である。外部調査と値の選定は行っておらず、`_CONTEXT_` の指示もなかった。未決事項は、`draft` の文書を後継なしで終える扱い、別の役割を持つ既存文書へ吸収する場合の扱い、内容の改訂と再定義を分ける基準である。
