---
specdojo:
  id: prj-0001:pjr-50zm-fable-recheck-decisions-reflected
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: QA
  registered_at: "2027-01-02T00:30:44Z"
  derived_from:
    - PJR-2F91
  depends_on:
    - PJR-70QY
    - PJR-PZ06
    - PJR-R9C2
    - PJR-C4YW
    - PJR-4ZVF
  read_only: true
---

# PJR-50ZM 決定を反映した 14 文書と変えた文書を、Fable で見直す

## 1. 概要

決定の反映と実装の直しの後に、14 文書が ready にできるかを Fable が確かめる。文書は変えない

## 2. 入力

- 決定: PJR-M6XM の「回答・結論」の表。案の全文は PJR-8WP9（D-01〜D-14）と PJR-V8PM（J-01〜J-07）の「人が決めること」の表
- 対象: 14 文書（bes-index、bps-task-selection-preparation、bps-task-completion、br-actor-assignment、br-execution-result-judgment、br-review-verdict、cdfd-schedule、bes-routine-due、bes-derived-content-requested、br-routine-action-routing、bps-deprecation-storage、br-deprecation-route-selection、bps-parallel-sync-integration、br-branch-integration-direction）と、PJR-70QY・PJR-PZ06 が変えた文書
- 前例と書き方: PJR-8WP9、PJR-V8PM

## 3. 完了条件

- 22 点の決定の 1 件ごとに、文書と実装に正しく入ったか（入った・入っていない・食い違いがある）と、確かめた箇所が表にある。
- 14 文書は全文を読み、「今すぐ `ready` にできる」「直しが要る」「決定の後」のどれかと理由が表にある。残る未決の印には、当面の扱いがあるかを書いてある。
- 変えた文書と、その章を参照する文書に、新しい誤りや食い違いがあるかを書いてある。図は番号と説明の対応も見ている。
- 承認済み（`ready`）の文書に入った変更は、文書ごとに変わった点と、決定どおりかを表にしてある。
- 対象の文書は変えていない。

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ |
| --- | ------------------------------ | ---- | ---- | ---- |
| 1   | 決定と実装・文書を照らす       | QA   | open | -    |
| 2   | 14 文書を読んで判定する        | QA   | open | -    |
| 3   | 確定済みの文書の変更を表にする | QA   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
