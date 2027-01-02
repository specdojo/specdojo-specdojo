---
specdojo:
  id: prj-0001:pjr-c4yw-revalidate-on-integration-retry
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T00:26:07Z"
  derived_from:
    - PJR-M6XM
---

# PJR-C4YW schedule で統合だけをやり直す再開でも、取り込みの後に検査を流し直す

## 1. 概要

schedule のタスクの統合だけの再開は、統合先の変更を取り込んでも親の検証を流し直さず、commit の hook だけで統合する。登録項目の再開と同じ扱いにそろえる

## 2. 入力

- 決定: PJR-M6XM の「回答・結論」の表。案の全文は PJR-8WP9（D-01〜D-14）と PJR-V8PM（J-01〜J-07）の「人が決めること」の表
- 今の実装: cli:src/exec/run/schedule-integrate.ts（「merge integration target before integration retry」の周り）。そろえる先は登録項目の再開の処理
- 業務の文書（bps-parallel-sync-integration）は別の項目が直すので、ここでは変えない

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
