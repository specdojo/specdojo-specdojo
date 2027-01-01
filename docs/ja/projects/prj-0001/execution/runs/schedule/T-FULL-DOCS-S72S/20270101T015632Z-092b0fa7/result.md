---
specdojo:
  id: prj-0001:xer-t-full-docs-s72s-20270101t015632z-092b0fa7
  type: exec-result
  task_id: T-FULL-DOCS-S72S
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-S72S/20270101T015632Z-092b0fa7/plan.md
  started_at: "2027-01-01T01:56:49.544Z"
  completed_at: "2027-01-01T02:10:22.866Z"
  agent: sonnet-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/070-system-acceptance-criteria/sac-usability.md
---

# Edit Result

## 1. 実施内容

- `sac-usability` の採点の指摘に対応した。F001・F004・F005（うち F005 は major）は、合格に必要な受入条件 ID（`SAC-USB-01`・`SAC-USB-02`・`SAC-USB-04`・`SAC-USB-05`・`SAC-USB-06`）を列挙し、変更時の再判定と分けて記述した。
- F002 は、未決事項の表に「決める時機」の列を追加して対応した。
- F003 は誤った指摘と判断し、修正していない。`nfr-usability` の関連ドキュメント導線は現在 `[[sac-usability]]` へのリンクで、「未作成」の記述はない。
- F006 と F007（F007 は major）は、判断が要る指摘として修正せず申し送る。
- runner の検査では、適用対象の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` が通った。executor が実行した対象ファイルの `prettier --check` も通った。

## 2. 変更ファイル

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-usability.md`: 合格に必要な受入条件 ID を列挙し、変更時の再判定と分けて記述した（F001・F004・F005）。未決事項の表に「決める時機」の列を追加した（F002）。

## 3. 申し送り

- 判断が要る指摘 F006: `prj-0001:prj-success-criteria-and-acceptance-criteria` の「例外条件と未解決事項」は作業時間の上限が決まるまで代表試行を始めないとするが、`nfr-usability` の `nfr-usb-004` と sac-usability の SAC-USB-04 は上限が決まるまで時間を記録して合否を判定しないとする。指摘どおり未承認でも試行できると書くと成功基準と食い違うため修正していない。PO・PM がどちらに合わせるかを決め、根拠側を直してから SAC-USB-04 の前提・期待結果・未決事項をそろえる。
- 判断が要る指摘 F007: `nfr-usb-001`・`nfr-usb-002` の仮の基準は PO 未承認のため `_ASSUMPTION_` を残した。PO の承認後に根拠要件を直し、SAC-USB-01・02 に反映して目印を外す。
- F002 で足した時機のうち、`--force` の確認（SAC-USB-06 の判定の前）、GO の条件にするか（GO / Not GO の判断の前）、契約一覧の行（最初の判定を記録する前）は、根拠文書に明記がなく判定の順序から置いた。QE・PO が確認する。
- 型の気づき: `specdojo:sac-template` と `specdojo:sac-rulebook` の「メモ / 将来課題」は、論点・影響する受入条件・当面の扱いだけを求め、決める時機がないため、PM の計画可能性の観点で指摘になる。直し方の案は、template の表に「決める時機」の列を足し、rulebook と sample にも反映する。

## 4. 進め方と型の適用

参照したのは、plan の rulebook・recipe・sample、`depends_on` の 2 文書、`prj-overview`、grade result である。template は読んでいない。 指摘ごとの扱いは次のとおり。 - F001・F002・F004・F005: 対象成果物を修正した。 - F003: 指摘が現状の `nfr-usability` と合わないため、修正していない。 - F006: 未解消。指摘どおりに未承認でも試行できると書くと、成功基準と受入条件の文書（作業時間の上限が決まるまで代表試行を始めない）と食い違う。次のアクションは、PO・PM がどちらに合わせるかを決め、根拠側を直してから `SAC-USB-04` の前提・期待結果・未決事項をそろえることである。 - F007: 未解消。`nfr-usb-001`・`nfr-usb-002` の仮の基準が PO 未承認のため、`_ASSUMPTION_` を残した。次のアクションは、PO の承認後に根拠要件を直し、`SAC-USB-01`・`SAC-USB-02` に反映して目印を外すことである。
