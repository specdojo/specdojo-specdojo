---
specdojo:
  id: prj-0001:pjr-e2s4-docs-dev-all-projects-script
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
  registered_at: "2027-01-02T12:28:52Z"
---

# PJR-E2S4 specdojo-specdojo に、統括の全 project の文書をまとめて表示する起動 script を足す

## 1. 概要

今の docs:dev は公開サイトと同じ見た目にする設定を使うため、統括のまとめ表示にならない。0.24.0 の公開を待たずに使えるよう、隣の specdojo-cli の文書サイトで起動する script を別に足す

## 2. 入力

- 利用者（indie）が、0.24.0 を出す前に入れたいと求めた（2027-01-02）
- 確かめた事実: 統括 prj-0000 の作業ツリーで、specdojo-cli の `d78ab603` と同じ内容の文書サイトを起動し、prj-0000・prj-0001・prj-0002 の文書が開けた。公開済みの @specdojo/docs-site 0.13.4 には、まとめ表示が無い

## 3. 完了条件

- 統括 prj-0000 の作業ツリーで、1 つのコマンドで prj-0000・prj-0001・prj-0002 の文書がまとめて表示される。0.24.0 の公開前から使える。
- 今の `docs:dev` と、公開サイトの組み立ては変わらない。
- コンテナの外のブラウザから開ける（外へ公開しているポートは 5173 だけなので、`docs:dev` と同じ 5173 を使い、どちらか片方を動かす）。
- 共通の設定なので `main` から切ったブランチで直し、利用者の承認を得て `main` と各 project の統合ブランチに入っている。

## 4. 作業内容

| No  | 作業                                   | 担当                  | 状態 | メモ |
| --- | -------------------------------------- | --------------------- | ---- | ---- |
| 1   | script を足して実物で確かめる          | specdojo-orchestrator | open | -    |
| 2   | 承認を得て main と統合ブランチへ入れる | indie                 | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
