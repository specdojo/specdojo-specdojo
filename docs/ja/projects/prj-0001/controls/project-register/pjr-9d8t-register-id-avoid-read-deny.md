---
specdojo:
  id: prj-0001:pjr-9d8t-register-id-avoid-read-deny
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-28T15:20:07Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-DE1B
---

# PJR-9D8T 採番した ID が読み取りの拒否の規則に当たるときに、別の ID を引く

## 1. 概要

PJR-DE1B の指摘 2。拒否に `*key*` などがあるリポジトリで PJR-KEY1 のような ID が付くと、agent が個票を読めない。起票の検査は仮の ID で調べるため気付かない

## 2. 入力

- `cli:src/register/create-commands.ts` の `ticketName` と `cli:src/register/topic-readability.ts` の `nameDeny`。仮の ID `PJR-0000` で調べている

## 3. 完了条件

- 採番した後の実際のファイル名が読み取りの拒否に当たるときは、当たらない ID を引き直す
- 引き直しても当たるときは、止めずに、原因の規則を示して警告する
- `--id` で ID を明示したときは引き直さず、警告する
- 上の場合分けのテストがある。対応結果に「CHANGELOG に書く事項」がある。全件のテストと lint は親の検証で確かめる

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ |
| --- | ---------------------------------- | ---- | ---- | ---- |
| 1   | 採番と検査の順を直し、テストを書く | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
