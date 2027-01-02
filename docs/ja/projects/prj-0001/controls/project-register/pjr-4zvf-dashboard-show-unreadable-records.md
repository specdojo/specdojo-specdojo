---
specdojo:
  id: prj-0001:pjr-4zvf-dashboard-show-unreadable-records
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
  registered_at: "2027-01-02T00:26:58Z"
  derived_from:
    - PJR-M6XM
---

# PJR-4ZVF 要対応の元になる記録を読めないとき、ダッシュボードに欠落を示す

## 1. 概要

要対応の一覧を作るときに記録を読めないと、空の一覧として表示し、該当なしと見分けられない。読めなかったことを表示に示す

## 2. 入力

- 決定: PJR-M6XM の「回答・結論」の表。案の全文は PJR-8WP9（D-01〜D-14）と PJR-V8PM（J-01〜J-07）の「人が決めること」の表
- 今の実装: cli:src/dashboard/action-required.ts などの catch で、読めない記録を空として扱っている
- 業務の文書（bps-reporting-monitoring-detection・cdfd-schedule）は別の項目が直すので、ここでは変えない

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
