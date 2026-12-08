---
specdojo:
  id: prj-0001:pjr-a9s4-plan-convention-refs-not-product-targets
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-08T14:29:48Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-S3PZ
---

# PJR-A9S4 plan の展開した規約の参照をプロダクトリポジトリの対象と数えない

## 1. 概要

repos で cli を宣言した prj-0001 では、plan の共通の規約の節の [[specdojo:...]] が cli:docs/... に展開され、targetedProductRepos が cli を対象と数える。そのため cli を変えない exec run --register がすべて「no product changes in cli」で waiting になる（PJR-JSEY の smoke で発覚）。

## 2. 入力

- 2026-12-08 の PJR-JSEY の smoke（S3PZ の作業 9）で、executor は個票だけを変えて完了したのに、`block_reason`「no product changes in cli although the plan targets it」で waiting になった
- 原因: exec run の setup が expandPromptRefs(readPlanFile(planPath)) で plan を展開し、共通の規約の節の参照が cli:docs/ja/specdojo/exec-templates/xp-common-conventions-template.md などになる。editOutcomeFailure（cli:src/exec/run/agent-pipeline.ts）がこの展開後の文面を targetedProductRepos（cli:src/exec/executor-outcome-checks.ts）に渡し、本文の `<repo>`:`<path>` の正規表現で cli を対象と判定する。失敗した plan を同じ手順で展開して ['cli'] が返ることを手元で再現した
- 利用者の決定（2026-12-08）: 直した CLI は 0.15.1 の公開の前に、specdojo-cli の npm link で specdojo-specdojo へ当てて先に試す

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
