---
specdojo:
  id: prj-0001:pjr-6e75-research-project
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2026-12-30T00:05:10Z"
  derived_from:
    - PJR-KD66
  depends_on:
    - PJR-KD66
    - PJR-CT5Q
---

# PJR-6E75 prj-0005 と specdojo-research を用意し、競合・普及の調査と移行の履歴の分析を移す

## 1. 概要

個票に収まる量を超えた調査の文書を、専用のリポジトリと project に移し、続けて更新できるようにする

## 2. 入力

- indie の依頼（2026-12-30）。競合の評価と比較、移行の履歴の分析（プロダクトとプロジェクトの分離など）を別のリポジトリに置く
- 競合状況の PJR-36QG は約 125 KB、普及の意義の PJR-6FV5 は約 64 KB ある
- 移行の履歴の元の記録は動かさない。分析だけを置く
- 調査を受けた決定と実装の項目は、prj-0001 の登録簿に残す
- GitHub のリポジトリを作る操作は indie が行う

## 3. 完了条件

- `specdojo-research` が GitHub に公開であり、調査の文書の置き方と、調べた日・出典の書き方が決まっている
- `prj-0005` の登録簿・名簿・設定があり、`orchestrator brief` と `register add --dry-run` が動く
- PJR-36QG と PJR-6FV5 の内容が文書として移り、個票には要点と参照先だけが残っている。元の内容に漏れが無い
- 移行の履歴の分析（プロダクトとプロジェクトの分離など）の下書きがあり、出典の commit と個票をたどれる
- 競合についての記述に、出典と調べた日があり、事実と自分たちの見方を分けて書いてある
- 公開していないリポジトリや個人の情報に由来する内容が入っていない

## 4. 作業内容

| No  | 作業                                          | 担当 | 状態 | メモ         |
| --- | --------------------------------------------- | ---- | ---- | ------------ |
| 1   | GitHub にリポジトリを作る                     | PO   | open | indie が行う |
| 2   | 文書の置き方を決め、prj-0005 の設定を用意する | PM   | open | -            |
| 3   | 競合・普及の調査を文書に移す                  | PM   | open | -            |
| 4   | 移行の履歴の分析の下書きを作る                | PM   | open | -            |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
