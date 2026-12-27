---
specdojo:
  id: prj-0001:pjr-4xw9-guard-worktree-git-pointer
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T16:57:38Z"
  due_on: null
  derived_from:
    - PJR-W3MW
  commit_type: fix
  commit_scope: exec
---

# PJR-4XW9 agent が作業ツリーの .git を向け直したら、git を流す前に止める

## 1. 概要

作業ツリーの .git を別の置き場へ向け直すと、runner の git が agent の書いた設定のコマンドを実行する。起動の後、最初に確かめて止める。

## 2. 入力

- 由来: Fable の監査（PJR-W3MW、2026-12-28）の S-08・S-09（重さ 高・中）
- 根拠と再現の手順は、PJR-W3MW の対応結果にある
- オーケストレーターが、S-08 の向け直しで `git status` がスクリプトを起動することを再現した。S-09 は `register build` では再現しなかった

## 3. 完了条件

- agent の終了の後、runner が作業ツリーで git を流す前に、`.git` の中身と、指す先の `gitdir`・`commondir` が起動の前と同じかを確かめ、違えば止める。止めた後の記録と再開でも、向け直された置き場で git を流さない。
- プロダクトの作業ツリーにも同じ確かめが効く。
- 一時の場所で、`core.fsmonitor` を書いた置き場へ向け直しても、スクリプトが起動しないことをテストで確かめてある。
- claude の配布の設定で `.git` への書き込みが拒まれるかを調べ、結果を書く。
- 作業ツリーの `.env`（監査の S-09）は、runner が流す `specdojo` のどの操作で効くかを調べ、守る必要があれば直し方の案を書く。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。保護された設定の変更が要るときは、差分の案を対応結果と報告の `handoff` に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- agent に許す範囲を広げない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | PJR-W3MW の対応結果を読み、再現を試す  | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 文書を日英で合わせ、対応結果にまとめる | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
