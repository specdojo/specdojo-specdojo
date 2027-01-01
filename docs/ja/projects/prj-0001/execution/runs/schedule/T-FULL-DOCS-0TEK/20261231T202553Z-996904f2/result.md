---
specdojo:
  id: prj-0001:xer-t-full-docs-0tek-20261231t202553z-996904f2
  type: exec-result
  task_id: T-FULL-DOCS-0TEK
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-0TEK/20261231T202553Z-996904f2/plan.md
  started_at: "2026-12-31T20:26:06.331Z"
  completed_at: "2027-01-01T03:00:57.627Z"
  agent: carbon-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/br-routine-action-routing.md
---

# Edit Result

## 1. 実施内容

- routine の action（`action.kind` と参照する Job の宣言）から、委譲先、排他・事前判定・統合前 review の制御、段の結果区分を定める判定ルール `br-routine-action-routing` の下書きを作成した。`status` は draft のまま。
- executor は、現行の `action.kind`（job / specdojo）を基準にし、定義の受入、段の順序、委譲先、排他、事前判定、同じ論理実行、統合前 review、段の結果区分を規則化して、判定例と例外を置いたと報告している。外部調査と提案値はなく、文書内の `_CONTEXT_` 指示もない。
- 未決事項 `U-01`（判断依頼先 ARC）は、`task.steps` を持つ Job が実行ロック待ちを超過した回を流し直すかどうかである。未決の間は現行の動きを本ルールとする。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/br-routine-action-routing.md`: 新規作成。routine action の委譲先と実行制御の判定ルール（定義の受入、段の順序、委譲先、排他、事前判定、同じ論理実行、統合前 review、段の結果区分）、判定例、例外、未決事項 `U-01` を記述した。

## 3. 申し送り

- runner の検証では、`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema` のうち適用対象のものが passed だった。その他の検査は、変更ファイルが対象パスに当たらないため `not_applicable` である。
- 進め方と型の適用: br の rulebook / recipe / sample / template に沿った。根拠は cli の src/routine/definition.ts・src/routine/routine.ts・src/exec/run/job.ts・job-command.ts・job-lock.ts・job-sequence.ts・shared.ts・src/job/job.ts・src/job/definition.ts、routine.schema.yaml、stsd-routine-run、bps-routine-register-schedule-cycle、bps-routine-job-run、routine 運用ガイド、Job 定義標準、PJR-78MQ、prj-0001 の `job-*.yaml`。挙動は実装の読み取りで確かめ、実行はしていない。
- 未決 U-01（判断依頼先 ARC）: `task.steps` を持つ Job が `lock_wait_seconds` を超過すると、終了コード 75 が busy でないスキップとして扱われ、実行機会を消化する（流し直さない）。判断時点「本書の確定まで」は仮定。
- カタログの食い違い: dct-business-model-br.yaml の br-routine-action-routing の `overview` は旧 kind（register / exec-auto / exec-resume / exec-cycle / job）のままである。現行は job / specdojo の 2 種なので、overview と name の見直しを提案する（対象外のため未変更）。
- 隣接文書の食い違い: bps-routine-register-schedule-cycle の `S-02` は、実行サイクルへ委ねる段は project busy なら待たずにスキップすると読める。実装では `task.steps` を持つ Job は待つ（本書の R-04）。BPS 側の直しを提案する。
- 実装の確認事項（未実行の推定）: 統合前 review の経路で子プロセスが終了コード 75 を返すと、src/exec/run/job.ts の runJobWorktreeMode は worktree とブランチを強制撤去する。`task.steps` を持つ review 対象 Job で一部の段の実行後に延期した場合、出力が失われる可能性がある。確認して必要なら登録簿へ起票する。
- 型の気づき: なし
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2027-01-01T02:54:02.984Z に再開

## 4. 進め方と型の適用

`approach` は draft。executor は br の rulebook / recipe / sample / template に沿って下書きした。根拠は cli の `src/routine/definition.ts`・`src/routine/routine.ts`・`src/exec/run/job.ts`・`job-command.ts`・`job-lock.ts`・`job-sequence.ts`・`shared.ts`・`src/job/job.ts`・`src/job/definition.ts`、`routine.schema.yaml`、`stsd-routine-run`、`bps-routine-register-schedule-cycle`、`bps-routine-job-run`、routine 運用ガイド、Job 定義標準、PJR-78MQ、prj-0001 の `job-*.yaml` である。挙動は実装の読み取りで確かめ、実行はしていない。外部調査と提案値はなく、反映した `_CONTEXT_` 指示もない。未決事項は `U-01` で、判断時点「本書の確定まで」は仮定である。型の気づき: なし。
