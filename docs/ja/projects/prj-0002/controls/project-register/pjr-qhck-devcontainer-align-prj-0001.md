---
specdojo:
  id: prj-0002:pjr-qhck-devcontainer-align-prj-0001
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-15T23:05:45Z"
  derived_from:
    - prj-0001:PJR-DAD0
---

# PJR-QHCK dev container の設定を prj-0001 に合わせ、packages のマウントを外す

## 1. 概要

リポジトリの分割で無くなった packages への node_modules のマウント 3 つと、古い D2 拡張の ID が prj-0002 の .devcontainer に残る。prj-0002 から開いて作り直すと packages の大量の差分が再び出るため、prj-0001 の develop と同じ形に直す

## 2. 入力

- 直す点は 2 つ。devcontainer.json の mounts と prepare-workspace-volumes.sh の `PACKAGE_DIRS` から specdojo-prj-0002/packages の docs-site・docs-lint・vscode-specdojo を外す。VS Code の拡張 terrastruct.d2 を d2lang.d2lang に替える
- 手本は prj-0001 の統合ブランチ project/prj-0001/develop の .devcontainer。2026-12-16 の時点で、prj-0002 との差はこの 2 点だけ（マウントを外した commit は 859ed0a20）
- .devcontainer は保護された設定のため、変更の前に利用者の承認を得る。この起票は登録簿の変化の通知（orchestrator attach）の実地の確かめを兼ねる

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
