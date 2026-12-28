---
specdojo:
  id: prj-0001:pjr-15mw-release-0222
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-28T04:34:13Z"
  due_on: "2026-12-29"
---

# PJR-15MW 0.22.2 を公開する

## 1. 概要

0.22.1 までの不具合の直しと、agent の実行の守りの強化をまとめたパッチを、hotfix/0.22.2 から公開する。中身は、取り込んだ直しと許可の設定（PJR-VZNZ）で、変更履歴と移行の注意は書いてある。

## 2. 入力

- 送信・PR・merge・公開は利用者の承認を得て行う。取り込む直しの一覧は 2026-12-28 に利用者が承認した

## 3. 完了条件

- `hotfix/0.22.2` の先端で、全件テスト・型検査・schema の検査が通っている
- 組み立てたパッケージを、新しいリポジトリと 0.22.1 から上げたリポジトリに入れ、`doctor` と `specdojo update --files-only` が案内どおり動く
- 利用者の承認を得て `hotfix/0.22.2` を送り、`main` への PR を作り、GitHub の検査が通っている
- npm の `latest` が 0.22.2 で、provenance が付いている
- 公開した版を、新しいリポジトリと 0.22.1 から上げたリポジトリに入れて確かめてある
- `main` を cli の `develop` に取り込んである

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

- 2026-12-28 13:52: 利用者の承認で `hotfix/0.22.2`（696b9455、20 件）を送り、`main` への PR を作った。merge と公開は次の承認で行う

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
