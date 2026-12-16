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

- `.devcontainer` の内容が `project/prj-0001/develop` と一致し、`git diff` で差が出ない。
- `.devcontainer` に `specdojo-prj-0002/packages` と `terrastruct.d2` の記述が残っていない。
- `devcontainer.json` を JSONC として読み込め、`prepare-workspace-volumes.sh` が `bash -n` の構文の検査を通る。
- dev container を作り直した後、`packages/` が作られず、`git status` に `packages` の差分が出ない（利用者が作り直し、オーケストレーターが確かめる）。

## 4. 作業内容

| No  | 作業                                                           | 担当                  | 状態 | メモ                                                             |
| --- | -------------------------------------------------------------- | --------------------- | ---- | ---------------------------------------------------------------- |
| 1   | `.devcontainer` の 2 ファイルを prj-0001 の develop に合わせる | specdojo-orchestrator | done | 保護された設定。利用者の承認済み（2026-12-16）。999138917 で反映 |
| 2   | dev container を作り直す                                       | 利用者                | open | 作業 1 の取り込みの後                                            |
| 3   | 作り直した後の `packages` の有無と差分を確かめる               | specdojo-orchestrator | open | -                                                                |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- [[prj-0001:pjr-dad0-attach-e2e-check|PJR-DAD0]]（起票の元）
