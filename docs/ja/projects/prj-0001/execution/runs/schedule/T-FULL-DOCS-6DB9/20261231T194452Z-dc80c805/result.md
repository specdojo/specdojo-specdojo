---
specdojo:
  id: prj-0001:xer-t-full-docs-6db9-20261231t194452z-dc80c805
  type: exec-result
  task_id: T-FULL-DOCS-6DB9
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-6DB9/20261231T194452Z-dc80c805/plan.md
  started_at: "2026-12-31T19:45:06.648Z"
  completed_at: "2027-01-01T02:45:39.613Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/010-business-specs/020-data-model/bdd-report-record.yaml
---

# Edit Result

## 1. 実施内容

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-report-record.yaml` について、採点の指摘 F001〜F004 を直した。
- F002・F003（週次以外の進捗報告で初回の `period_start` を何から決めるか）と F004（`ended_at` と `started_at` が同じ時刻の記録を受け入れるか）には、判断が要る点が残る。
- F005（major）は BA の判断が要るため解消していない。前の試行が根拠の記録なしに消した `_ASSUMPTION_` は元に戻し、判断事項として申し送る。
- executor の schema 検査と prettier 検査は成功した。runner が実行した検査のうち適用対象のものも成功し、そのほかは変更の種類により非適用だった。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-report-record.yaml`: 採点の指摘 F001〜F004 への対応を加えた。公開範囲、タイムゾーン、個票の行の一意性、週次以外の初回の開始日は未起票であり、本文に起票のタイミングを案として書いた。週次以外の初回の開始日には `_UNDECIDED_` を残した。F005 の `_ASSUMPTION_` は残している。

## 3. 申し送り

- 判断が要る指摘 F005（major、BA）: 「1 件の進捗報告に同じ個票は 1 行だけとし、進捗報告 ID と個票 ID で識別する」を確定するか決める。`pr-rulebook` と `bds-progress-report` にこの定めは無い。確定するなら `risk_issue_item` の `_ASSUMPTION_:` と確認の注記を外す（決まりの正本を `pr-rulebook` の「リスク・課題」にも置く案）。前の試行はこの目印を根拠の記録なしに消していたため、今回戻した。
- 判断が要る指摘 F002・F003 の残り: 週次以外の進捗報告で、初回の `period_start` を何から決めるかに定めが無い（`_UNDECIDED_` を残した）。コミュニケーション計画の報告周期の開始日を使う案。
- 判断が要る指摘 F004 の残り（ARC・QE）: `ended_at` と `started_at` が同じ時刻の会議記録を受け入れるか。
- F001: 公開範囲、タイムゾーン、個票の行の一意性、週次以外の初回の開始日は未起票。本文に起票のタイミングを案として書いた。起票の要否とタイミングを確認する。
- 表示ページ `generated/bdd-report-record.md`（cli）は生成物のため直していない。close の前に yaml-pages で作り直す。
- 型の気づき: `specdojo:pr-rulebook` の「報告期間」と「リスク・課題」。前回の報告が無い初回の開始日と、同じ個票を 2 行以上書けるかの定めが無く、データ辞書の制約を確定できなかった。両方の決まりを各節に 1 文ずつ足す案。
- 型の気づき: `specdojo:mm-rulebook`。会議の開始日時と終了日時の前後関係と、タイムゾーンの書き方の定めが無い。日時の記述ガイドに足す案。
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T02:43:18.645Z に再開

## 4. 進め方と型の適用

指摘の記録から plan に展開された F001〜F005 を対象にした。決まりの意味を変えないと解けない点は、plan の指示に従って直さず、判断事項として申し送った。F005 では、1 件の進捗報告に同じ個票は 1 行だけとする定めが `pr-rulebook` と `bds-progress-report` に無いため、`_ASSUMPTION_` を確定させなかった。型は変更せず、`specdojo:pr-rulebook` と `specdojo:mm-rulebook` への気づきを申し送りに残した。表示ページ `generated/bdd-report-record.md`（cli）は生成物のため直していない。
