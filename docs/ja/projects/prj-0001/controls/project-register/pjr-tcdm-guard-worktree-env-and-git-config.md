---
specdojo:
  id: prj-0001:pjr-tcdm-guard-worktree-env-and-git-config
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T18:10:15Z"
  due_on: null
  block_reason: "parent validation failed: cli:test-integration, cli:test-unit"
  derived_from:
    - PJR-4XW9
  depends_on:
    - PJR-A4ZY
  commit_type: fix
  commit_scope: exec
---

# PJR-TCDM 作業ツリーの環境変数のファイルと共有の Git の設定から、runner の git が外部のコマンドを起動しないようにする

## 1. 概要

agent が書いた環境変数や Git の設定が、止まる前の runner の git に効く見込みがある。再現を試し、効くなら塞ぐ。

## 2. 入力

- 由来: PJR-4XW9 の対応結果（2026-12-28）の「作業ツリーの環境変数のファイル」と残課題、監査 PJR-W3MW の S-09
- どちらもコードを読んで見つけたもので、実行では確かめられていない。先に再現を試す
- PJR-A4ZY が Git の状態の比較を変えるため、その後に進める
- 入れる版: 0.23.0

## 3. 完了条件

- runner が task の作業ツリーで流す `specdojo` と git に、作業ツリーの環境変数のファイルに agent が書いた `GIT_` で始まる名前や `NODE_OPTIONS` などが効かない。守り方の案（取り込む名前を絞る、作業ツリーのものを読まない、起動前後で比べる）を比べ、利用者が今そのファイルに置いている値への影響と、選んだ理由を対応結果に書く。
- agent が共有の Git の設定に `core.fsmonitor` を書き、同時に保護された設定も変えた場合に、記録のための git がそのスクリプトを起動しない。
- 上の 2 つを、一時の場所での実際の git で確かめるテストがある。
- 環境変数のファイルの中身を、記録・ログに出さない。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。保護された設定と配布する許可の設定の変更が要るときは、差分の案を対応結果と報告の `handoff` に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 実物の環境変数のファイルは読まない。確かめは、テストが一時の場所に作ったもので行う。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
