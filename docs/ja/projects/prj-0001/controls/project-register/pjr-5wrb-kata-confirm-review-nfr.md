---
specdojo:
  id: prj-0001:pjr-5wrb-kata-confirm-review-nfr
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T23:54:36Z"
  due_on: null
  block_reason: "no product changes in cli although the plan targets it; executor reported complete; next: specdojo exec run --register PJR-5WRB --worktree --resume --resume-from executor (add --executor-by `<nickname>`…"
  commit_type: docs
  commit_scope: kata
---

# PJR-5WRB 非機能要件の型 9 種を、確定の前に Fable で review する

## 1. 概要

確定を判断するために、Fable で型を全文読み、確定してよいか・直すか・決めることがあるかを分ける。

## 2. 入力

- 目的: indie が型を確定（`ready`）するかを決めるための、最後の読み込みである。型の採点（grade）は合格済みで、採点の繰り返しは求めない
- 進め方（indie の案、2026-12-28）: Fable で review し、問題がなければ確定していく。`ready` にするのは indie の判断の後で、この項目では行わない
- 対象の型: `nfr-index`・`nfr-availability`・`nfr-integrity`・`nfr-maintainability`・`nfr-operations`・`nfr-performance`・`nfr-reliability`・`nfr-security-safety`・`nfr-usability`
- 1 つの型は、`cli:docs/ja/specdojo/` の下の rulebook・recipe・sample・template の、ある物の組とする
- 型の決まりの正本: [[specdojo:rulebook-authoring-standard]]・[[specdojo:sample-authoring-standard]]・[[specdojo:template-authoring-standard]]・[[specdojo:kata-guide]]
- 前の採点の結果: project の `docs/ja/projects/prj-0001/execution/grade/results/cli/`

## 3. 完了条件

- 対象の型を 1 つずつ全文読み、次を確かめてある。
  - その型の成果物を初めて書く人（AI を含む）が、迷わず書けて、書いた物の良し悪しを判断できる。
  - rulebook・recipe・sample・template の間に矛盾が無い。sample が rulebook の決まりを満たす。
  - 隣の型と、書く内容の分担が重ならず、抜けが無い。用語と ID の決まりがそろっている。
  - 事実の誤り、実在しないコマンド・ファイル・項目への参照が無い。
  - 確定した後に変えると利用者が困る決まり（ID・ファイル名・必須の章・項目名）が、今のままでよい。
- 型ごとに、次の 3 つのどれかに判定し、1〜2 文の理由を付けてある。
  - 確定してよい: 直しが要らないか、確定の後で直しても利用者が困らない。
  - 直してから確定: 直す場所（ファイルと行）と、直し方の案がある。
  - indie が決める: 選ぶことがある。選択肢とお勧めがある。
- 直してから確定にするのは、書く人が間違える、矛盾している、後から変えると困る、のどれかに当たるときだけにする。言い回しや好みの指摘は載せない。
- 指摘は、該当の箇所を読み直して正しいことを確かめてある。
- 対応結果に、型ごとの判定の表と、直すことの一覧がある。型の要点（何を書く型か、主な決まり）を、indie が確定を判断できるように型ごとに 2〜3 文で書いてある。
- 調べるだけで、個票のほかのファイルは変えない。`status` も変えない。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
