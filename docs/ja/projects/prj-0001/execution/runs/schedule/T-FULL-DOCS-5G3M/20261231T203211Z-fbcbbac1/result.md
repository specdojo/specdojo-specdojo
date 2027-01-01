---
specdojo:
  id: prj-0001:xer-t-full-docs-5g3m-20261231t203211z-fbcbbac1
  type: exec-result
  task_id: T-FULL-DOCS-5G3M
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-5G3M/20261231T203211Z-fbcbbac1/plan.md
  started_at: "2026-12-31T20:32:27.182Z"
  completed_at: "2027-01-01T03:08:53.108Z"
  agent: carbon-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-reporting.md
---

# Edit Result

## 1. 実施内容

- 業務受入条件（報告）の下書き `bac-reporting.md` を新規作成した。対象は、進捗の集計と停滞の検知から報告の確定・記録まで、および会議を実施した場合の議事録作成まで。
- 本文には BAC-01〜BAC-06、システムの支えと人が担う部分の表、未決事項の表を載せた。
- frontmatter の `status` は `draft` のままとした。受入の試行はしていないため、この文書の作成は受入合格の実績ではない。
- 整形の確認は差分なしだった。runner が実行した Markdown、frontmatter、Mermaid、D2、スキーマの適用対象の検査は成功した。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-reporting.md`: 業務受入条件（報告）の下書きを新規作成した。受入条件 BAC-01〜BAC-06、システムの支えと人が担う部分の表、未決事項の表を載せた。`status` は `draft`。

## 3. 申し送り

- 進め方と型の適用: `specdojo:bac-rulebook`、`specdojo:bac-recipe`、`specdojo:bac-sample`、`specdojo:bac-template` に沿って下書きした。根拠は 3 件の BPS（`bps-reporting-monitoring-detection`、`bps-reporting-consistency-delegation`、`bps-reporting-conditional`）、`prj-0001:prj-success-criteria-and-acceptance-criteria`、`prj-0001:prj-overview`、`prj-0001:pm-communication-plan`、`cdsd-sharing`、`specdojo:mm-rulebook`。実装の確認は `cli:src/dashboard/dashboard.ts`、`cli:src/exec/watch-scan.ts`、`job-weekly-report.yaml`。外部の情報は使っていない。本文に反映した `_CONTEXT_` の指示はなかった。
- `_ASSUMPTION_`（BAC-06）: BPS は会議結果の確認までを定め、議事録を作る手順がない。決定かアクションが生じた会議は、会議の確認者の確認を得て BA が議事録を作ると仮定した。BA と PM が BPS へ反映するかを確かめる。
- 未決事項（本文の「メモ / 将来課題」）: PM の確認経路と記録の保存先、全入力の時点固定、集計の未設定と読み取り失敗の表示、議事録作成の手順と保存先、公開範囲、費用と作業時間の粒度、週次の定期起動、受入の試行。多くは個票が未起票。
- 上流との食い違い: commit `ada32c755`（PJR-MMAP）で `rtn-weekly-report.yaml` は削除されている。`bps-reporting-monitoring-detection` の T-02 の説明と `bds-progress-report` の「定期起動の有効化」は、無効の定義が残る前提のままで、`PJR-3TMC` の完了条件も同じ前提である。次の行動は PM が `PJR-3TMC` の扱いを決め、両文書を直すこと。
- 上流との食い違い: `job-weekly-report.yaml` には agent の指名、統合前の review、記録が読めないときの指示がある。`bds-progress-report` の「Job の定義への反映」の記述は古い可能性があるので、`PJR-9QKS` の状態と照合する。
- 型の気づき: 文書 `specdojo:bac-rulebook`（本文要件の「概要」）と `specdojo:bac-template`（役割の表）。本文に確認者と合意対象を求めるが、exec plan の BA の観点は承認役割の割り当てを本文に求めないとしており、どちらに従うか迷う。直し方の案は、rulebook に「シナリオの確認者と合意対象は書き、文書の承認役割の割り当ては書かない」と区別を明記すること。今回は rulebook に従った。
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T03:06:13.384Z に再開

## 4. 進め方と型の適用

`draft` の進め方で、`specdojo:bac-rulebook`、`specdojo:bac-recipe`、`specdojo:bac-sample`、`specdojo:bac-template` に沿って下書きした。根拠は 3 件の BPS（`bps-reporting-monitoring-detection`、`bps-reporting-consistency-delegation`、`bps-reporting-conditional`）、`prj-0001:prj-success-criteria-and-acceptance-criteria`、`prj-0001:prj-overview`、`prj-0001:pm-communication-plan`、`cdsd-sharing`、`specdojo:mm-rulebook`。実装は `cli:src/dashboard/dashboard.ts`、`cli:src/exec/watch-scan.ts`、`job-weekly-report.yaml` を確認した。外部の情報は使っておらず、本文へ反映する `_CONTEXT_` の指示はなかった。BAC-06 の議事録作成の担い手と条件は `_ASSUMPTION_` として置いた。承認役割の記載は、exec plan の観点との食い違いがあったが、rulebook に従った。
