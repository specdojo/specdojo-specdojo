---
specdojo:
  id: prj-0001:pjr-32sg-upgrade-specdojo-0-22-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-28T02:02:04Z"
  due_on: null
  derived_from:
    - PJR-5TC5
  commit_type: chore
  commit_scope: deps
---

# PJR-32SG このリポジトリの specdojo を 0.22.2 へ上げ、許可の設定を取り込む

## 1. 概要

公開した 0.22.2 をこのリポジトリの作業で使い、agent の許可の設定から素の git diff・log・show・grep を外す。

## 2. 入力

- 0.22.2 は 2026-12-28 15:35 に公開した。0.22.1 は飛ばす
- 依存のファイルと許可の設定は保護された設定。利用者が 2026-12-28 に、run が終わったところで両方を取り込むことを承認した
- 写しのリポジトリで、0.22.0 からの版上げ・配布ファイルの差分（変わるのは onboarding の skill の 1 件）・移行の作業が無いことを確かめてある

## 3. 完了条件

- このリポジトリの `specdojo` の依存が 0.22.1 で、`npx specdojo --version` が 0.22.1 を示す。
- `specdojo update` が示す配布ファイルの差分を確かめ、取り込むものと取り込まないものを対応結果に書いてある。
- `exec validate` と `register build` が、更新の前と同じ結果になる。
- 動いている run が無いときに行い、commit してある。

- agent の許可の設定の変更（ブランチ `feature/prj-0001/perm-settings-0222`、2026-12-28 に利用者が承認）を、依存を上げた後に続けて取り込む。0.22.0 のままでは、agent が `specdojo git -- -C <path>` で製品の差分を読めず、素の `git diff` を外すと読み取りが細る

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
