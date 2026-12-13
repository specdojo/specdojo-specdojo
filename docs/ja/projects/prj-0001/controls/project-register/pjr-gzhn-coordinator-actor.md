---
specdojo:
  id: prj-0001:pjr-gzhn-coordinator-actor
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-13T12:03:55Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-FRTY
---

# PJR-GZHN 統括の予約名 coordinator-orchestrator と許す操作を足す

## 1. 概要

予約名 coordinator-orchestrator を足し、予約名ごとに許す操作の表で登録簿の各コマンドを絞り、exec の --by では受け付けない

## 2. 入力

- 設計の正本: cli の feature/coordinator の specdojo:coordinator-orchestrator-guide（PJR-PFC7）の「子の todo の分け方の案」の 1 番。cli の変更は --integration-branch cli=feature/coordinator で統合する

## 3. 完了条件

- `coordinator-orchestrator` が登録簿の予約名（`RESERVED_REGISTER_ACTORS`）に足され、登録簿の `--by` で受け付けられる。
- 予約名ごとに許す操作の表を持つ形になり、`coordinator-orchestrator` に許すのは設計の文書の「許さない操作を止める場所」と「予約名 `coordinator-orchestrator` の扱い」のとおり（他の project への `add` の todo・question・note、`update` の `--autopilot approved|-`、統括の project の中の epic・decision・todo の起票と `update`）だけで、close・reject・defer・reopen など他の操作は記帳の前に終了コード 1 で拒否される。`--approval-ref` は 4 番の子で足すため、この項目では扱わない。
- 既存の予約名（`SpecDojo`・`specdojo-orchestrator`・`night-orchestrator`）は今の振る舞いのまま全部の操作を許す。
- exec の記帳の `--by`（`assertValidExecActor`）は `coordinator-orchestrator` を拒否する。
- 単体テストで、許す操作・拒否する操作・既存の予約名の振る舞い・exec での拒否を確かめている。
- オーケストレーターの本文の `--by` の予約名の記述に足す文の案が、個票の対応結果と報告の `handoff` に書かれている（本文と各環境のラッパーは保護された設定を含むため executor は変えない）。コマンドリファレンス・登録簿運用ガイドの予約名の説明が直されている。
- 親の検証（`npm test` を含む）が通る。`CHANGELOG.md` は変えず、対応結果に区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
