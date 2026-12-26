---
specdojo:
  id: prj-0002:pjr-a650-product-commit-message
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-26T13:28:30Z"
  commit_type: chore
  commit_scope: config
---

# PJR-A650 プロダクトの commit と merge のメッセージを一般的な形にする

## 1. 概要

specdojo-lp と specdojo-assets で、AI の実行が作る commit の題が exec(register PJR-XXXX) になっている。Conventional Commits と git flow の一般的な形になるよう、repos の設定を足す

## 2. 入力

- 利用者の依頼（2026-12-26）: specdojo-lp の commit メッセージを、OpenFisca-Japan のように、git flow として分かりやすい一般的な形にしたい。ブランチ名は今のままでよい
- 利用者の承認（2026-12-26）: 両方のリポジトリに次を足す。`branch_template` は `feature/{topic}`、`commit_subject_template` は `{type}({scope}): {title}`、`merge_message_template` は `Merge branch '{branch}' into {target}`、`commit_body` は true。手元の develop に取り込み、push はしない
- 原因: repos に書式の設定が無く、既定の `exec(register {id}): {title}` が commit と merge の両方に使われていた。specdojo-lp の develop では 136 件中 82 件がこの題になっている

## 3. 完了条件

- `.specdojo/specdojo.config.json` の `specdojo-lp` と `specdojo-assets` の両方に、`branch_template`・`commit_subject_template`・`merge_message_template`・`commit_body` があり、値が入力のとおりである。統合の方式（`integration_strategy`）は足さず、既定の `merge` のままにする。
- `npx specdojo config show --project prj-0002` と `npx specdojo exec validate --project prj-0002` が、設定のエラーなしで終わる。`npm run format:check` が通る。
- 導入済みの specdojo の書式の処理に今の設定を渡し、commit の題・merge commit の題・ブランチ名が一般的な形になることを確かめ、結果を対応結果に書く。
- 過去の commit は書き換えない。

## 4. 作業内容

| No  | 作業                                      | 担当 | 状態 | メモ          |
| --- | ----------------------------------------- | ---- | ---- | ------------- |
| 1   | 両方のリポジトリの設定に 4 つのキーを足す | DEV  | open | -             |
| 2   | 設定の検査と、書式の展開の結果を確かめる  | DEV  | open | -             |
| 3   | `project/prj-0002/develop` に取り込む     | DEV  | open | push はしない |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
