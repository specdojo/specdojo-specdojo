---
specdojo:
  id: prj-0001:pjr-pz06-reflect-decisions-business-flow-4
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
  registered_at: "2027-01-02T00:28:41Z"
  derived_from:
    - PJR-M6XM
---

# PJR-PZ06 業務の流れの 4 分野目の文書に、決定 J-01〜J-07 を反映する

## 1. 概要

PJR-M6XM の決定を文書に書き、解けた未決の印を消す。承認済みの bds-progress-report に残る古い 2 行も直す

## 2. 入力

- 決定: PJR-M6XM の「回答・結論」の表。案の全文は PJR-8WP9（D-01〜D-14）と PJR-V8PM（J-01〜J-07）の「人が決めること」の表
- 残る直し: PJR-V8PM の N-01・N-02（bds-progress-report）、N-03（bps-parallel-sync-integration）
- cdfd-schedule と D-01〜D-14 は PJR-70QY が直すので触らない。cdfd-overview は P-13 の担当の行だけを直す
- J-07 は PJR-C4YW が、J-05 は PJR-4ZVF が実装を直す。文書には直した後の動きを書く

## 3. 完了条件

- J-01〜J-07 の 1 件ごとに、変えた文書と章、変えなかった場合はその理由が、対応結果の表にある。
- 決定で解けた `_UNDECIDED_`・`_ASSUMPTION_` が、対象の文書から消え、本文の規則・判定例・受入観点・図と説明が決定と合う。決定で解けない印は残し、残した理由が表にある。
- 決めた内容に関わるほかの文書（`stsd-deliverable`・`bac-deprecation`・システム化機能など）に、決定と食い違う記述が無い。読んで変えなかった文書も書いてある。
- `bds-progress-report` の「メモ / 将来課題」の 2 行が、今の状態（`bds-index` がある、Job の定義へ反映済み）と合う。
- 型（`docs/ja/specdojo`）と、文書の `status` は変えていない。決定に無い規則を足していない。足す必要があると分かった点は、残課題に書く。
- `catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ |
| --- | ------------------------------------ | ---- | ---- | ---- |
| 1   | 決定ごとに関わる文書を洗い出して直す | DEV  | open | -    |
| 2   | 残る直しを直す                       | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
