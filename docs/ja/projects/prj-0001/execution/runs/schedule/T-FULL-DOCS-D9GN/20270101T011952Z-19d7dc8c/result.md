---
specdojo:
  id: prj-0001:xer-t-full-docs-d9gn-20270101t011952z-19d7dc8c
  type: exec-result
  task_id: T-FULL-DOCS-D9GN
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-D9GN/20270101T011952Z-19d7dc8c/plan.md
  started_at: "2027-01-01T01:20:08.167Z"
  completed_at: "2027-01-01T01:25:10.355Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/bes-derived-content-requested.md
---

# Edit Result

## 1. 実施内容

- `bes-derived-content-requested` の採点指摘を直した。F001・F002・F003・F005・F009・F011 は本文で対応した。
- F004・F007・F008・F010 は裏付けのある範囲だけ対応し、残りは判断が要る指摘として申し送った。F006 は別文書の修正が必要なため直していない。
- 整形確認（prettier）は差分なしで成功した。runner が実行した適用対象の検査も成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/bes-derived-content-requested.md`: 対象範囲の確認者・時期・根拠・完了条件を追記した。回数と対応を確定する範囲を限定し、別々に要求した場合の例と、一括要求を未判定とする行を加えた。照合する後続仕様を示し、事実データの「必要になる条件」を「すべての要求」に直し、重複する一括要求の記述を削った。

## 3. 申し送り

- 進め方と型の適用（F001・F002）: 正本と派生成果物の対象範囲について、確認者（BA と業務担当者）、時期（イベント処理・メッセージ設計への引き渡し前）、根拠（派生生成の BPS 3 件）、完了条件を追記した。
- 進め方と型の適用（F005・F010）: 回数と対応を確定する範囲を、一つの生成対象を指定し、他の系統の要求と重ならない要求に限定した。別々の生成対象を別々に要求した例と、一括要求は未判定とする行を追加した。
- 進め方と型の適用（F003・F009）: 確定後と変更時に照合する後続仕様として `bps-derived-project-scoped`・`bps-derived-document-wide`・`bps-derived-standalone` を示した。存在は ID の検索で確かめた。本文は宣言された参照範囲外のため読んでいない。
- 進め方と型の適用（F011・簡潔化）: 事実データの「必要になる条件」を「すべての要求」に直した。根拠は、一覧がこれらを条件の区別なくイベントの事実データに挙げていること。回数の未決は「発生条件」にまとめ、「いつ」の重複した一括要求の記述を削った。
- 判断が要る指摘（F005・F010）: 両系統が重なった場合の発生回数、一括要求の単位、更新から要求が出される境界。BA と業務担当者が確認し、本書と `bes-index` の未決事項へ反映する。
- 判断が要る指摘（F007・F008）: データモデル・schema の照合先と担当が未特定で、重なりと一括要求の相関情報と単位も未決。`bes-index` の未決事項に従い、BA が担当を決めて PJR に起票する。
- F004: 本文は `bes-index` が示す PJR-RHY2 を参照した。境界・重なり・一括要求の専用の登録項目があるかは、参照範囲外のため確かめていない。無ければ起票し、本書の参照を差し替える。
- F006: `bes-index` の「個別仕様への詳細化」は本書を「未作成」としている。同表の行と直下の注記を、本書への wikilink と双方向参照を設定した記述に更新する。ほかの文書の本文は変えない指示のため未対応。
- 型の気づき: なし

## 4. 進め方と型の適用

指摘ごとの対応、範囲を限定した判断、記述の整理の根拠、判断が要る指摘と型の気づきは、申し送りに記載した executor の記録のとおりである。F003・F009 で示した後続仕様（`bps-derived-project-scoped` ほか 2 件）は、ID の検索で存在を確かめたのみで、本文は宣言された参照範囲外のため読んでいない。
