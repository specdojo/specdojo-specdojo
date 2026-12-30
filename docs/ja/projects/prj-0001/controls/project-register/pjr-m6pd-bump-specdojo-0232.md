---
specdojo:
  id: prj-0001:pjr-m6pd-bump-specdojo-0232
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: PM
  registered_at: "2026-12-30T14:15:05Z"
  due_on: null
  completed_at: "2026-12-30T14:27:43Z"
  conclusion: このリポジトリの specdojo を 0.23.2、docs-site を 0.13.3 に上げた
  derived_from:
    - PJR-24MP
---

# PJR-M6PD このリポジトリの specdojo を 0.23.2、docs-site を 0.13.3 に上げる

## 1. 概要

公開した安全の直しを、このリポジトリでも使う

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- 依存の `specdojo` が 0.23.2、`@specdojo/docs-site` が 0.13.3 になり、`npx specdojo --version` が 0.23.2 を返す
- 配布の写しの差分を確かめ、更新したもの・残したものと理由を対応結果に書いている
- 共通の設定は `main` から切ったブランチで直し、承認を得てから `main` と `develop` に取り込んでいる
- 取り込みの後に、起票の試し（`--dry-run`）と `catalog validate` が通る
- 文書サイトの開発用サーバーが、上げた後も起動する

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ |
| --- | ---------------------------------------- | ---- | ---- | ---- |
| 1   | 版上げ・配布の写しの差分をブランチで作る | PM   | done | -    |
| 2   | 差分を確かめて承認する                   | PO   | done | -    |
| 3   | 取り込み、動きを確かめる                 | PM   | done | -    |

## 5. 対応結果

2026-12-30 に、indie の承認を得て `ffbfcd052` を `main` と `develop` に取り込んだ。

- 依存: `specdojo` を 0.23.2、`@specdojo/docs-site` を 0.13.3 に上げた。
- 配布の写しの差分は無く、移行のお知らせも無い。
- 確かめたこと: `npx specdojo --version` は 0.23.2。`catalog validate` と起票の `--dry-run` は終了コード 0。文書サイトの開発用サーバーは、外からも受け付ける指定で起動した（Vite 6.4.6）。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
