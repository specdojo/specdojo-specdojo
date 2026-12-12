---
specdojo:
  id: prj-0001:pjr-h9jd-orchestrator-inbox
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-12T14:46:13Z"
  derived_from:
    - PJR-9C2B
  commit_type: feat
---

# PJR-H9JD project 間の受信箱と受け手のオーケストレーターの起こし方を作る（9C2B の B）

## 1. 概要

よそから来た未処理の項目を一覧にし、routine で受け手のオーケストレーターを非対話で起こして仕分け（question・handoff の起票、優先度の案）だけをさせる。autopilot の承認と close は人に残す

## 2. 入力

- PJR-9C2B の決定（2026-12-12、indie）: B から始め C（統括）を目標に段階的に進める。この todo は B にあたる
- 受け手に許すのは仕分け（question・handoff の起票、優先度の案）だけ。実行の承認（autopilot）と close は人に残す
- 統括の権限・上限・名簿の名前は B を回した後に別の decision で決めるため、この todo では入れない
- 受信箱の判定（よそから来た・未処理）の定義、コマンドと生成物の名前は executor が設計して個票の対応結果に記録してよい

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
