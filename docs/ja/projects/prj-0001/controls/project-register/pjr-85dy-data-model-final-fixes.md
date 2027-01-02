---
specdojo:
  id: prj-0001:pjr-85dy-data-model-final-fixes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: BA
  registered_at: "2027-01-02T07:07:31Z"
  derived_from:
    - PJR-A5GE
---

# PJR-85DY データモデルの未決事項に決める人と時機を書き、残る指摘を直す

## 1. 概要

PJR-A5GE の指摘 N-01〜N-10 を indie の承認した案で直す。差分の確かめの後に 32 文書を ready にする

## 2. 入力

- indie の承認（2027-01-02、対話で「全て推奨で進めて下さい」）: 下の 9 件の決める人と時機、N-07〜N-10 の直し、specdojo-orchestrator が差分を確かめた後に 32 文書をすべて `ready` にすること
- `cdsd-sharing` 費用・作業記録の記録単位と保管先: PO が、費用や作業時間を初めて報告に載せる前に決める
- `cdsd-sharing` 監視結果のうち人が確定する分の保管先・保持期間: PO が、監視結果を人が確定する運用を始める前に決める
- `cdsd-planning` 更新内容を確認する担当: PO が、計画の更新を 2 人以上で分担する前に決める
- `stsd-job-run` 実行中のまま残った試行の確定: ARC が、初めて見つかったときに決める
- `stsd-job-run` 記録済みの結果の訂正: ARC が、訂正が初めて必要になったときに決める
- `stsd-deliverable` の、状態変更の検証の要否と、降格・復帰・読み替えの規則: どちらも PO が決める。時機は今の記載のまま
- `ccd-task-execution` 実行タスクと run を辞書に定義するか: BA が ARC と（記載済み）、実行の記録の構造を次に変える前に決める
- `bdd-report-record` 週次以外の初回の開始日: PO が、週次以外の報告を初めて作る前に決める
- N-10 は、`bdd-exec-state` のキーに `project_id` を足して計画タスクとそろえる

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
