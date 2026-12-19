---
specdojo:
  id: prj-0000:pjr-nmva-coordinator-setup
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0000:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: PM
  registered_at: "2026-12-19T01:11:40Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-19T01:35:19Z"
  conclusion: "統括の epic PJR-BTAM（track coordination）、sch-milestones（0.19.0 のリリース 2026-12-24 だけ）、計画の案（毎朝 7 時）と付与（毎時）の routine と job を enabled: false で置いた。"
  derived_from:
    - prj-0001:PJR-T9N4
---

# PJR-NMVA 統括の epic・sch-milestones・計画と付与の routine を置く

## 1. 概要

prj-0001 の PJR-T9N4 の残り。prj-0000 に統括の epic、マイルストン、計画の案（毎朝）と付与（毎時）の routine（enabled: false）を置く。

## 2. 入力

- 設計の正本: cli の coordinator-orchestrator-guide。prj-0000 の文書は project/prj-0000/develop に置く（indie の決定、2026-12-19）。

## 3. 完了条件

- coordinator-orchestrator-guide（cli の `docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`）の「統括の働きとコマンド」と「実行のされ方と各 project の設定」に従い、prj-0000（このブランチ `project/prj-0000/develop`）に次を置く。
  - 統括の epic を 1 件（`register add --type epic`）。題は「prj-0001 と prj-0002 の作業を、マイルストンに沿って計画して付与する」の趣旨。track は `coordination` とする。
  - `schedule/sch-milestones.yaml`。今決まっているマイルストンは「SpecDojo 0.19.0 のリリース（期限 2026-12-24、prj-0001）」の 1 つだけ。決まっていないもの（0.20.0 の期限など）は書かない、または `_UNDECIDED_` とする。スキーマ（cli の `docs/specdojo/schemas/v1/` にあれば）に合わせる。
  - 計画の案の routine（毎朝 7 時、統括の agent を非対話で起こし `coordinator collect` → `coordinator plan draft` まで）と、付与の routine（毎時、`decided` で期限内の計画に `coordinator grant`）を `routines/` に置く。どちらも `enabled: false` とする（有効にするかは PJR-C3GF で決める）。書き方は prj-0001 の `routines/` の既存の routine とガイドの routine の運用ガイドに合わせる。
- `npx specdojo exec validate --project prj-0000`（routine と schedule の検査を含む）と `coordinator collect --project prj-0000` が通ることを確かめ、結果を対応結果に書く。
- prj-0001・prj-0002 の文書と設定は変えない。`.specdojo/` 配下の設定は変えない。

## 4. 作業内容

| No  | 作業                                                | 担当 | 状態 | メモ                                       |
| --- | --------------------------------------------------- | ---- | ---- | ------------------------------------------ |
| 1   | 統括の epic を起票する                              | PM   | done | PJR-BTAM（track は `coordination`）        |
| 2   | `schedule/sch-milestones.yaml` を置く               | PM   | done | 0.19.0 のリリース（2026-12-24）の 1 件のみ |
| 3   | 計画の案・付与の job と routine を置く              | PM   | done | `enabled: false` の 2 routine と 2 job     |
| 4   | `exec validate` と `coordinator collect` を確かめる | PM   | done | どちらも通った                             |

## 5. 対応結果

- 統括の epic PJR-BTAM を起票した。
- `schedule/sch-milestones.yaml` に `M-COORD-release-0-19-0`（期限 2026-12-24、prj-0001）だけを置いた。0.20.0 以降の期限は書いていない。
- `routines/rtn-coordinator-plan-draft.yaml`（毎朝 7 時）と `routines/rtn-coordinator-grant.yaml`（毎時）を `enabled: false` で置き、`jobs/job-coordinator-plan-draft.yaml`・`jobs/job-coordinator-grant.yaml` を添えた。
- `specdojo exec validate --project prj-0000` は passed、`specdojo coordinator collect --project prj-0000` は prj-0001・prj-0002 の項目を読めた。
- 残課題: 有効にするかは PJR-C3GF。計画の案の job は `sonnet-executor` の edit 型で、統括専用の agent は未定義。

## 6. 関連ドキュメント

- [[prj-0000:pjr-btam-prj-0001-prj-0002]]
