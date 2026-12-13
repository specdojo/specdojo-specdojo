---
specdojo:
  id: prj-0001:xer-t-kata-contract-testing-p7yw-20261213t155651z-f5b9419e
  type: exec-result
  task_id: T-KATA-CONTRACT-TESTING-P7YW
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-KATA-CONTRACT-TESTING-P7YW/20261213T155651Z-f5b9419e/plan.md
  started_at: "2026-12-13T15:57:28.484Z"
  completed_at: "2026-12-13T16:03:14.806Z"
  agent: opus-executor
  execution: agent
  approach: sample-maintenance
  targets:
    - cli:docs/ja/specdojo/samples/cbt-contracts-sample.md
    - cli:docs/ja/specdojo/samples/cbt-contracts-sample.md
---

# Edit Result

## 1. 実施内容

- 新しい sample として `cli:docs/ja/specdojo/samples/cbt-contracts-sample.md` を作成しました。
- この sample は `specdojo:cbt-contracts-rulebook` に基づき、駄菓子屋の販売管理 CLI を題材とした契約一覧の完成例を提供します。
- 契約の行は、保証 (guarantee) と仮定 (assumption) を組み合わせた 21 行で構成されており、未決定の事項には `_UNDECIDED_`、仮置きの基準には `_ASSUMPTION_` を使用しています。
- Prettier および `markdownlint` による静的検査を通過しています。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/samples/cbt-contracts-sample.md`: 契約一覧の完成例となる新しい sample 文書を作成しました。

## 3. 申し送り

- Proposed rulebook change (cbt-contracts-rulebook, the section on contract-list columns): state whether one source item at the same layer may be split into rows per stage. Example: the policy checks stock allocation in the stage for contracts the CLI guarantees, but its only source, `BAC-02`, is listed only as a scenario-contract row in the sample.
- The policy's limit of one concurrent receipt-print run (`execution.max_parallel`) is not a row, because it could not be written as a proposition to check against the other side. Decide whether it is a guarantee or an assumption, and whether to add a row.
- Test locations under `tests/contract/`, `tests/scenario/`, `tests/perf/` and `tests/consistency/` are assumed paths that `cbt-policy-sample` does not declare. Check them against the test-code sample when the track is reviewed together.
- The size limit of 5,000 characters was only approximated (about 4,014 characters by `tr/wc`, frontmatter included); the exact grade-style count did not run because the counting script needed approval.
- Scratch file `tmp/count.cjs` in the project worktree could not be deleted because deletion needed approval; it is under `tmp/`, which is excluded from commits.
- Test locations under tests/contract/, tests/scenario/, tests/perf/ and tests/consistency/ are assumed paths that cbt-policy-sample does not declare. Check them against the test-code sample when the track is reviewed together.
- The size limit of 5,000 characters was only approximated (about 4,014 characters by tr/wc, frontmatter included); the exact grade-style count did not run because the counting script needed approval.
- Scratch file tmp/count.cjs in the project worktree could not be deleted because deletion needed approval; it is under tmp/, which is excluded from commits.
- 適用外の検証: `npm run validate:history-links`（Only a product sample under cli docs/ja/specdojo/samples was changed; no plan/result/ticket history file was edited）

## 4. 進め方と型の適用

rulebook に沿い、共通サンプル文脈（駄菓子屋のプロジェクト）の完成例として、`cli:docs/ja/specdojo/samples/cbt-contracts-sample.md` を新規作成しました。`specdojo:cbt-policy-sample` を参照し、`_UNDECIDED_` や `_ASSUMPTION_` を用いて、実成果物の丸写しを避けつつ、rulebook の必須項目を満たす最小の記述例として構成しています。
