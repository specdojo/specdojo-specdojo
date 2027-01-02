---
specdojo:
  id: prj-0001:pjr-70qy-reflect-decisions-business-flow-2-3
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T00:27:50Z"
  block_reason: "executor validation failed or not run: lint:md / lint:fm / lint:d2 などの親の検証"
  derived_from:
    - PJR-M6XM
---

# PJR-70QY 業務の流れの 2・3 分野目の文書に、決定 D-01〜D-14 を反映する

## 1. 概要

PJR-M6XM の決定を文書に書き、解けた未決の印を消す。承認済みの bac-task-completion に残る 1 文も直す

## 2. 入力

- 決定: PJR-M6XM の「回答・結論」の表。案の全文は PJR-8WP9（D-01〜D-14）と PJR-V8PM（J-01〜J-07）の「人が決めること」の表
- 残る直し: PJR-8WP9 の N-02（bac-task-completion の BAC-06）、PJR-FG8N の F-11・F-12（cdfd-schedule）
- J-05 のうち cdfd-schedule の未決の行もここで直す。J-02 の cdfd-overview の P-13 は 4 分野目の項目が直すので触らない
- D-05 の U-02 は PJR-R9C2 が、J-05 は PJR-4ZVF が実装を直す。文書には直した後の動きを書く

## 3. 完了条件

- D-01〜D-14 の 1 件ごとに、変えた文書と章、変えなかった場合はその理由が、対応結果の表にある。
- 決定で解けた `_UNDECIDED_`・`_ASSUMPTION_` が、対象の文書から消え、本文の規則・判定例・受入観点・図と説明が決定と合う。決定で解けない印は残し、残した理由が表にある。
- 決めた内容に関わるほかの文書（状態定義・システム化機能・業務受入条件・`bes-index` など）に、決定と食い違う記述が無い。読んで変えなかった文書も書いてある。
- `bac-task-completion` の BAC-06 の 1 文（PJR-8WP9 の N-02）と、`cdfd-schedule` の 2 点（PJR-FG8N の F-11・F-12）が直っている。
- 型（`docs/ja/specdojo`）と、文書の `status` は変えていない。決定に無い規則を足していない。足す必要があると分かった点は、残課題に書く。
- `catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ |
| --- | ------------------------------------ | ---- | ---- | ---- |
| 1   | 決定ごとに関わる文書を洗い出して直す | DEV  | open | -    |
| 2   | 残る直し 3 点を直す                  | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
