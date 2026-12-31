---
specdojo:
  id: prj-0001:xer-t-full-docs-d8mv-20261231t195210z-b47b3171
  type: exec-result
  task_id: T-FULL-DOCS-D8MV
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-D8MV/20261231T195210Z-b47b3171/plan.md
  started_at: "2026-12-31T19:52:24.650Z"
  completed_at: "2026-12-31T19:55:38.086Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/070-system-acceptance-criteria/sac-operations.md
---

# Edit Result

## 1. 実施内容

- `sac-operations`（システム受入条件: 運用）を新規に下書きした（`status` は `draft`）。監視・手順・継続運用の合格基準を `nfr-operations` に基づいて定義した。
- `nfr-operations` の要件と同じ末尾番号で `SAC-OPS-01`、`SAC-OPS-02`、`SAC-OPS-04`〜`SAC-OPS-09` を置いた。上限が未決の `nfr-ops-003`、`nfr-ops-010`、`nfr-ops-011` は受入条件の対象外にした。
- 初回の受入は `SAC-OPS-07` を判定できないため、現状では合格しない。
- `SAC-OPS-08` は判定の時期が月次点検だけのため初回の受入に含めず、運用開始後の最初の月次点検で判定する。
- executor は対象の Markdown を `prettier` で整形した。runner の検査では `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` が通り、その他は変更種別により非適用となった。

## 2. 変更ファイル

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-operations.md`: 運用のシステム受入条件を新規作成した。概要、`SAC-OPS` の受入条件、未決事項（`UNDECIDED` / `TODO`）と判定を決める担当を記載し、`based_on` に `nfr-operations` と `prj-0001:prj-success-criteria-and-acceptance-criteria` を設定した。

## 3. 申し送り

- 進め方と型の適用: draft。任された調査・選定の `_CONTEXT_` はなく、外部の調査と新しい値の提案はしていない。sac の rulebook・recipe・template・sample を適用した。閾値と判定の時期は nfr-operations、是正の記録項目は prj-success-criteria-and-acceptance-criteria の AC-04、手順と対象は opr-index・opd-monitoring・opd-incident-response を根拠にした。見張りが人の claim を除く点は cli:src/exec/watch-control.ts の実装で確かめた。`_CONTEXT_` の反映はなし。
- 未決（PO）: 運用要件の基準値と判定者の承認、手順の訓練を受ける人（交代の要員がなく SAC-OPS-07 が未達）、PO への連絡手段と P1 の期限、SAC-OPS の合格を初期公開の GO 条件にするか、誤検知・作業時間・支出の上限。
- 実装と要件の乖離: 見張りは人やオーケストレーターが claim した対象を記録しないが、nfr-ops-001 の除外は「人が見張りの対象外にしたもの」と期限前に解けた停止だけである。要件で除外するか実装を直すかを PO が決める。本書は要件どおり全件に含めた。
- 次の作業: nfr-operations の「関連ドキュメント導線」は sac-operations を未作成としているため更新する。cbt-contracts に nfr-ops-001〜011 の行と母集団を足すかを QE が検討する。
- 型の気づき: specdojo:sac-rulebook の「記述ガイド / 受入条件」は代表パターンを 2〜8 件程度とするが、要件と 1 対 1 で対応させると超える（nfr-operations は 11 件、sac-security-safety は 18 件）。直し方の案: 要件と 1 対 1 で対応させる場合は件数の目安を適用しないと明記する。
- 型の気づき: specdojo:sac-rulebook と specdojo:sac-template の「概要」の対応表と受入条件には、受入前と運用後の継続の判定を分ける欄がない。運用要件のように月次だけで判定する要件は、出口条件に含めるかが曖昧になる。直し方の案: 対応表に任意の列「判定の時期」を足し、初回の受入に含めない条件の書き方を示す。

## 4. 進め方と型の適用

draft で進めた。任された調査・選定の `_CONTEXT_` はなく、外部の調査と新しい値の提案はしていない。sac の rulebook・recipe・template・sample を適用した。閾値と判定の時期は `nfr-operations`、是正の記録項目は `prj-success-criteria-and-acceptance-criteria` の AC-04、手順と対象は `opr-index`・`opd-monitoring`・`opd-incident-response` を根拠にした。見張りが人の claim を除く点は `cli:src/exec/watch-control.ts` の実装で確認した。反映した `_CONTEXT_` はない。未決事項は executor の申し送りに記載した。
