---
specdojo:
  id: prj-0001:pjr-aj6a-orchestrator-prompt-file-sync
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  registered_at: "2026-12-25T15:06:50Z"
  derived_from:
    - prj-0002:PJR-66SZ
---

# PJR-AJ6A orch:agy と orch:sol が読むオーケストレーターの指示書を配布の版にそろえる

## 1. 概要

antigravity と codex の起動（orch:agy・orch:sol）は独自のファイル .agents/specdojo-orchestrator.agent.md を読む。update --files-only の対象外のため 0.20.0 の本文が入らず、ほかの provider と指示がずれる。prj-0001 と prj-0002 の両方をそろえる

## 2. 入力

- 2026-12-26 の確認: .agents/specdojo-orchestrator.agent.md は prj-0001 と prj-0002 で同じ内容。最後の更新は prj-0001 の dfd54c78c（specdojo 0.18.0 に上げたとき）
- 2026-12-26 の確認: 配布の写し .specdojo/codex/orchestrator.md は update --files-only で 0.20.0 に更新される。0.20.0 で orchestrator launch --prompt-file（codex と antigravity）が使える
- 案（未決定）: package.json の orch:agy・orch:sol を --prompt-file で配布の写しを読む形に変え、独自のファイルをなくす。担当と期限は未定
- 仕分け（2026-12-26、specdojo-orchestrator）: 優先度の案は medium（今は medium）。理由: indie が 2026-12-26 に、担当 DEV・期限 12/28 で受け付け、差分の用意まで進めると決めた。prj-0002 側は prj-0002 のオーケストレーターに任せる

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
