---
specdojo:
  id: prj-0001:pjr-p6d6-kata-pre-confirm-recheck
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-28T10:04:41Z"
  due_on: "2026-12-30"
  derived_from:
    - PJR-BDKR
---

# PJR-P6D6 前に見直した型 18 種の直しを、確定の前に確かめる

## 1. 概要

確定を判断するために、Fable で型を全文読み、確定してよいか・直すか・決めることがあるかを分ける。

## 2. 入力

- 対象の型は `cdfd-d2`・`cdfd-d2-sequence`・`cdfd-mermaid`・`cdfd-mermaid-sequence`・`cnd`・`cnd-mermaid`・`cpd-mermaid`・`cxd-mermaid`・`stsd`・`stsd-mermaid`・`sysd`・`dct`・`mm`・`pr`・`prj-fact-ledger`・`pm-orchestrator-playbook`・`sac`・`trc-requirements-to-specs`
- 前の見直しは PJR-57RT と PJR-V3F0、直しは PJR-BDKR。前の指摘が直ったことと、直しで新しい矛盾が出ていないことを中心に確かめる。前に確定してよいと判定した型は、その後に変わった箇所だけを読めばよい
- 目的は、indie が型を確定（`ready`）するかを決めるための最後の読み込み。採点（grade）は合格済みで、採点の繰り返しは求めない。`ready` にするのは indie の判断の後で、この項目では行わない
- 1 つの型は、specdojo-cli の日本語の型のフォルダにある rulebook・recipe・sample・template の、ある物の組とする。無い物は、rulebook の宣言が省略なら「要るが、まだ無い」、`not-needed` なら「要らない」で、どちらも決定済みのため指摘しない
- 型の決まりの正本は [[specdojo:rulebook-authoring-standard]]・[[specdojo:recipe-authoring-standard]]・[[specdojo:sample-authoring-standard]]・[[specdojo:template-authoring-standard]]・[[specdojo:kata-guide]]

## 3. 完了条件

- 対象の型を 1 つずつ全文読み、次を確かめてある。
  - その型の成果物を初めて書く人（AI を含む）が、迷わず書けて、書いた物の良し悪しを判断できる。
  - rulebook・recipe・sample・template の間に矛盾が無い。sample が rulebook の決まりを満たす。
  - 隣の型と、書く内容の分担が重ならず、抜けが無い。用語と ID の決まりがそろっている。
  - 事実の誤り、実在しないコマンド・ファイル・項目への参照が無い。
  - 確定した後に変えると利用者が困る決まり（ID・ファイル名・必須の章・項目名）が、今のままでよい。
- 型ごとに「確定してよい」「直してから確定」「indie が決める」のどれかに判定し、1〜2 文の理由を付けてある。直す場所（ファイルと行）と直し方の案、選ぶことの選択肢とお勧めがある。
- 直してから確定にするのは、書く人が間違える、矛盾している、後から変えると困る、のどれかに当たるときだけにする。言い回しや好みの指摘は載せない。
- 指摘は、該当の箇所を読み直して正しいことを確かめてある。
- 対応結果に、型ごとの判定の表、直すことの一覧、型の要点（何を書く型か、主な決まり。型ごとに 2〜3 文）を書いてある。1 つの型を読み終えるたびに書き足す。
- 調べるだけで、個票のほかのファイルは変えない。`status` も変えない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
