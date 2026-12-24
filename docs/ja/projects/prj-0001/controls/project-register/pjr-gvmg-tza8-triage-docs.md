---
specdojo:
  id: prj-0001:pjr-gvmg-tza8-triage-docs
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
  registered_at: "2026-12-24T21:16:54Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-TZA8
  commit_type: docs
  commit_scope: register
---

# PJR-GVMG 要修正の指摘の照合: 仕様・ガイドなど

## 1. 概要

採点で要修正になった仕様・ガイド・リファレンス・プロジェクトの文書の重い指摘を原文と照らし、直しの一覧を作る。文書は直さない

## 2. 入力

- PJR-TZA8 の要修正の指摘の照合は、2026-12-24 に indie が承認した。手直しは、直す内容の一覧を indie に見せてから行う
- 採点の記録と照らす文書は、この作業の範囲では読むだけにする

## 3. 完了条件

- 「対象」の 56 文書について、採点の記録（`docs/ja/projects/prj-0001/execution/grade/results/` の下の YAML）の `findings` のうち `severity` が `blocker` と `major` のものを、1 件ずつ文書の本文・参照先の文書・実装と照らしてある。`_TODO_` や `_ASSUMPTION_` が残ることだけを言う指摘は除く。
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

| 文書                                                                                               | 指摘の件数 | 採点の記録                                                   |
| -------------------------------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------ |
| `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`                      | 6          | `cli/bac-task-completion.yaml`                               |
| `cli:docs/ja/product/010-business-specs/020-data-model/bdd-job-run.yaml`                           | 3          | `cli/bdd-job-run.yaml`                                       |
| `cli:docs/ja/product/010-business-specs/020-data-model/bdd-routine-definition.yaml`                | 1          | `cli/bdd-routine-definition.yaml`                            |
| `cli:docs/ja/product/010-business-specs/020-data-model/bdd-worktree-branch.yaml`                   | 4          | `cli/bdd-worktree-branch.yaml`                               |
| `cli:docs/ja/product/010-business-specs/040-user-interface-model/bds-progress-report.md`           | 3          | `cli/bds-progress-report.yaml`                               |
| `cli:docs/ja/product/010-business-specs/030-business-model/bes-task-ready-selected.md`             | 1          | `cli/bes-task-ready-selected.yaml`                           |
| `cli:docs/ja/product/010-business-specs/030-business-model/bps-deprecation-process.md`             | 2          | `cli/bps-deprecation-process.yaml`                           |
| `cli:docs/ja/product/010-business-specs/030-business-model/bps-init-required.md`                   | 5          | `cli/bps-init-required.yaml`                                 |
| `cli:docs/ja/product/010-business-specs/030-business-model/bps-register-resume-audit.md`           | 2          | `cli/bps-register-resume-audit.yaml`                         |
| `cli:docs/ja/product/010-business-specs/030-business-model/bps-reporting-monitoring-detection.md`  | 3          | `cli/bps-reporting-monitoring-detection.yaml`                |
| `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-completion.md`                 | 2          | `cli/bps-task-completion.yaml`                               |
| `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-judgment-integration.md`       | 2          | `cli/bps-task-judgment-integration.yaml`                     |
| `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-selection-preparation.md`      | 1          | `cli/bps-task-selection-preparation.yaml`                    |
| `cli:docs/ja/product/010-business-specs/020-data-model/ccd-project-planning.md`                    | 1          | `cli/ccd-project-planning.yaml`                              |
| `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-deprecation.md`                         | 1          | `cli/cdfd-deprecation.yaml`                                  |
| `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-exec-cycle.md`                          | 3          | `cli/cdfd-exec-cycle.yaml`                                   |
| `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-uc-schedule.md`                         | 1          | `cli/cdfd-uc-schedule.yaml`                                  |
| `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-execution.md`                          | 1          | `cli/cdsd-execution.yaml`                                    |
| `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-planning.md`                           | 2          | `cli/cdsd-planning.yaml`                                     |
| `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-sharing.md`                            | 1          | `cli/cdsd-sharing.yaml`                                      |
| `cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-exec-commands.md`            | 1          | `cli/clis-exec-commands.yaml`                                |
| `cli:docs/ja/product/030-architecture/010-c4/cnd-specdojo.md`                                      | 2          | `cli/cnd-specdojo.yaml`                                      |
| `cli:docs/ja/product/010-business-specs/060-glossary/gl-execution.yaml`                            | 3          | `cli/gl-execution.yaml`                                      |
| `cli:docs/ja/product/010-business-specs/060-glossary/gl-planning.yaml`                             | 1          | `cli/gl-planning.yaml`                                       |
| `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-ai-provider-cli.yaml`                    | 1          | `cli/ifx-cmd-ai-provider-cli.yaml`                           |
| `cli:docs/ja/product/020-external-interface-specs/ifx-file-agent-evidence.yaml`                    | 3          | `cli/ifx-file-agent-evidence.yaml`                           |
| `cli:docs/ja/product/020-external-interface-specs/ifx-index.yaml`                                  | 2          | `cli/ifx-index.yaml`                                         |
| `cli:docs/ja/product/090-operations/opr-agent-cli-update.md`                                       | 1          | `cli/opr-agent-cli-update.yaml`                              |
| `cli:docs/ja/product/010-business-specs/050-system-functions/sf-index.md`                          | 3          | `cli/sf-index.yaml`                                          |
| `cli:docs/ja/product/010-business-specs/050-system-functions/sf-task-execution.md`                 | 4          | `cli/sf-task-execution.yaml`                                 |
| `cli:docs/ja/specdojo/references/command-reference-deliverables.md`                                | 1          | `cli/specdojo.command-reference-deliverables.yaml`           |
| `cli:docs/ja/specdojo/references/command-reference-grade.md`                                       | 5          | `cli/specdojo.command-reference-grade.yaml`                  |
| `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`                                | 1          | `cli/specdojo.command-reference-orchestrator.yaml`           |
| `cli:docs/ja/specdojo/references/command-reference-register.md`                                    | 3          | `cli/specdojo.command-reference-register.yaml`               |
| `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`                                    | 3          | `cli/specdojo.coordinator-orchestrator-guide.yaml`           |
| `cli:docs/ja/specdojo/guides/docs-editing-guide.md`                                                | 2          | `cli/specdojo.docs-editing-guide.yaml`                       |
| `cli:docs/ja/specdojo/guides/exec-operation-guide.md`                                              | 2          | `cli/specdojo.exec-operation-guide.yaml`                     |
| `cli:docs/ja/specdojo/guides/multi-repository-guide.md`                                            | 4          | `cli/specdojo.multi-repository-guide.yaml`                   |
| `cli:docs/ja/specdojo/standards/reference-authoring-standard.md`                                   | 3          | `cli/specdojo.reference-authoring-standard.yaml`             |
| `cli:docs/ja/specdojo/standards/schema-versioning-standard.md`                                     | 3          | `cli/specdojo.schema-versioning-standard.yaml`               |
| `cli:docs/ja/specdojo/guides/use-case-guide.md`                                                    | 1          | `cli/specdojo.use-case-guide.yaml`                           |
| `cli:docs/ja/product/010-business-specs/020-data-model/stsd-deliverable.md`                        | 3          | `cli/stsd-deliverable.yaml`                                  |
| `cli:docs/ja/product/010-business-specs/020-data-model/stsd-register-entry.md`                     | 2          | `cli/stsd-register-entry.yaml`                               |
| `cli:docs/ja/product/010-business-specs/020-data-model/stsd-routine-run.md`                        | 2          | `cli/stsd-routine-run.yaml`                                  |
| `cli:docs/ja/product/010-business-specs/020-data-model/stsd-task-execution.md`                     | 6          | `cli/stsd-task-execution.yaml`                               |
| `cli:docs/ja/product/040-system-design/sysd-critical-flows.md`                                     | 1          | `cli/sysd-critical-flows.yaml`                               |
| `cli:docs/ja/product/040-system-design/sysd-index.md`                                              | 6          | `cli/sysd-index.yaml`                                        |
| `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-index.md`                             | 4          | `cli/tsd-index.yaml`                                         |
| `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-ollama-opencode.md`                   | 2          | `cli/tsd-ollama-opencode.yaml`                               |
| `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-omlx-opencode.md`                     | 1          | `cli/tsd-omlx-opencode.yaml`                                 |
| `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-omlx.md`                              | 1          | `cli/tsd-omlx.yaml`                                          |
| `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-data-model-ccd.yaml`                       | 4          | `prj-0001.dct-data-model-ccd.yaml`                           |
| `docs/ja/projects/prj-0001/030-project-management/pm-members.yaml`                                 | 1          | `prj-0001.pm-members.yaml`                                   |
| `docs/ja/projects/prj-0001/030-project-management/pm-organization.md`                              | 3          | `prj-0001.pm-organization.yaml`                              |
| `docs/ja/projects/prj-0001/020-project-definition/prj-charter.md`                                  | 1          | `prj-0001.prj-charter.yaml`                                  |
| `docs/ja/projects/prj-0001/020-project-definition/prj-success-criteria-and-acceptance-criteria.md` | 2          | `prj-0001.prj-success-criteria-and-acceptance-criteria.yaml` |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
