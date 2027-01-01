---
specdojo:
  id: prj-0001:xer-t-full-docs-mxs2-20270101t002652z-57a67996
  type: exec-result
  task_id: T-FULL-DOCS-MXS2
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-MXS2/20270101T002652Z-57a67996/plan.md
  started_at: "2027-01-01T00:27:16.021Z"
  completed_at: "2027-01-01T02:59:22.837Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-deprecation.md
---

# Edit Result

## 1. 実施内容

- `bac-deprecation.md`（業務受入条件: 非推奨化・保管）の採点指摘を反映した。major の F005 と、minor の F002・F003・F004・F006・F007・F009・F010・F011・F012・F013 を解消した。
- F008（分量超過）は一部対応にとどまる。F001（依存の宣言）はカタログが変更対象外のため未対応で、申し送りとした。
- runner の検査のうち適用されたもの（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）はすべて成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-deprecation.md`: 採点指摘を反映して本文を改訂した。major の F005（実装が保管文書を除外する範囲の記述）と、minor の F002・F003・F004・F006・F007・F009・F010・F011・F012・F013 に対応した。F008 への対応として、冒頭の要約文と重複する分担・説明を削った。

## 3. 申し送り

- F001（未対応）: rulebook は `based_on` をカタログの `depends_on` の範囲に合わせるよう求めるが、カタログは対象外のため変えていない。案: `dct-business-acceptance-criteria.yaml` の `bac-deprecation` の `depends_on` と、対象文書の `based_on` の両方に `br-deprecation-route-selection` と `cdfd-deprecation` を同時に追加する。
- F008（一部対応）: 冒頭の要約文と重複する分担・説明を削ったが、F003・F005・F009・F011 への対応で記述が増えたため、sample の 1.5 倍を超えたままの見込み。必要なシナリオと判定表は削っていない。
- 判断が要る点: 現行文書の探索のうち `catalog plan` の判断材料以外を何で確認するかは BPS に定めがない。対象文書では未決事項にして当該範囲の受入を保留した（PO・ARC が判断）。
- 起票候補（未起票）: 別リポジトリの文書の保管の手順と記録、および現行文書の探索から外れることの確認方法の 2 件。
- 型の気づき: なし
- 適用外の検証: `specdojo catalog validate`（executor の成果物の変更は docs/ja/projects/ に及ばない。）
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T02:54:07.806Z に再開

## 4. 進め方と型の適用

executor の報告によると、plan に展開された grade の指摘に沿って既存の成果物を磨き込んだ。F008 では、冒頭の要約文と重複する分担・説明を削り、必要なシナリオと判定表は残した。一方で F003・F005・F009・F011 への対応により記述が増えたため、sample の 1.5 倍を超えたままの見込みである。F001 は、rulebook が `based_on` をカタログの `depends_on` の範囲に合わせるよう求めるが、カタログは対象外のため変更を見送った。現行文書の探索から外れることのうち、`catalog plan` の判断材料以外を何で確認するかは BPS に定めがない。この点は対象文書で未決事項とし、当該範囲の受入を保留した。rulebook / recipe / sample の個別の使い分けは、executor evidence に記載がない。
