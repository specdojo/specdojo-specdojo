---
specdojo:
  id: prj-0001:pjr-c3gf-coordinator-dry-day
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
  registered_at: "2026-12-13T12:06:10Z"
  due_on: null
  derived_from:
    - PJR-FRTY
  depends_on:
    - PJR-555V
    - PJR-T9N4
    - PJR-2QDY
---

# PJR-C3GF 統括の 1 日分を通して確かめる

## 1. 概要

計画 → 承認 → 付与 → prj-0001 の実行 → close までを実地で通し、夜間の routine を有効にするかを決める

## 2. 入力

- 設計の正本: cli の feature/coordinator の specdojo:coordinator-orchestrator-guide（PJR-PFC7）の「子の todo の分け方の案」の 9 番。cli の変更は --integration-branch cli=feature/coordinator で統合する

- 版の計画（indie、2026-12-17）: 0.19.0 に含める

- 版の計画の見直し（indie、2026-12-19）: 統括のコマンドは experimental として 0.19.0 に入る。この項目の確かめは 0.19.0 のリリースの後に行い、リリースを止めない。期限は外す。

## 3. 完了条件

- 次を実地で 1 回ずつ通す。手で起動してよく、routine と cron はまだ有効にしない: `coordinator collect`、`coordinator plan draft --commit`（計画の decision を prj-0000 に起票）、indie の `coordinator plan approve --commit`、`coordinator grant`（承認の参照つきで autopilot を付ける）、prj-0001 の `orchestrator night`（付けた項目だけが実行される）、次の `coordinator collect`。
- 計画の項目数が `daily_autopilot` の上限を超えないこと、承認の参照の無い項目には autopilot が付かないことを確かめる。
- 夜間実行の結果を各 project のオーケストレーターが確かめて close し、統括の次の `collect` に反映されることを確かめる。
- 通した結果を、段ごとの所要時間と止まった所とともに個票の対応結果に書く。直す所は別の項目として起票する。
- prj-0001 の夜間の routine（`rtn-night-approved-register`）と、統括の 2 つの routine を有効にするかを indie が決め、決定を対応結果に書く。
- オンボーディングの改善（PJR-5XXE）で起動時の動きが変わるため、その取り込み（PJR-2QDY）の後に通す。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
