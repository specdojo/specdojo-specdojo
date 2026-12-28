---
specdojo:
  id: prj-0001:pjr-bbr8-kata-confirm-batch-2
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: decided
  priority: high
  owner: PO
  registered_at: "2026-12-28T11:31:06Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-28T11:31:34Z"
  conclusion: 型 24 種を確定する。ifx-msg の sample は今のまま確定する。
  derived_from:
    - PJR-Q6ET
    - PJR-P6D6
---

# PJR-BBR8 外部接続・規約・用語・図の記法・設計・管理の型 24 種を確定する

## 1. 背景

確定の前の見直し（PJR-Q6ET・PJR-P6D6）で、23 種は確定してよい、`ifx-msg` は利用者の判断が要ると分かれた。入れる版は 0.23.0。

## 2. 検討した選択肢

| 決めること          | 候補                                                                          | 採った案 |
| ------------------- | ----------------------------------------------------------------------------- | -------- |
| 23 種               | 確定する / 見送る                                                             | 確定する |
| `ifx-msg` の sample | A: 未掲載の下書きという説明のまま確定する / B: 一覧の sample に行を足して直す | A        |

## 3. 決定内容

次の 24 種を確定（`ready`）する。

- 外部接続・規約・用語: `ifx-api`・`ifx-cmd`・`ifx-msg`・`cdr`・`dss`・`gl`
- 図の記法: `cdfd-d2`・`cdfd-d2-sequence`・`cdfd-mermaid`・`cdfd-mermaid-sequence`・`cnd-mermaid`・`cpd-mermaid`・`cxd-mermaid`・`stsd-mermaid`
- 設計・要件: `cnd`・`stsd`・`sysd`・`sac`・`trc-requirements-to-specs`
- 管理: `dct`・`mm`・`pr`・`prj-fact-ledger`・`pm-orchestrator-playbook`

`sysd` の sample は、確定の後に足す。見直しで残った気づき 3 件は PJR-7FDF で直す。

## 4. 採択理由

- _TODO_: 判断根拠を記載する。

## 5. 承認

- 承認者: indie（2026-12-28）。対話で「全て推奨でお願いします。」と答えた。

## 6. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
