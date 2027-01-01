---
specdojo:
  id: prj-0001:pjr-jh5t-align-cleanup-failure-docs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-01T15:59:12Z"
  derived_from:
    - PJR-GVF5
  depends_on:
    - PJR-GVF5
---

# PJR-JH5T 作業場所の片付けに失敗したときの扱いの記述を、実装に合わせる

## 1. 概要

bps-parallel-main-promotion の E-01 と bps-task-judgment-integration の S-06 は「完了を取り消さず警告」と書くが、実装は schedule と登録項目で扱いが違う。帳票仕様の週報の定期実行の記述も古い

## 2. 入力

- PJR-GVF5 の対応結果の「残課題」の 3 つ目と 4 つ目
- schedule で統合だけをやり直す再開が検査を流し直さない件（同じ「残課題」の 2 つ目）は indie が決めるので変えない

## 3. 完了条件

- `bps-parallel-main-promotion` の `E-01` と `bps-task-judgment-integration` の `S-06` が、作業場所の片付けの失敗（schedule と登録項目）と、枝の削除の失敗を分けて書き、`src/` の実装と合う。根拠のファイルが対応結果にある。
- 同じことを書いているほかの文書（CDFD・業務受入条件・状態定義）も合っている。変えた文書と、読んで変えなかった文書が対応結果にある。
- `bds-progress-report` の、削除済みの `rtn-weekly-report` があるように書いた 3 か所が直っている。
- 対象の文書の `status` は変えていない。`catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ |
| --- | ------------------------------------ | ---- | ---- | ---- |
| 1   | 片付けの失敗の扱いを実装で調べて直す | DEV  | open | -    |
| 2   | 帳票仕様の古い記述を直す             | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
