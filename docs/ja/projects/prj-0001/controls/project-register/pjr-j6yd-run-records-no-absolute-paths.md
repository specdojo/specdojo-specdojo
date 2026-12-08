---
specdojo:
  id: prj-0001:pjr-j6yd-run-records-no-absolute-paths
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-08T22:49:57Z"
  due_on: "2026-12-17"
---

# PJR-J6YD 実行記録に絶対パスを残さない

## 1. 概要

runner が `execution/` の下へ書く実行記録（`evidence.json`・各ログ・`job-run.json`・`exec/trials` など）に、worktree や cwd の絶対パスが残り、PC やフォルダ名が git に入る。主な経路は、親の検証のツールの出力、runner が JSON の値として書くパス、agent の出力である。今後の記録では、書く前にパスを印へ置き換え、読み戻す値は読むときに解決する。既存の記録は直さない。

## 2. 入力

- 2026-12-09 時点で prj-0001 の commit 済みの実行記録の約 3,800 ファイルに /workspaces/... の絶対パスがある。主に evidence.json（約 2,800）、executor.log、parent-validation の log、job-run.json、exec/events、exec/trials、watch/diagnoses。項目は `limit_worktree`・worktree・cwd など
- 利用者の方針: devcontainer では絶対パスでも問題ないため既存の記録は直さない。今後の記録で発生しないようにすればよい
- PJR-D209（worktree の npm link と C9ST のパスの直し）とは別の項目として扱う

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
