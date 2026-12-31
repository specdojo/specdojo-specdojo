---
specdojo:
  id: prj-0001:xer-t-full-docs-bac-routine-020-20261231t213412z-8e89a588
  type: exec-result
  task_id: T-FULL-DOCS-bac-routine-020
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-bac-routine-020/20261231T213412Z-8e89a588/plan.md
  started_at: "2026-12-31T21:34:25.952Z"
  completed_at: "2026-12-31T21:38:28.599Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/050-business-acceptance-criteria/bac-routine.md
---

# Edit Result

## 1. 実施内容

- 業務受入条件（定期処理）`bac-routine` を新規に下書きした。構成は BAC-01〜BAC-08、C-01〜C-29、未決事項、実装と設計の対応である。`status` は `draft` である。
- 受入の試行は未実施である。文書の確定は受入の合格実績を意味しない。
- executor の検査では、対象文書の整形と markdownlint（指摘 0 件）が通った。親 runner の検査は、適用対象がすべて passed で、ほかは変更の種類により非適用だった。

## 2. 変更ファイル

- `cli:docs/ja/product/050-business-acceptance-criteria/bac-routine.md`: 定期処理の業務受入条件を新規に下書きした。定期実行定義から実行すべきものを選び、job run として記録し、登録項目と Schedule のタスクへ結果を反映し、進まなかった理由を次の担当が追えることを確認する内容で、BAC-01〜BAC-08、C-01〜C-29、未決事項、実装と設計の対応を含む。

## 3. 申し送り

- 進め方と型の適用: rulebook・recipe・sample・template の構成に従い、3 本の BPS、`stsd-routine-run`、`stsd-job-run`、routine 運用ガイド、`cli:src/routine/`、prj-0001 の `rtn-*.yaml` と `job-*.yaml` を根拠にした。外部調査と提案値の選定はしていない。本文へ反映する `_CONTEXT_` の指示はなかった。
- 未決: 定時の起動を発行する主体と周期（PM、OPS）。実行中のまま残った job run の試行の確定方法と再試行の判断（PM、OPS）。
- 仮定: PM・OPS・QE の確認の分担は `_ASSUMPTION_` であり、PO が本書を承認するときに決める。
- 次の行動: 受入テスト設計の後に PM と QE が試行し、PO が結果を確かめる。登録簿の項目は未起票。
- 隣接文書の追従: `bac-task-execution` の対象外にある `bac-routine` はバッククォートの仮置きのままなので、wikilink に置き換えられる（本タスクの対象外のため未変更）。
- 型の気づき: `specdojo:bac-rulebook` の「全体方針」は役割の割り当てをメンバー定義に任せて成果物で言い直さないとするが、「本文要件」と template は業務側の確認者と合意対象の表を求める。どこまで本文に書くかが読み取りにくい。「本文要件」に、受入の合否を確認・合意する役割は書き、文書の承認者の割り当ては書かない、のように区別を示す案がある。

## 4. 進め方と型の適用

rulebook・recipe・sample・template の構成に従い、3 本の BPS、`stsd-routine-run`、`stsd-job-run`、routine 運用ガイド、`cli:src/routine/`、prj-0001 の `rtn-*.yaml` と `job-*.yaml` を根拠にした。外部調査と提案値の選定はしておらず、本文へ反映する `_CONTEXT_` の指示はなかった。未決事項は、定時の起動を発行する主体と周期、実行中のまま残った job run の試行の確定方法と再試行の判断で、決める役割は PM と OPS である。PM・OPS・QE の確認の分担は `_ASSUMPTION_` で、PO が本書を承認するときに決める。
