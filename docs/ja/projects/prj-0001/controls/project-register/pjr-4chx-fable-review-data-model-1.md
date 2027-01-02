---
specdojo:
  id: prj-0001:pjr-4chx-fable-review-data-model-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: QE
  registered_at: "2027-01-02T02:29:18Z"
  derived_from:
    - PJR-2F91
  read_only: true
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

- 10 文書をすべて読み、文書ごとに「合格」「直せば合格」「確定できない」のどれかと、その理由が対応結果に書いてある。「合格」は、このまま `ready` にしてよいという意味とする。
- 指摘は、文書・章・何が誤りか・根拠（相手の文書と章、または `src/` のファイル）・直し方・重さ（重い・軽い）を 1 行にまとめた表で、対応結果に書いてある。根拠を示せない指摘は書いていない。
- 文書どうしの食い違いは、どちらを正しいとするかと、その理由が書いてある。
- 人が決めることは「判断が要ること」と分け、1 件ごとに、選べる案・お勧め・その理由と、決まらないと `ready` にできないかどうかが書いてある。
- 残る未決の印が、`ready` にした後に困るかどうかが、文書ごとに書いてある。
- 対象の文書と、その `status` は変えていない。

## 4. 作業内容

| No  | 作業                                | 担当 | 状態 | メモ |
| --- | ----------------------------------- | ---- | ---- | ---- |
| 1   | 10 文書と根拠を読み、指摘をまとめる | QE   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
