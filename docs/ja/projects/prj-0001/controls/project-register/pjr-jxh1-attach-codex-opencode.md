---
specdojo:
  id: prj-0001:pjr-jxh1-attach-codex-opencode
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
  registered_at: "2026-12-14T16:51:12Z"
  derived_from:
    - PJR-S7N9
  depends_on:
    - PJR-481X
---

# PJR-JXH1 orchestrator attach で codex と opencode の待ち受けを見分ける

## 1. 概要

codex 0.177.4 と opencode 1.19.6 の実機の画面の録りから待ち受け・処理中の型を決め、attach-idle の表に足す。承認の確認と opencode の応答後の画面は仮の型

## 2. 入力

- PJR-9SCM の設計の「実装の分け方の案」の 3 段目。cli は feature/coordinator で統合する
- 2026-12-15、オーケストレーターが codex・opencode を node-pty で起動して画面を録った（codex 5 画面、opencode 3 画面。opencode は手元のモデルが応答を返さず応答後の画面が録れなかった）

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
