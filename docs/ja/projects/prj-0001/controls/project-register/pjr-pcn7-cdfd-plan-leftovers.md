---
specdojo:
  id: prj-0001:pjr-pcn7-cdfd-plan-leftovers
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: PM
  registered_at: "2026-12-06T04:48:29Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-10T22:12:17Z"
  conclusion: カタログ・depends_on・sysd-index などの名残を片付けた。完了済みの schedule の strategy と track に残る id は、終わった計画の記録として履歴と同じ扱いで残す
  derived_from:
    - PJR-6PD7
---

# PJR-PCN7 取り下げた CDFD の計画の名残をカタログと文書から片付ける

## 1. 概要

6PD7 の PDCA の 6 グループの計画の名残（dct-data-flow のファイルの無いエントリ、cdfd-uc-register の depends_on、sysd-index の未作成の行、data-flow-pdca の track）を今の CDFD に合わせて直す

## 2. 入力

- 6PD7 は別の分け方の CDFD（T-CDFD-PROCESS-GROUPS・GHVT・RB0E・67PJ）で目的を達成したため取り下げた（2026-12-06、利用者の決定）
- dct-data-flow にファイルの無いエントリが残る: cdfd-init・cdfd-register-operation・cdfd-register-lifecycle・cdfd-catalog-planning・cdfd-task-execution・cdfd-multi-project・cdfd-agent-config-operation・cdfd-derived-content・cdfd-reporting・cdfd-onboarding・cdfd-plan・cdfd-do・cdfd-check・cdfd-action・cdfd-uc-deliverable
- cdfd-uc-register の `depends_on` が cdfd-plan・cdfd-do・cdfd-check・cdfd-action を指す。sysd-index に cdfd-plan / cdfd-do を未作成とする行がある。tml-index に data-flow-pdca の track が残る

## 3. 完了条件

- `dct-data-flow.yaml` から、ファイルの無いエントリ（`cdfd-init`・`cdfd-register-operation`・`cdfd-register-lifecycle`・`cdfd-catalog-planning`・`cdfd-task-execution`・`cdfd-multi-project`・`cdfd-agent-config-operation`・`cdfd-derived-content`・`cdfd-reporting`・`cdfd-onboarding`・`cdfd-plan`・`cdfd-do`・`cdfd-check`・`cdfd-action`・`cdfd-uc-deliverable`）を外す。cli の `docs/ja/product/trash/` にある取り下げた文書は、カタログの `trash` の扱い（`catalog-authoring-standard` の決まり）に合わせる。
- `cdfd-uc-register` の `depends_on` から `cdfd-plan`・`cdfd-do`・`cdfd-check`・`cdfd-action` を外し、今の CDFD（`cdfd-overview` と、プロセスのまとまりごとの CDFD）のうち実際に前提にしているものへ替える。替える先は文書の中身から決め、理由を対応結果に書く。
- `sysd-index` の `cdfd-plan`・`cdfd-do` を未作成とする行を、今の CDFD に合わせて直す。`dct-plan-data-flow.yaml` と、`data-flow-pdca` の track（tml-index など）の名残を外す。
- 直した後に `npx specdojo catalog validate` と `npx specdojo exec validate` が通り、`grep` で上の 15 の id と `data-flow-pdca` が、trash・履歴（個票・実行記録・grade の結果）以外に残っていないことを確かめ、確かめ方と結果を対応結果に書く。
- 親の検証（文書の検査・schema の検査を含む）が通る。

## 4. 作業内容

| No  | 作業                                                                     | 担当                  | 状態 | メモ                                                      |
| --- | ------------------------------------------------------------------------ | --------------------- | ---- | --------------------------------------------------------- |
| 1   | カタログ・depends_on・sysd-index などの名残を外し、今の CDFD に合わせる  | executor              | done | 対応結果                                                  |
| 2   | 名残が履歴と完了済みの schedule 以外に無いこと、検査が通ることを確かめる | specdojo-orchestrator | done | 2026-12-11 未明。対応結果の「オーケストレーターの確かめ」 |

## 5. 対応結果

実施内容:

- `dct-data-flow.yaml`: 「旧グループ分け（アーカイブ）」群の 14 エントリと、`cdfd-uc-deliverable` を外した。
- `cdfd-uc-register` の `depends_on` から `cdfd-plan`・`cdfd-do`・`cdfd-check`・`cdfd-action` を外し、`cdfd-overview` と `cdfd-exec-cycle` を残した。本文（cli の `cdfd-uc-register`）が参照している CDFD はこの 2 つだけで、P-07・P-11 の内部を `cdfd-exec-cycle` に委ねているため。
- `dct-plan-data-flow.yaml`: 入力の note と `exclusions` を、アーカイブ項目を外した状態に合わせた。
- `dct-data-model-bdd.yaml`・`dct-operations.yaml` のコメントの旧 CDFD 名を、今の CDFD 名に替えた。
- cli 文書: `sysd-index` の `cdfd-plan`・`cdfd-do` を未作成とする行を、`cdfd-exec-cycle` を含む現行の CDFD に合わせた。`sysd-critical-flows`・`cdsd-sharing`・`sld-specdojo`（`cdfd-reporting` の参照を `cdfd-schedule` の P-09 へ）、`schedule-design-guide`・`id-and-file-naming-standard`・`command-reference`（例の ID）も直した。
- `data-flow-pdca` の track は、project の `tml-index` 側には残っておらず（`trash` 内のみ）、対応不要だった。

確かめ方と結果:

- `npx specdojo catalog validate --project prj-0001` は通った（エラーなし。`dct-test-specs` などの `based_on` 警告は既存）。
- `npx specdojo exec validate --project prj-0001` は通った（`validation passed`）。履歴イベントの警告は既存。
- 15 の id と `data-flow-pdca` を、`trash`・`runs`・`events`・`trials`・`generated`・個票・grade 以外で `grep` した。

残課題・申し送り:

- 次のものは残した。完了済みの schedule の strategy・track の説明文（`sch-strategy-data-flow-usage`・`sch-strategy-data-flow-uc-rewrite` と対応する track。track は直接編集しない決まり）と、cli の `cdfd-uc-schedule.md` の `supersedes: cdfd-uc-deliverable`（退避した旧文書との置き換えの記録）。履歴の記述として扱ったが、消すか判断が要る。
- 検証のうち `doc-index.json` は runner が作り直す。実行記録の `evidence.json` 欠落の警告は、この run の途中のため。

- オーケストレーターの確かめ（2026-12-11 未明）: 15 の id と `data-flow-pdca` を project と cli の文書で探し、個票・実行記録・grade の結果・trash・generated の外では、完了済みの schedule の strategy と track（`sch-strategy-data-flow-uc-rewrite`・`sch-track-data-flow-uc-rewrite`・`sch-strategy-data-flow-usage`・`sch-track-data-flow-usage`）にだけ残ることを確かめた。track は直接編集しない決まりで、完了済みの計画の記録のため残す（申し送りと同じ判断）。`catalog validate` と `exec validate` はエラー無く通った（警告は既存の `bds-index` の `based_on` と、PJR-D209 の run の記録の未 commit の 1 件だけ）。cli の文書の変更は、統合先を指定しなかったため cli の develop へ直接入った（`ae1e478`・`e7e22da`）。

## 6. 関連ドキュメント

- [[prj-0001:dct-data-flow]]
- [[prj-0001:dct-plan-data-flow]]
- [[prj-0001:pjr-index]]
