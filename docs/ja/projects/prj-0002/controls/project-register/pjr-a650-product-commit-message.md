---
specdojo:
  id: prj-0002:pjr-a650-product-commit-message
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-26T13:28:30Z"
  completed_at: "2026-12-26T13:31:22Z"
  conclusion: specdojo-lp と specdojo-assets の commit・merge・ブランチ名を、Conventional Commits と git flow の形になるよう設定した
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
- `npx specdojo config show --project prj-0002` と `npx specdojo exec validate --project prj-0002` が、設定のエラーなしで終わる。変更したファイルが prettier の検査を通る。
- 導入済みの specdojo の書式の処理に今の設定を渡し、commit の題・merge commit の題・ブランチ名が一般的な形になることを確かめ、結果を対応結果に書く。
- 過去の commit は書き換えない。

## 4. 作業内容

| No  | 作業                                      | 担当 | 状態 | メモ                         |
| --- | ----------------------------------------- | ---- | ---- | ---------------------------- |
| 1   | 両方のリポジトリの設定に 4 つのキーを足す | DEV  | done | 8dc488ac3                    |
| 2   | 設定の検査と、書式の展開の結果を確かめる  | DEV  | done | 対応結果のとおり             |
| 3   | `project/prj-0002/develop` に取り込む     | DEV  | done | 0674eaf79。push はしていない |

## 5. 対応結果

オーケストレーターが直接対応した。`.specdojo/specdojo.config.json` の `specdojo-lp` と `specdojo-assets` に、`branch_template`・`commit_subject_template`・`merge_message_template`・`commit_body` を足した。

specdojo 0.20.0 の書式の処理に今の設定を渡して確かめた結果（両方のリポジトリで同じ）:

- ブランチ名: `feature/en-font-size`
- commit の題: 種類と範囲を指定した todo は `fix(en): 文字の大きさを直す`、指定のない todo は `feat: …`、指定のない issue は `fix: …`。本文に理由が入り、末尾に `Refs:` が付く
- merge commit の題: `Merge branch 'feature/en-font-size' into develop`

`config show` と `exec validate` は設定のエラーなしで終わり、変更したファイルは prettier の検査を通った。リポジトリ全体の `format:check` は、今回変えていない既存のファイル（`.remarkrc.yaml` など）で警告が出るため、完了条件を変更したファイルの検査に改めた。

残ること:

- 実際の `exec run` での commit は、次にプロダクトを変える項目を流したときに確かめる。
- 同じ項目を流し直すと、題の末尾に `(run 2)` が付く（既定の `rerun_commit`）。
- 種類を指定しない todo は `feat` になるため、文書や修正の todo では起票のときに `--commit-type` を指定する。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
