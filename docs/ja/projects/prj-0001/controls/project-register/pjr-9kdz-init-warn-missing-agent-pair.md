---
specdojo:
  id: prj-0001:pjr-9kdz-init-warn-missing-agent-pair
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-01T13:13:00Z"
  derived_from:
    - PJR-AE64
---

# PJR-9KDZ init で provider の agent の定義が足りないことを画面に出す

## 1. 概要

選んだ provider の原本に通常の executor か reporter の定義がないとき、今は何も知らせずに難易度ごとの割り当てから外す。続けたまま、足りないことを示す

## 2. 入力

- PJR-AE64 の No.2。入れる版は 0.24.0
- 場所は cli:src/init/exec-settings.ts の newExecDefaults と、既にある設定へ足す処理
- 最初に選んだ provider がこれに当たると、実行の案内も出ない（bps-init-optional の U-01）。案内が出ない理由も同じ表示で分かるようにする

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
