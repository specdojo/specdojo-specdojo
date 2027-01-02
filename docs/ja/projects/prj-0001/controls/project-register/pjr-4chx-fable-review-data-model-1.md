---
specdojo:
  id: prj-0001:pjr-4chx-fable-review-data-model-1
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
  registered_at: "2027-01-02T02:29:18Z"
  derived_from:
    - PJR-2F91
---

# PJR-4CHX 状態とコードの定義の 10 文書を Fable でレビューする

## 1. 概要

10 文書をまとめて読み、食い違い・誤り・抜けを指摘にする。文書は変えない

## 2. 入力

- 対象: stsd-deliverable・stsd-job-run・stsd-register-entry・stsd-routine-run・stsd-task-execution・cdt-deliverable-kind・cdt-exec-mode・cdt-register-type・cdt-role・cdt-routine-action-kind（specdojo-cli の docs/ja/product/010-business-specs/020-data-model/）
- 見る順: 状態定義（stsd）は、遷移ごとに src/ の実装と業務の流れの文書を照らす。コード定義（cdt）は、値の一覧が schema と src/ の値と過不足なく合うかを見る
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
