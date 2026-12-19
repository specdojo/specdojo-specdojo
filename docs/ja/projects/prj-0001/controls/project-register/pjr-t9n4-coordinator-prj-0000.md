---
specdojo:
  id: prj-0001:pjr-t9n4-coordinator-prj-0000
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-13T12:05:37Z"
  due_on: null
  derived_from:
    - PJR-FRTY
  depends_on:
    - PJR-V6A8
---

# PJR-T9N4 prj-0000 の初期設定と統括の routine を置く

## 1. 概要

specdojo-specdojo に統括の project prj-0000 を置き、epic・sch-milestones と、計画と付与の routine を用意する（設定は人が変える）

## 2. 入力

- 設計の正本: cli の feature/coordinator の specdojo:coordinator-orchestrator-guide（PJR-PFC7）の「子の todo の分け方の案」の 7 番。cli の変更は --integration-branch cli=feature/coordinator で統合する

- 版の計画（indie、2026-12-17）: 0.19.0 に含める

- 版の計画の見直し（indie、2026-12-19）: 統括のコマンドは experimental として 0.19.0 に入る。この項目の確かめは 0.19.0 のリリースの後に行い、リリースを止めない。期限は外す。

## 3. 完了条件

- prj-0000 の文書を置くブランチを決めて記録する（`project/prj-0000/develop` を作るかどうか）。オンボーディングの decision（PJR-EVNR）の「ブランチが無い段階」の考え方とそろえる。
- `.specdojo/specdojo.config.json` に、`coordinator-orchestrator-guide` の「specdojo-specdojo の中に置く」の形で `prj-0000`（`coordinator.manages` に prj-0001・prj-0002、`limits.daily_autopilot`）を足し、prj-0001 に `coordinated_by` を足す。設定は保護された設定のため、オーケストレーターが差分を用意し、indie が反映する。
- prj-0002 側の設定（統括を指す `external_projects` の別名と `coordinated_by`）は、prj-0002 のオーケストレーターへ外部起票で依頼する。prj-0001 のオーケストレーターは代わりに変えない。
- prj-0000 に、登録簿・統括の epic・`sch-milestones.yaml`・計画の案の routine（毎朝）・付与の routine（毎時）を置く。routine は `enabled: false` で置き、有効にするかは PJR-C3GF で決める。
- `coordinator collect` が prj-0001 と prj-0002 の open な項目を読めること、`config show` と `exec validate` が通ることを確かめ、結果を対応結果に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

indie の決定（2026-12-19）: prj-0000 の文書は専用のブランチ `project/prj-0000/develop` に置く（案 B）。後で別のリポジトリへ分けるとき、履歴が初めから分かれているため。設定（`.specdojo/specdojo.config.json`）は常に prj-0001 の develop で変え、prj-0000 の develop へはそこから取り込むだけにする（向きを一方にして食い違いを防ぐ）。設定の差分は indie が承認し、オーケストレーターが feature/prj-0001/coordinator-config（74551509c）に作った。prj-0000 には `integration_branch: project/prj-0000/develop` を明記した。その作業ツリーで `coordinator collect --project prj-0000` が prj-0001 の 45 件と prj-0002 の 1 件を読めた。

オーケストレーターの対応（2026-12-19）: 承認済みの設定（feature/prj-0001/coordinator-config）を project/prj-0001/develop へ取り込み（12ebf90c9）、そこから project/prj-0000/develop を作った（ローカルだけ。push は indie の承認のあと）。`config show --project prj-0000` が通った。残り: prj-0000 の登録簿・統括の epic・`sch-milestones.yaml`・routine（`enabled: false`）を project/prj-0000/develop に置くこと、prj-0002 側の設定（PJR-RVZQ）、`exec validate` の確かめ。

2026-12-19: prj-0000 の残りの置きもの（epic・sch-milestones・routine）を prj-0000 の todo PJR-NMVA として project/prj-0000/develop で流した。agy は prj-0000 の作業ツリーで read_file の許可が無く何もせずに終わり、sonnet で再開した。executor は終えたが、親の検証の `cli:lint-md-changed`・`cli:lint-fm-changed`・`cli:validate-schema` が「repository cli has no worktree for this task」で流れず waiting になった。prj-0000 の設定に `repos` が無いため。直すには prj-0000 に cli を `repos` として足すか、`exec-defaults.yaml` の親の検証の割り当てを project ごとに変える必要があり、どちらも保護された設定のため indie の判断を待つ。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
