---
specdojo:
  id: prj-0001:pjr-555v-coordinator-move-test
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-13T12:05:20Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-FRTY
  depends_on:
    - PJR-QYGZ
    - PJR-4H83
---

# PJR-555V 統括の project を移せることの結合テストを作る

## 1. 概要

3 つの Git リポジトリで、同じ形で読む・同じ ID の取り違え・移した後の読み取りと付与・宣言の誤り・上限と承認を確かめる結合テストを作る

## 2. 入力

- 設計の正本: cli の feature/coordinator の specdojo:coordinator-orchestrator-guide（PJR-PFC7）の「子の todo の分け方の案」の 6 番。cli の変更は --integration-branch cli=feature/coordinator で統合する

## 3. 完了条件

- 一時のディレクトリに 3 つの Git リポジトリ（A: 統括の project と prj-0001、B: prj-0002 と、同じ ID の別の prj-0001、C: 移す先）を作る結合テストが、設計の文書の「移せることを確かめる結合テストの観点」の表の 6 つの観点（同じ形で読む・同じ ID の取り違え・移した後の読み取り・移した後の付与・宣言の誤り・上限と承認）をすべて確かめている。相手の CLI として `dist/specdojo.js` を起動する。
- 移す手順は設計の文書の「新しいリポジトリへ移す」のとおりに、テストの中でファイルの移動と設定の書き換えで行う（`project move` が点検だけのため）。手順に足りない点が見つかったら、設計の文書を直し、対応結果に書く。
- 既存の QYGZ・QP49・4H83 の結合テストと重なる確かめは、重ねずに参照する。
- 親の検証（`npm test`・`test-integration` を含む）が通る。`CHANGELOG.md` は変えない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
