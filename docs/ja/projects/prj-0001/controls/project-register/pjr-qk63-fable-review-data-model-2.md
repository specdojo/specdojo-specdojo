---
specdojo:
  id: prj-0001:pjr-qk63-fable-review-data-model-2
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: hard
  owner: QE
  registered_at: "2027-01-02T02:30:10Z"
  derived_from:
    - PJR-2F91
---

# PJR-QK63 概念モデルとデータ項目の定義の 22 文書を Fable でレビューする

## 1. 概要

22 文書をまとめて読み、食い違い・誤り・抜けを指摘にする。文書は変えない

## 2. 入力

- 対象: ccd-project-planning・ccd-sharing・ccd-task-execution・cdsd-planning・cdsd-execution・cdsd-sharing と、`bdd-*.yaml` の 16 文書（specdojo-cli の docs/ja/product/010-business-specs/020-data-model/）
- 見る順: 概念（ccd）→ 構造（cdsd）→ 項目（bdd）。項目・必須・値の範囲を docs/specdojo/schemas/ と src/ に照らす。同じ項目が文書ごとに違う意味や必須になっていないかを重く見る
- ready になった業務の流れの 54 文書（CDFD・業務イベント・BPS・BR）と、決定（PJR-AE64・PJR-Q4KD・PJR-M6XM）に合わせて見る。54 文書の側が誤りだと分かったときは、そう書く
- 採点で見つけにくい、文書どうし・実装との食い違いを重く見る。型の書式や言い回しは採点で見ているので、読み手が誤る場合だけ指摘する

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
