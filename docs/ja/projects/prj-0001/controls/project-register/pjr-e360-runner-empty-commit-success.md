---
specdojo:
  id: prj-0001:pjr-e360-runner-empty-commit-success
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-18T13:59:07Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-FDW3
---

# PJR-E360 run が、commit の hook で変更が戻って空の commit になっても success と報告する

## 1. 課題内容

PJR-FDW3 で、executor が直した写しを pre-commit の生成が正本の内容へ戻し、cli の commit が空になったのに、run は success・review になった。commit-targets にあったファイルが commit に入らなかったことを見つけて止める。

## 2. 入力

- 2026-12-18 夜、PJR-FDW3 の run（pjr-fdw3-2244.log）は commit-targets（cli）に templates/agent-skills の 3 ファイルを挙げたが、統合した commit 80a9c00・08c9fba は空だった。原因は cli の lefthook の orchestrator-sync（`stage_fixed`）が、正本 .agents/skills から写しを作り直したこと。
- 同じ夜、オーケストレーターが正本を直して commit したときも、hook（orchestrator-sync、`stage_fixed`）は写しを作り直したが stage しなかったため写しが commit に入らず、別に commit した（cli fe841a9）。`stage_fixed` は stage した集合のファイルだけを足し直すため、生成した写しは入らない。runner の検出とあわせ、hook で写しも stage する直しを検討する。
- 版の計画（indie、2026-12-19）: 0.19.0 に含める。期限は 12/24。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
