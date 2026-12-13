---
specdojo:
  id: prj-0001:pjr-j38e-coordinator-dashboard
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-13T12:05:53Z"
  due_on: "2026-12-24"
  block_reason: "parent validation failed: cli:lint-ts"
  derived_from:
    - PJR-FRTY
  depends_on:
    - PJR-QYGZ
---

# PJR-J38E 複数の project の dashboard を作る

## 1. 概要

coordinator collect の結果を使い、project をまたいで進み具合を見る表示を作る

## 2. 入力

- 設計の正本: cli の feature/coordinator の specdojo:coordinator-orchestrator-guide（PJR-PFC7）の「子の todo の分け方の案」の 8 番。cli の変更は --integration-branch cli=feature/coordinator で統合する

## 3. 完了条件

- `coordinator collect` の結果を使い、管理する project をまたいで進み具合を見る表示を作る。既存の `dashboard build` を広げるか、統括の project の generated に新しいビューを作るかを executor が決め、理由を対応結果に書く。
- 表示に、project ごとの open・in-progress・waiting・review の件数、期限を過ぎた項目、依存で止まっている項目、autopilot の付いた項目、受信箱の未仕分けの件数が出る。
- 同じ ID の別のリポジトリの project を別の行として表示する。
- 単体テストで表示の中身を確かめている。
- コマンドリファレンスと設計の文書の該当の節が直されている。
- 親の検証（`npm test` を含む）が通る。`CHANGELOG.md` は変えず、対応結果に区分と行の文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
