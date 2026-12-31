---
specdojo:
  id: prj-0001:xer-t-full-docs-mpm7-20261231t222925z-db31f533
  type: exec-result
  task_id: T-FULL-DOCS-MPM7
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-MPM7/20261231T222925Z-db31f533/plan.md
  started_at: "2026-12-31T22:29:43.710Z"
  completed_at: "2026-12-31T22:35:15.406Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/br-agent-config-safety-boundary.md
---

# Edit Result

## 1. 実施内容

- ビジネスルール「agent構成の権限・安全境界」の採点の指摘のうち、major の F001・F003・F005・F007 と minor の F004・F006 を直した。note の F002（大きさの指標）は対応していない。
- 判定の適用単位を定めた。`R-01` はパスごと、`R-02`・`R-03` は残る案全体、`R-04`・`R-05` はパスごとに適用し、保護対象のパスは task の反映に渡さない。出力の表もこれに合わせた。
- 判定例 13 と判定例の共通前提を追加し、例 4 の前提を明確にした。
- 親 runner の検査は、適用された `lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2`・`validate:schema` がすべて passed だった。そのほかの検査は、変更の種類により非適用だった。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/br-agent-config-safety-boundary.md`: 対象が混ざる構成案の判定の単位と集約を定め（`R-01` はパスごと、`R-02`・`R-03` は残る案全体、`R-04`・`R-05` はパスごと。保護対象のパスは task の反映に渡さない）、出力の表を合わせた。判定例の共通前提と判定例 13 を追加し、例 4 の前提を明確にした。

## 3. 申し送り

- 判断が要る指摘（DC-002・PO）: 緊急権限の例外を本ルールで扱うか、V-01〜V-07 に当たらないが守りを弱める変更を禁止に含めるかは、決まりの意味を変えるため未決のまま残した。ARC と PO の判断が要る。承認者のロールも未決（PO）。
- 確認してほしい点: 対象が混ざる構成案の扱いは、既存の R-01 の「その対象を扱う領域へ回す」、BPS の E-01・E-02（案全体を確定しない・承認へ進めない）、保護対象を agent が書けないという定義に沿って定めた。承認の際に ARC と PO が確かめる。
- 型の気づき: specdojo:br-recipe の「深掘り手順」。1 件の入力が複数の対象（ファイルなど）を含むときの判定の単位と集約を問う手順がなく、今回その定義が漏れて major の指摘になった。直し方の案: 「1 件の入力に区分の違う対象が混ざる例を置き、対象ごとに判定するか全体で一つにするかを決める」という問いを追加する。

## 4. 進め方と型の適用

参照したのは、`br-rulebook`・`br-recipe`・`br-sample`、`depends_on` の BPS（`bps-config-change-proposal-approval`）、本文が正本として指す構成変更の BPS と `sysd-execution-security`、整合の確認に使った下流の `bac-agent-config-operation`、grade の記録と `done_criteria` の判定である。対象が混ざる構成案の扱いは、既存の `R-01` の「その対象を扱う領域へ回す」、BPS の E-01・E-02（案全体を確定しない・承認へ進めない）、保護対象を agent が書けないという定義に沿って定めた。大きさの指標に関する note の F002 は対応していない。決まりの意味を変える論点（緊急権限の例外、守りを弱める変更の扱い、承認者のロール）は未決のまま残した。
