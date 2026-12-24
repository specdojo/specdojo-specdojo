---
specdojo:
  id: prj-0001:pjr-f5cm-tza8-triage-kata
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-24T21:17:47Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: register
---

# PJR-F5CM 要修正の指摘の照合: rulebook・recipe・カタログのひな形

## 1. 概要

採点で要修正になった型の重い指摘を原文と照らし、直しの一覧を作る。型は直さない

## 2. 入力

- PJR-TZA8 の要修正の指摘の照合は、2026-12-24 に indie が承認した。手直しは、直す内容の一覧を indie に見せてから行う
- 採点の記録と照らす文書は、この作業の範囲では読むだけにする

## 3. 完了条件

- 「対象」の 16 文書について、採点の記録（`docs/ja/projects/prj-0001/execution/grade/results/` の下の YAML）の `findings` のうち `severity` が `blocker` と `major` のものを、1 件ずつ文書の本文・参照先の文書・実装と照らしてある。`_TODO_` や `_ASSUMPTION_` が残ることだけを言う指摘は除く。
- 指摘ごとに、文書名、指摘の番号、判定、根拠（見たファイルと見出し、または実装のシンボル）、直す案を 1 文で、対応結果の表に書いてある。判定は「当たり」「一部だけ当たり」「外れ」「判断が要る」の 4 つとする。
- 指摘の文面や採点の点数を根拠にしない。原文を開いて確かめ、確かめられなかったものは「未確認」とし、理由を書く。
- 同じ原因の指摘（同じ文書の中の重なり、文書どうしの食い違いの両側、完成例と型で共通のもの）は 1 つの直しにまとめ、どの文書をそろえればよいかを書く。
- 「判断が要る」には、事実を新しく決めないと直せないもの、確定済み（`ready`）の文書の意味を変えるもの、担当・決裁者・方針を決めるものを入れ、選べる案を 2〜3 個とお勧めを書く。
- 直す優先の順（読み手が誤って動くもの、型の適用で必要な文書が漏れるもの、文書の間の食い違い、読みやすさ）で、直しの一覧をまとめてある。
- この個票のほかのファイルは変えない。文書・型・実装・設定の手直しはしない。手直しは indie が一覧を見てから別に行う。
- 変えた範囲の整形と Markdown の lint が通る。全件のテストは親の検証で確かめ、executor は流さない。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ |
| --- | ------------------------------------ | ---- | ---- | ---- |
| 1   | 対象の指摘を集める                   | DEV  | open | -    |
| 2   | 1 件ずつ本文・参照先・実装と照らす   | DEV  | open | -    |
| 3   | 直しの一覧と判断が要るものをまとめる | DEV  | open | -    |

### 対象

| 文書                                                                            | 指摘の件数 | 採点の記録                                                    |
| ------------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------- |
| `cli:docs/ja/specdojo/templates/dct-architecture-template.yaml`                 | 3          | `cli/specdojo.dct-architecture-template.yaml`                 |
| `cli:docs/ja/specdojo/templates/dct-business-acceptance-criteria-template.yaml` | 1          | `cli/specdojo.dct-business-acceptance-criteria-template.yaml` |
| `cli:docs/ja/specdojo/templates/dct-data-model-cdsd-template.yaml`              | 1          | `cli/specdojo.dct-data-model-cdsd-template.yaml`              |
| `cli:docs/ja/specdojo/templates/dct-data-model-cdt-template.yaml`               | 1          | `cli/specdojo.dct-data-model-cdt-template.yaml`               |
| `cli:docs/ja/specdojo/templates/dct-data-model-sld-template.yaml`               | 4          | `cli/specdojo.dct-data-model-sld-template.yaml`               |
| `cli:docs/ja/specdojo/templates/dct-external-interface-specs-template.yaml`     | 3          | `cli/specdojo.dct-external-interface-specs-template.yaml`     |
| `cli:docs/ja/specdojo/templates/dct-migration-planning-template.yaml`           | 4          | `cli/specdojo.dct-migration-planning-template.yaml`           |
| `cli:docs/ja/specdojo/templates/dct-non-functional-requirements-template.yaml`  | 1          | `cli/specdojo.dct-non-functional-requirements-template.yaml`  |
| `cli:docs/ja/specdojo/templates/dct-operations-template.yaml`                   | 1          | `cli/specdojo.dct-operations-template.yaml`                   |
| `cli:docs/ja/specdojo/rulebooks/dct-rulebook.md`                                | 1          | `cli/specdojo.dct-rulebook.yaml`                              |
| `cli:docs/ja/specdojo/templates/dct-system-acceptance-criteria-template.yaml`   | 2          | `cli/specdojo.dct-system-acceptance-criteria-template.yaml`   |
| `cli:docs/ja/specdojo/templates/dct-test-specs-template.yaml`                   | 1          | `cli/specdojo.dct-test-specs-template.yaml`                   |
| `cli:docs/ja/specdojo/rulebooks/pjr-rulebook.md`                                | 1          | `cli/specdojo.pjr-rulebook.yaml`                              |
| `cli:docs/ja/specdojo/recipes/prj-fact-ledger-recipe.md`                        | 3          | `cli/specdojo.prj-fact-ledger-recipe.yaml`                    |
| `cli:docs/ja/specdojo/rulebooks/prj-fact-ledger-rulebook.md`                    | 3          | `cli/specdojo.prj-fact-ledger-rulebook.yaml`                  |
| `cli:docs/ja/specdojo/recipes/prj-stakeholder-register-recipe.md`               | 3          | `cli/specdojo.prj-stakeholder-register-recipe.yaml`           |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
