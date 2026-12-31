---
specdojo:
  id: prj-0001:xer-t-full-docs-ybec-20261231t212245z-a9345f00
  type: exec-result
  task_id: T-FULL-DOCS-YBEC
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-YBEC/20261231T212245Z-a9345f00/plan.md
  started_at: "2026-12-31T21:22:58.618Z"
  completed_at: "2026-12-31T21:28:46.306Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/010-business-specs/030-business-model/br-actor-assignment.md
---

# Edit Result

## 1. 実施内容

- `br-actor-assignment`（ビジネスルール（担当・claim解決））を、`status: draft` の下書きとして新規作成した。
- template の章立てで、実行担当と記録担当の解決、claim の担当とロールの確認を `R-01`〜`R-09`、判定例 11 件、例外 `E-01`〜`E-09` にまとめた。
- 根拠は `cli` の実装、exec 設定ガイド、実行受入である。判定例の期待値は実装の読み取りから導いたもので、実行しては確かめていない。
- 未決の論点は本書に残しており、PO が本書の承認前に判断する（内容は申し送りを参照）。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/br-actor-assignment.md`: 担当・claim 解決のビジネスルールを新規の下書きとして作成した。task の実行区分・mode・必要能力・熟練度と指名から実行担当と記録担当の nickname を定め、claim の担当とロールを確かめる判定ルール（`R-01`〜`R-09`）、判定例 11 件、例外 `E-01`〜`E-09`、未決の論点を記載した。frontmatter の `based_on` は `bps-task-selection-preparation` とした。

## 3. 申し送り

- 進め方と型の適用: rulebook・recipe・sample・template の br 一式を使った。人の `_CONTEXT_` 指示と、調査や値の選定を任された範囲はなく、外部調査と提案値もない。反映した元の指示はない。
- 根拠: `cli:src/exec/run/shared.ts`（指名の解決・自動選択と順位）、`schedule-prepare.ts`、`in-place.ts`、`register-core.ts`、`register-post-review.ts`、`job.ts`、`job-command.ts`（いずれも `src/exec/run/`）、`cli:src/exec/core.ts`、`cli:src/exec/events.ts`（claim のロール）、`cli:src/shared/specdojo-members.ts`（alias）、`specdojo:exec-config-guide`、`bps-task-selection-preparation`。
- 未決（PO が本書の承認前に判断）: 自動選択でロールを絞るか。現行はロールを選定に使わず claim で照合するため、順位の先頭のロールが合わないと claim が拒否される。
- 未決（PO）: 実行受入の `S-03` と `E-01` は利用制限を着手前の条件とするが、現行は実行時の検知後に待機・切替する。承認根拠のない乖離なので、実行受入は変えず、本書のメモに記録した。
- 未決（PO）: in-place 経路が claim の保持者、`--edit-by` / `--review-by`、混み具合、同時実行上限を使わない差を、意図した差とするか。
- 未決（PO）: register の事後レビューの既定の実行担当が alias `claude-expert-review-executor` に固定されている点を、設定にするか。
- 次の review で確かめる点: `R-01` の「agent の job は schedule のタスクと同じ規則」は、`in-place.ts` のコメントにある job の `task.agent` の扱いから記述した。job の agent 実行の起動経路全体は追っていない。
- 型の気づき: なし
- 適用外の検証: `npm run validate:catalog`（変更は product リポジトリ `cli` の文書 1 件だけで、`docs/ja/projects/` 配下の成果物は変更していない。）
- 適用外の検証: `npm run validate:history-links`（`pjr-*.md`、plan、result などの履歴蓄積ファイルを変更していない。）

## 4. 進め方と型の適用

br の rulebook・recipe・sample・template 一式を使い、template の章立てで下書きした。根拠は `cli` の実装、`specdojo:exec-config-guide`、`bps-task-selection-preparation`、実行受入である。人の `_CONTEXT_` 指示と、調査や値の選定を任された範囲はなく、外部調査と提案値もない。そのため、本文へ反映した元の指示はない。実行受入と現行の実装が食い違う利用制限の扱いは、実行受入を変えず本書のメモに記録した。未決事項は、自動選択でのロールの絞り込み、利用制限を着手前の条件とするか、in-place 経路との差の扱い、register の事後レビューの既定の担当を設定にするかであり、いずれも PO の判断とした。
