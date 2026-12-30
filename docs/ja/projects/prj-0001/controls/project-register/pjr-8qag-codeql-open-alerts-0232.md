---
specdojo:
  id: prj-0001:pjr-8qag-codeql-open-alerts-0232
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-30T13:53:13Z"
  due_on: null
  derived_from:
    - PJR-24MP
---

# PJR-8QAG main に残る CodeQL の警告 3 件の影響を確かめ、直すか閉じるかを決める

## 1. 概要

正規表現への値の埋め込み 2 件と、コマンドの起動 1 件の警告が main に残っているため

## 2. 入力

- 2026-12-30 の main（36fc04ea）で未対応の警告は 3 件。34 は 0.23.1 の main で、30 と 29 は 0.23.0 より前に出た。0.23.2 の PR で新しく出た警告は無い
- 場所: 34 は cli:src/register/item.ts の 316 行、30 は cli:src/exec/executor-outcome-checks.ts の 157 行、29 は cli:src/exec/parent-validation.ts の 670 行

## 3. 完了条件

- 警告 34・30・29 のそれぞれについて、外から渡った値で起きることと、影響の有無を根拠とともに書いている
- 直すものは、値を正規表現や起動の引数として安全に扱う形に直し、動きが変わらないことを自動テストで確かめている
- 直さないものは、理由と、GitHub で閉じるときの文案を書いている。GitHub での操作は人が行う
- 検査とテストの全体は親の検証で確かめる

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ |
| --- | -------------------------------- | ---- | ---- | ---- |
| 1   | 3 件の影響を確かめ、扱いを決める | DEV  | open | -    |
| 2   | 直すものを直し、テストを足す     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
