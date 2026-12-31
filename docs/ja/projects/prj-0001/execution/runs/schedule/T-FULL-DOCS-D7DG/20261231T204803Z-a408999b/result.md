---
specdojo:
  id: prj-0001:xer-t-full-docs-d7dg-20261231t204803z-a408999b
  type: exec-result
  task_id: T-FULL-DOCS-D7DG
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-D7DG/20261231T204803Z-a408999b/plan.md
  started_at: "2026-12-31T20:48:21.046Z"
  completed_at: "2026-12-31T23:45:43.232Z"
  agent: terra-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/bes-derived-content-requested.md
---

# Edit Result

## 1. 実施内容

- 派生生成要求の業務イベント仕様を下書きし、発生条件やタイミング、要求時点の事実データを整理しました。未決事項と利用上の制限も明記しています。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/bes-derived-content-requested.md`: 派生成果物の生成要求について、イベントの発生条件・タイミング・業務上の事実データを記述し、未決事項と利用時の制限を明記しました。

## 3. 申し送り

- 参照した型は specdojo:bes-rulebook、specdojo:bes-recipe、specdojo:bes-sample、specdojo:bes-template。文脈は bes-index と prj-0001:prj-overview。外部調査や提案値の選定は委任されておらず、行っていない。
- 正本の更新から要求が出される境界、系統が重なる場合と一括要求の発生単位、相関情報、および事実データとデータモデル・schema の対応は未決。BA が業務担当者との確認と照合担当の決定を進める。
- bes-index の個別仕様表には未作成と記載が残る。対象範囲外のため、後続で双方向参照と一覧の照合を更新する。
- 型の気づき: なし。対象内に `_CONTEXT_` の指示はなかった。

## 4. 進め方と型の適用

rulebook、recipe、sample、template を参照し、bes-index と prj-0001:prj-overview の文脈に沿って派生生成要求のイベント仕様を下書きしました。外部調査や提案値の選定は行わず、根拠が不足する発生境界、要求単位、相関情報、データモデルとの対応は未決事項として次の確認を示しました。
