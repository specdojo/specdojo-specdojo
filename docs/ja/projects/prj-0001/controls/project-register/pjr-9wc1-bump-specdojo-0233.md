---
specdojo:
  id: prj-0001:pjr-9wc1-bump-specdojo-0233
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: easy
  owner: PM
  registered_at: "2026-12-31T09:26:09Z"
  derived_from:
    - PJR-M9PX
---

# PJR-9WC1 specdojo を 0.23.3 に上げ、このリポジトリの Dev Container の直しを入れる

## 1. 概要

公開した 0.23.3 を使うようにし、アタッチのときに終了コード 127 で失敗する問題を、このリポジトリ自身の Dev Container でも直す

## 2. 入力

- 共通の設定は main の Pull Request で直す（indie の決定、2026-12-31）
- PJR-JR7E（無い検査の script）も同じ Pull Request に入れる

## 3. 完了条件

- `npx specdojo --version` が 0.23.3 を返す。
- Dev Container の 3 つのコマンドとスクリプトが、実行したフォルダに頼らずに動く。リビルドの後に indie が、アタッチして終了コード 127 の表示が出ないことを確かめている。
- `npm run validate:history-links` が動く（PJR-JR7E）。
- `main` から切ったブランチで直し、差分を indie が承認し、Pull Request で `main` に入っている。`project/prj-0001/develop`・`prj-0004`・`prj-0005` に取り込んである。
- 取り込みの後に、起票の `--dry-run` と `register build` が通る。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
