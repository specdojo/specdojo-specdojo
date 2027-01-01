---
specdojo:
  id: prj-0001:pjr-sr6q-reflect-business-flow-decisions-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-01T13:12:33Z"
  derived_from:
    - PJR-AE64
---

# PJR-SR6Q 7 つの判断を業務の流れの文書へ反映する

## 1. 概要

PJR-AE64 の決定を文書へ反映し、PJR-41G1 で見つかった参照のずれも直す

## 2. 入力

- PJR-AE64 の「回答・結論」の表
- PJR-41G1 の対応結果の「残課題」4 件（bac-register-lifecycle の参照先、bps-task-selection-preparation の未決、cdfd-exec-cycle の状態遷移の参照、カタログの bps-config-change-apply-verify の概要）
- No.2 の画面の表示は別の todo で実装する。文書には、表示まで実装された後の動きを書く

## 3. 完了条件

- PJR-AE64 の 7 点が、関係する文書（`cdfd-overview`・`cdfd-register`・`cdfd-project-config`・`bps-register-response`・`bps-register-resume-audit`・`bps-init-required`・`bps-init-optional`・`bps-config-change-*`・`stsd-register-entry` など）に反映され、決まった点の `_UNDECIDED_` が消えている。
- 未決で残す 3 点（検証の既定、ID が重複したときに移す側、「プロジェクトの追加」のプロセス ID）に、当面の扱いが書いてある。
- PJR-41G1 の残課題 4 件が直っている。
- 同じ決定について、文書どうしが食い違わない。図を変えたときは、番号と説明が一致している。
- 残った印の一覧と、`ready` にした後に困るかが、対応結果に書いてある。
- 対象の文書の `status` は変えていない。
- `catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業              | 担当 | 状態 | メモ |
| --- | ----------------- | ---- | ---- | ---- |
| 1   | 7 点を反映する    | DEV  | open | -    |
| 2   | 残課題 4 件を直す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
