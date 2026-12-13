---
specdojo:
  id: prj-0001:xer-t-kata-contract-testing-a8bd-20261213t151612z-0810effa
  type: exec-result
  task_id: T-KATA-CONTRACT-TESTING-A8BD
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-KATA-CONTRACT-TESTING-A8BD/20261213T151612Z-0810effa/plan.md
  started_at: "2026-12-13T15:16:50.740Z"
  completed_at: "2026-12-13T15:21:16.185Z"
  agent: opus-executor
  execution: agent
  approach: sample-maintenance
  targets:
    - cli:docs/ja/specdojo/samples/cbt-test-code-sample.md
    - cli:docs/ja/specdojo/samples/cbt-test-code-sample.md
---

# Edit Result

## 1. 実施内容

- rulebook の構成に従い、`cli:docs/ja/specdojo/samples/cbt-test-code-sample.md` を新規作成しました。
- 題材には `cbt-policy-sample` と同様の販売管理 CLI を使用し、vitest を用いたテスト実装の完成例として記述しています。
- 作成した sample は 4,588 文字です。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/samples/cbt-test-code-sample.md`: rulebook の 6 つの章構成に従い、販売管理 CLI のテスト実装に関する完成例を新規作成しました。

## 3. 申し送り

- Rulebook change proposal: `cbt-test-code-rulebook` requires `based_on` to include `cbt-policy` and `cbt-contracts`, but `cbt-contracts-sample` does not exist yet and the plan forbids referencing other new samples in the same track. The sample's `based_on` lists only `specdojo:cbt-policy-sample`, and the body refers to the contract list as a placeholder (`cbt-contracts`). Once `cbt-contracts-sample` exists, add it to `based_on` and turn the body reference into a link.
- Rulebook change proposal: the good example in the rulebook's writing guide for `状態の指定とレポート` (`status and reports`), `it.skip("用紙切れで終了コード 3 を受ける…")`, disagrees with `ifx-cmd-sample`, where paper-out after printing starts is exit 1 (`permanent_failure`) and exit 3 is not defined, and with `cbt-policy-sample`, which puts paper-out under `人が確かめるもの` (things people check). Proposal: replace it with an example that pauses a test with `it.todo` until an open decision is made. The sample uses that kind of `it.todo` example.
- Rulebook change proposal: cbt-test-code-rulebook requires `based_on` to include `cbt-policy` and `cbt-contracts`, but cbt-contracts-sample does not exist yet and the plan forbids referencing other new samples in the same track. The sample's `based_on` lists only specdojo:cbt-policy-sample, and the body refers to the contract list as a placeholder (`cbt-contracts`). Once cbt-contracts-sample exists, add it to `based_on` and turn the body reference into a link.
- Rulebook change proposal: the good example in the rulebook's writing guide for 状態の指定とレポート (status and reports), `it.skip("用紙切れで終了コード 3 を受ける…")`, disagrees with ifx-cmd-sample, where paper-out after printing starts is exit 1 (`permanent_failure`) and exit 3 is not defined, and with cbt-policy-sample, which puts paper-out under 人が確かめるもの (things people check). Proposal: replace it with an example that pauses a test with `it.todo` until an open decision is made. The sample uses that kind of `it.todo` example.

## 4. 進め方と型の適用

rulebook の構成に従い、`cli:docs/ja/specdojo/samples/cbt-test-code-sample.md` を新規作成する。
