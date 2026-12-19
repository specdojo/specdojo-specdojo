---
specdojo:
  id: prj-0001:pjr-556r-release-v0-19-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-18T22:34:12Z"
  due_on: "2026-12-24"
---

# PJR-556R 0.19.0 をリリースする

## 1. 概要

オンボーディングの改善・update の見直し・登録簿の変化の通知の既定・register_sync の削除などを含む 0.19.0 を、skill prj-0001-release の手順で公開する。0.18.x から上げる前に移行を済ませる上げ方をリリースノートの冒頭に書く。

## 2. 入力

- 版の計画（indie、2026-12-17〜19）: 0.19.0 の項目は期限 12/24。英語化（PJR-CYHR）は 0.20.0。
- PJR-YZEV の確かめ（2026-12-18）: 0.18.0 の update では `register_sync` が残っても止まらずに 0.19.0 が入るため、リリースノートと CHANGELOG の冒頭で、先に npx specdojo@0.19.0 update --dry-run を流すよう書く（文案は PJR-YZEV の対応結果）。
- LP の照合（PJR-1Y83）は、最終の文書を site/next に push した後、リリースの前に行う。公開後に docs.specdojo.org の 200 を確かめる（PJR-EXZS の決定）。

公開の順番（PJR-PWQJ、2026-12-19）: 0.19.0 の specdojo update は npx @specdojo/update@latest を呼ぶ。specdojo 0.19.0 を公開する前に @specdojo/update 0.1.0 を npm に公開する（cli のタグ update-v0.1.0 で publish-update.yml が流れる）。npm の組織 specdojo への公開の権限と provenance の設定を確かめる。

LP（PJR-1Y83、2026-12-19）: 食い違いは prj-0002 の PJR-KF5F で直して公開する。リリースの CHANGELOG をまとめた後、0.19.0 の節が LP の記述（init の 2 問、Quick Start の紹介など）と食い違わないことを確かめ、公開後に LP の文書リンク 6 件が ja/ で 200 を返すことを確かめる（PJR-EXZS の決定）。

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
