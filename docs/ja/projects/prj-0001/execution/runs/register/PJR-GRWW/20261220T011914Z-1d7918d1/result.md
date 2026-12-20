---
specdojo:
  id: prj-0001:xer-pjr-grww-20261220t011914z-1d7918d1
  type: exec-result
  task_id: PJR-GRWW
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GRWW/20261220T011914Z-1d7918d1/plan.md
  started_at: "2026-12-20T01:20:54.327Z"
  completed_at: "2026-12-20T01:24:25.634Z"
  agent: sonnet-executor
  block_reason: "executor validation failed or not run: npm run check:kata-column"
---

# Edit Result

## 1. 実施内容

- recipe・template が undecided だった rulebook のうち 31 件について、欄を not-needed または既存参照に確定して反映した。
- `dmd`・`sac`・`mtp` は recipe・template を作る判断のため undecided のまま残し、別 todo の起票を申し送りにした。
- 個票の対応結果は更新済み。
- `npm run validate:schema:rulebook-enums` は通過した。runner の `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema` も通過した。
- `npm run check:kata-column` は、生成物の `deliverables-reference.md` が古いため失敗した。生成物なので直さず、再生成を申し送りにした。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/atc-index-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/atc-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/cnd-mermaid-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/cop-index-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/cpd-mermaid-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/cxd-mermaid-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/dmd-index-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/etc-index-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/etc-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/imp-business-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/imp-data-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/imp-interface-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/imp-test-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/itc-index-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/itc-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/mip-index-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/nfr-index-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/nfr-integrity-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/nfr-maintainability-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/nfr-operations-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/nfr-performance-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/nfr-reliability-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/nfr-security-safety-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/nfr-usability-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/otp-index-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/pm-orchestrator-playbook-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/stc-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/sysd-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/tsp-index-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/utc-index-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。
- `cli:docs/ja/specdojo/rulebooks/utc-rulebook.md`: recipe・template の undecided 欄を not-needed または既存参照に確定した。

## 3. 申し送り

- `npm run check:kata-column` の失敗は、生成物 `deliverables-reference.md` が古いことが原因である。`specdojo build --only index` での再生成を親の検証または commit の hook で行う必要がある。
- `dmd`・`sac`・`mtp` の recipe・template を作る別 todo の起票はオーケストレーターが行う（この項目では欄を変えていない）。
- `npm run check:kata-column` は `cli:docs/ja/specdojo/references/deliverables-reference.md`（生成物）が古いと報告した。直接は直さず、`specdojo build --only index` での再生成を commit の hook か親の検証で行う必要がある。agent からは再生成コマンドが承認待ちで実行できなかった。
- CHANGELOG の文案: 区分「変更」で「recipe・template が undecided だった rulebook の欄を not-needed または既存参照に確定」。
- 適用外の検証: `npm run lint:md`（親 runner が実行する検査（`parent_validations`）のため、executor では実行しない）
- 適用外の検証: `npm run lint:fm`（親 runner が実行する検査（`parent_validations`）のため、executor では実行しない）

## 4. 進め方

個票の入力に挙げられた対象と承認済みの判断に従い、各 rulebook の recipe・template 欄を not-needed または既存参照へ確定した。判断が要る `dmd`・`sac`・`mtp` は変更せず、別 todo に回した。検証は enum coverage を executor が実行し、md・fm の lint は親 runner の結果を正とした。
