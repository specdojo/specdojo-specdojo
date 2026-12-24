---
specdojo:
  id: prj-0001:pjr-4zz7-tza8-triage-samples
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
  registered_at: "2026-12-24T21:17:20Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: register
---

# PJR-4ZZ7 要修正の指摘の照合: 完成例

## 1. 概要

採点で要修正になった完成例の重い指摘を原文と照らし、直しの一覧を作る。文書は直さない

## 2. 入力

- PJR-TZA8 の要修正の指摘の照合は、2026-12-24 に indie が承認した。手直しは、直す内容の一覧を indie に見せてから行う
- 採点の記録と照らす文書は、この作業の範囲では読むだけにする

## 3. 完了条件

- 「対象」の 41 文書について、採点の記録（`docs/ja/projects/prj-0001/execution/grade/results/` の下の YAML）の `findings` のうち `severity` が `blocker` と `major` のものを、1 件ずつ文書の本文・参照先の文書・実装と照らしてある。`_TODO_` や `_ASSUMPTION_` が残ることだけを言う指摘は除く。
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

| 文書                                                                                  | 指摘の件数 | 採点の記録                                                              |
| ------------------------------------------------------------------------------------- | ---------- | ----------------------------------------------------------------------- |
| `cli:docs/ja/specdojo/samples/atc-index-sample.md`                                    | 1          | `cli/specdojo.atc-index-sample.yaml`                                    |
| `cli:docs/ja/specdojo/samples/atc-sample.md`                                          | 1          | `cli/specdojo.atc-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/bdd-sample.yaml`                                        | 1          | `cli/specdojo.bdd-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/bes-sample.md`                                          | 1          | `cli/specdojo.bes-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/bps-sample.md`                                          | 1          | `cli/specdojo.bps-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/cbt-test-code-sample.md`                                | 1          | `cli/specdojo.cbt-test-code-sample.yaml`                                |
| `cli:docs/ja/specdojo/samples/cdfd-uc-sample.md`                                      | 2          | `cli/specdojo.cdfd-uc-sample.yaml`                                      |
| `cli:docs/ja/specdojo/samples/cop-index-sample.md`                                    | 1          | `cli/specdojo.cop-index-sample.yaml`                                    |
| `cli:docs/ja/specdojo/samples/cop-sample.md`                                          | 6          | `cli/specdojo.cop-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/cpd-sample.md`                                          | 1          | `cli/specdojo.cpd-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/dct-sample.yaml`                                        | 2          | `cli/specdojo.dct-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/dss-sample.md`                                          | 1          | `cli/specdojo.dss-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/gl-sample.yaml`                                         | 5          | `cli/specdojo.gl-sample.yaml`                                           |
| `cli:docs/ja/specdojo/samples/ifd-sample.md`                                          | 2          | `cli/specdojo.ifd-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/ifx-msg-sample.yaml`                                    | 2          | `cli/specdojo.ifx-msg-sample.yaml`                                      |
| `cli:docs/ja/specdojo/samples/imp-test-sample.md`                                     | 3          | `cli/specdojo.imp-test-sample.yaml`                                     |
| `cli:docs/ja/specdojo/samples/kinuya-accounting-bes-advisor-report-sent-sample.md`    | 1          | `cli/specdojo.kinuya-accounting-bes-advisor-report-sent-sample.yaml`    |
| `cli:docs/ja/specdojo/samples/kinuya-accounting-br-receivable-check-sample.md`        | 1          | `cli/specdojo.kinuya-accounting-br-receivable-check-sample.yaml`        |
| `cli:docs/ja/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md`            | 3          | `cli/specdojo.kinuya-accounting-prj-fact-ledger-sample.yaml`            |
| `cli:docs/ja/specdojo/samples/mtp-sample.md`                                          | 3          | `cli/specdojo.mtp-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/nfr-integrity-sample.md`                                | 1          | `cli/specdojo.nfr-integrity-sample.yaml`                                |
| `cli:docs/ja/specdojo/samples/nfr-maintainability-sample.md`                          | 4          | `cli/specdojo.nfr-maintainability-sample.yaml`                          |
| `cli:docs/ja/specdojo/samples/nfr-performance-sample.md`                              | 1          | `cli/specdojo.nfr-performance-sample.yaml`                              |
| `cli:docs/ja/specdojo/samples/nfr-reliability-sample.md`                              | 2          | `cli/specdojo.nfr-reliability-sample.yaml`                              |
| `cli:docs/ja/specdojo/samples/opd-access-control-sample.md`                           | 1          | `cli/specdojo.opd-access-control-sample.yaml`                           |
| `cli:docs/ja/specdojo/samples/opr-support-sample.md`                                  | 4          | `cli/specdojo.opr-support-sample.yaml`                                  |
| `cli:docs/ja/specdojo/samples/otp-index-sample.md`                                    | 2          | `cli/specdojo.otp-index-sample.yaml`                                    |
| `cli:docs/ja/specdojo/samples/otp-sample.md`                                          | 2          | `cli/specdojo.otp-sample.yaml`                                          |
| `cli:docs/ja/specdojo/samples/pm-communication-plan-sample.md`                        | 1          | `cli/specdojo.pm-communication-plan-sample.yaml`                        |
| `cli:docs/ja/specdojo/samples/pm-orchestrator-playbook-sample.md`                     | 4          | `cli/specdojo.pm-orchestrator-playbook-sample.yaml`                     |
| `cli:docs/ja/specdojo/samples/pm-plan-sample.md`                                      | 3          | `cli/specdojo.pm-plan-sample.yaml`                                      |
| `cli:docs/ja/specdojo/samples/pr-sample.md`                                           | 1          | `cli/specdojo.pr-sample.yaml`                                           |
| `cli:docs/ja/specdojo/samples/prj-assumptions-constraints-dependencies-sample.md`     | 2          | `cli/specdojo.prj-assumptions-constraints-dependencies-sample.yaml`     |
| `cli:docs/ja/specdojo/samples/prj-charter-sample.md`                                  | 1          | `cli/specdojo.prj-charter-sample.yaml`                                  |
| `cli:docs/ja/specdojo/samples/prj-comparison-of-alternatives-sample.md`               | 1          | `cli/specdojo.prj-comparison-of-alternatives-sample.yaml`               |
| `cli:docs/ja/specdojo/samples/prj-stakeholder-register-sample.md`                     | 2          | `cli/specdojo.prj-stakeholder-register-sample.yaml`                     |
| `cli:docs/ja/specdojo/samples/prj-success-criteria-and-acceptance-criteria-sample.md` | 5          | `cli/specdojo.prj-success-criteria-and-acceptance-criteria-sample.yaml` |
| `cli:docs/ja/specdojo/samples/sf-sample.md`                                           | 2          | `cli/specdojo.sf-sample.yaml`                                           |
| `cli:docs/ja/specdojo/samples/stsd-sample.md`                                         | 1          | `cli/specdojo.stsd-sample.yaml`                                         |
| `cli:docs/ja/specdojo/samples/sysd-critical-flows-sample.md`                          | 1          | `cli/specdojo.sysd-critical-flows-sample.yaml`                          |
| `cli:docs/ja/specdojo/samples/uis-sample.md`                                          | 1          | `cli/specdojo.uis-sample.yaml`                                          |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
