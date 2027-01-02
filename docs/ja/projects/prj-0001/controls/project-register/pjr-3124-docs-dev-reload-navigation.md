---
specdojo:
  id: prj-0001:pjr-3124-docs-dev-reload-navigation
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T09:32:45Z"
  depends_on:
    - PJR-SQC0
---

# PJR-3124 文書サイトの dev で、左のメニューと文書どうしのリンクを、画面のリロードで最新にする

## 1. 概要

文書の追加・削除や表示名・ID の変更の後、左のメニューと [[id]] のリンクは dev を起動し直すまで古い。リロードだけで最新になるようにする

## 2. 入力

- indie の指摘（2027-01-02）: 「メニューと文書どうしのリンクはリロードしたら見えるようになりませんか？」
- specdojo-orchestrator が読んで確かめた事実（VitePress 1.6.4、cli の `feature/coordinator-docs-dev`）: メニューと `[[id]]` の索引は `config.mts` の読み込み時に 1 回だけ作る。メニューは `/@siteData` という仮想のモジュールで画面へ渡り、本文の描画の結果は VitePress が内容とファイル名をキーに覚えておく。そのため、画面のリロードだけでは変わらない
- 設定のファイルが変わると VitePress はサーバー全体を作り直すが、写しと走査をやり直し、接続も切れる。文書が続けて増えるたびにこれを流すのは避ける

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
