---
specdojo:
  id: prj-0002:pjr-rvzq-coordinator-settings
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: specdojo-orchestrator
  registered_at: "2026-12-18T22:26:55Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-19T14:43:31Z"
  conclusion: prj-0002 の設定に統括 prj-0000 を指す別名 coordinator と coordinated_by を足し、0.19.0 で読めること、統括の collect から prj-0002 が見えることを確かめた
  derived_from:
    - prj-0001:PJR-T9N4
---

# PJR-RVZQ 統括の project prj-0000 を指す設定を足す

## 1. 概要

prj-0001 側で統括の project prj-0000（specdojo-specdojo の中、ブランチ project/prj-0000/develop）を置いた。prj-0002 の設定に、統括を指す external_projects の別名と coordinated_by を足してほしい。

## 2. 入力

- coordinator-orchestrator-guide の「specdojo-specdojo の中に置く」の設定例: `external_projects` に "coordinator": { "path": "../specdojo-specdojo", `"project_id":` "prj-0000" }、projects.prj-0002 に `"coordinated_by":` { "project": "coordinator" } を足す。設定は保護された設定のため、prj-0002 の利用者の承認のもとで反映する。
- 版の計画（indie、2026-12-17）: 0.19.0 に含める（PJR-T9N4 の一部）。
- 仕分け（2026-12-19、specdojo-orchestrator）: 理由: 着手する。0.19.0 の更新と同じ feature ブランチで設定を足す（indie の承認、2026-12-19）

## 3. 完了条件

- prj-0002 の `.specdojo/specdojo.config.json` に、`external_projects.coordinator` = `{ "path": "../specdojo-specdojo", "project_id": "prj-0000" }` と `projects.prj-0002.coordinated_by` = `{ "project": "coordinator" }` の 2 か所だけが足され、ほかのキーは変わっていない（`git diff` で確かめる）。
- 0.19.0 で `npx specdojo doctor` と `npx specdojo exec validate --project prj-0002 --records-only` が設定の誤りなく通り、`npx specdojo build --only register --project prj-0002` が通る。
- 変更は `feature/prj-0002/specdojo-0-19-0` で commit し、prj-0002 の develop へ `--no-ff` で取り込まれている。
- 統括の側から prj-0002 を読めるか（`coordinator collect --project prj-0000`）は prj-0001 の側の確認とし、確かめた範囲を対応結果に書く。

## 4. 作業内容

| No  | 作業                                                     | 担当                  | 状態 | メモ      |
| --- | -------------------------------------------------------- | --------------------- | ---- | --------- |
| 1   | 設定に統括を指す別名と coordinated_by を足す             | specdojo-orchestrator | done | 3c1a0223f |
| 2   | doctor・exec validate・register build で読めるか確かめる | specdojo-orchestrator | done | -         |
| 3   | feature ブランチから develop へ取り込む                  | specdojo-orchestrator | done | 337a5dd15 |

## 5. 対応結果

- 実施内容: `.specdojo/specdojo.config.json` に `external_projects.coordinator`（`../specdojo-specdojo`・`prj-0000`）と `projects.prj-0002.coordinated_by`（`coordinator`）だけを足した（3c1a0223f）。0.19.0 への更新（752c8e050）と同じ `feature/prj-0002/specdojo-0-19-0` で行い、develop へ `--no-ff` で取り込んだ（337a5dd15）。
- 確かめたこと（0.19.0）: `git diff` で足したのは 2 か所だけ。`doctor` に設定の誤りは無い。`exec validate --project prj-0002 --records-only` と `build --only register --project prj-0002` が通った。
- 統括の側: specdojo-specdojo（`project/prj-0001/develop`）で `coordinator collect --project prj-0000` を読むだけで流し、prj-0002 の open の 3 件（FSMC・KF5F・RVZQ）が並ぶことを確かめた。
- 残り: prj-0002 の作業ツリーでは、specdojo-specdojo の手元設定の `projects.prj-0001` で設定の読み込みが止まるため、`SPECDOJO_LOCAL_CONFIG=none` を付けて動かした（prj-0001:PJR-01H2 で起票済み）。push は別に承認を得る。

## 6. 関連ドキュメント

- [[specdojo:coordinator-orchestrator-guide|統括オーケストレーターの設計]]（「specdojo-specdojo の中に置く」）
- 依頼元: prj-0001:PJR-T9N4
