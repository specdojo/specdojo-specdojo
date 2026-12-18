---
specdojo:
  id: prj-0002:pjr-rvzq-coordinator-settings
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  registered_at: "2026-12-18T22:26:55Z"
  due_on: "2026-12-24"
  derived_from:
    - prj-0001:PJR-T9N4
---

# PJR-RVZQ 統括の project prj-0000 を指す設定を足す

## 1. 概要

prj-0001 側で統括の project prj-0000（specdojo-specdojo の中、ブランチ project/prj-0000/develop）を置いた。prj-0002 の設定に、統括を指す external_projects の別名と coordinated_by を足してほしい。

## 2. 入力

- coordinator-orchestrator-guide の「specdojo-specdojo の中に置く」の設定例: `external_projects` に "coordinator": { "path": "../specdojo-specdojo", `"project_id":` "prj-0000" }、projects.prj-0002 に `"coordinated_by":` { "project": "coordinator" } を足す。設定は保護された設定のため、prj-0002 の利用者の承認のもとで反映する。
- 版の計画（indie、2026-12-17）: 0.19.0 に含める（PJR-T9N4 の一部）。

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
