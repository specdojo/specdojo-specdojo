---
specdojo:
  id: prj-0001:xer-t-full-docs-xj04-20261231t221529z-907452cc
  type: exec-result
  task_id: T-FULL-DOCS-XJ04
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-XJ04/20261231T221529Z-907452cc/plan.md
  started_at: "2026-12-31T22:15:45.971Z"
  completed_at: "2027-01-01T02:57:49.259Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/070-system-acceptance-criteria/sac-maintainability.md
---

# Edit Result

## 1. 実施内容

- 採点の指摘のうち F001〜F004・F006・F007 を `sac-maintainability.md` で解消した。
- F005（大きさの指標）は重複と正本の再掲を削ったが、sample 比の上限はまだ超える見込みである。文字数は再計測していない。
- F008（major、未解決の `_TODO_`・`_ASSUMPTION_`）は、判断が要る指摘として残した。
- 親 runner の検査では、適用対象の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` が成功した。対象文書への Prettier の確認も成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-maintainability.md`: 採点の指摘を直した。未決事項の判断時機の追記（F001）、脆弱性の場合の記録先の扱い（F002）、重複した記述の整理（F003・F004・F005）、仮置き中の判定と、違反・検査未完了時の扱いの明確化（F006・F007）が対象である。

## 3. 申し送り

- 判断が要る指摘 F008: 未解決の `_TODO_`・`_ASSUMPTION_` は、時間の基準の採否（`PO`）、切り分け・切り戻しの時刻を `issue` に書く手順の追加（`OPS`）、パッチの版を個票に書く決まり（`PM`）が決まるまで外せない。
- F005: 受入条件 6 件の必須の 4 要素を保つと sample（4 件）比 1.5 倍以内にするのは難しいと判断し、重複と再掲の削除にとどめた。文字数は再計測していない。
- F001: 決める時機は、本書だけにある GO / Not GO の論点（初期公開の判定前）と job の停止の論点（`SAC-MNT-05` の初回の判定前）に添えた。この時機は指摘に沿った追記であり、`PO` の確認を推奨する。
- `nfr-maintainability` の「関連ドキュメント導線」は `sac-maintainability` を「（未作成）」としたままである。対象外の文書なので直していない。
- 型の気づき 1: `specdojo:sac-rulebook` の「本文要件」と `specdojo:sac-sample` の「メモ / 将来課題」の表に、決める時機の列や記法がない。grade は時機の記載を求めるため、指摘が出やすい。案: 未決の表に「決める時機」を足す。
- 型の気づき 2: `specdojo:sac-sample` は受入条件が 4 件のため、条件が多い成果物は必須の要素を保つだけで大きさの指標の上限を超えやすい。案: 大きさの指標を受入条件 1 件あたりで比べるか、sac の上限を調整する。
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T02:54:06.102Z に再開

## 4. 進め方と型の適用

plan の fully-guided に沿い、grade の指摘を対象として既存の成果物を磨き込んだ。 - F001〜F004・F006・F007: 解消した。F001 では、GO / Not GO の論点に「初期公開の判定前」、job の停止の論点に「`SAC-MNT-05` の初回の判定前」という判断時機を添えた。この時機は指摘に沿った追記で、`PO` の確認が推奨される。 - F005: 受入条件 6 件の必須の 4 要素を保つと sample（4 件）比 1.5 倍以内にするのは難しいと判断し、重複と再掲の削除にとどめた。 - F008: 時間の基準の採否（`PO`）、切り分け・切り戻しの時刻を `issue` に書く手順の追加（`OPS`）、パッチの版を個票に書く決まり（`PM`）が決まるまで外せないため、残した。 提供された executor evidence には、rulebook・recipe・sample の読み込みと使い分けの詳細な記録はない。型の気づきは申し送りに記載されている。
