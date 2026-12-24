---
specdojo:
  id: prj-0001:pjr-gvmg-tza8-triage-docs
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-24T21:16:54Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T21:53:28Z"
  conclusion: 仕様・ガイドなど 56 文書の重い指摘 133 件を原文と照らし、直し 40 件と判断が要る問い 17 件にまとめた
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

| No  | 作業                                 | 担当 | 状態 | メモ                                                |
| --- | ------------------------------------ | ---- | ---- | --------------------------------------------------- |
| 1   | 対象の指摘を集める                   | DEV  | done | 56 文書の 133 件。`_TODO_` だけを言う 2 件は除いた  |
| 2   | 1 件ずつ本文・参照先・実装と照らす   | DEV  | done | 当たり 69、一部だけ当たり 19、外れ 0、判断が要る 45 |
| 3   | 直しの一覧と判断が要るものをまとめる | DEV  | done | 直し 40 件（R-01〜R-40）、判断 17 件（Q-01〜Q-17）  |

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

### 5.1. まとめ

56 文書の重い指摘 133 件を、文書の本文・参照先・実装と照らした。文書・型・実装・設定は直していない。

| 判定           | 件数 |
| -------------- | ---- |
| 当たり         | 69   |
| 一部だけ当たり | 19   |
| 外れ           | 0    |
| 判断が要る     | 45   |

- 除いた指摘は 2 件（`cdsd-planning` F017、`cdsd-sharing` F022）。どちらも `_TODO_` が残ることだけを言う。
- 先に直すとよいのは、手順やコマンドの説明が実装と違うもの（R-01〜R-16）である。
- 判断が要る 45 件は 17 の問い（Q-01〜Q-17）にまとまる。このうち、ほかの直しを止めているのは Q-01〜Q-05 である。
- `ready` の文書を直すものは、事実に合わせるだけの場合も、直しの前に人の了承を得る。

「判断が要る」に入れた指摘も、食い違いや不足そのものは原文で確かめてある。決めないと直しの向きが定まらないため、この判定にした。

### 5.2. 直しの一覧（優先の順）

「対象の指摘」は、文書名と採点の記録の番号である。

#### 5.2.1. 読み手が誤って動くもの

| No   | 直すこと                                                                                                                                       | そろえる文書                                     | 対象の指摘                         |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ---------------------------------- |
| R-01 | 対象は「1 件だけ必須」の説明に、`cross-deliverable-check` は 2 件以上という例外を足す                                                          | `exec-operation-guide`                           | F001・F007                         |
| R-02 | 表の中の wikilink の区切りについて、古い禁止と制限の説明を消す                                                                                 | `docs-editing-guide`（`ready`）                  | F006・F008                         |
| R-03 | 未 commit の成果は `exec-backup/` のブランチへ退避されることと、ignore 済みのファイルは退避されないことを書く                                  | `clis-exec-commands`（`ready`）                  | F003                               |
| R-04 | 「対象は 1 件だけ」の段落を消し、複数の対象と `domain:`・`track:` の説明にまとめる                                                             | `command-reference-register`                     | F002・F006                         |
| R-05 | 終了コードの説明を、混在のときは 2 と書いた段落への参照に替える                                                                                | `command-reference-grade`                        | F008・F010                         |
| R-06 | `register close` の例に、判断した本人の nickname を渡す `--by` を足す                                                                          | `use-case-guide`（`ready`）                      | F003                               |
| R-07 | プロダクト側の commit の範囲を、追跡済みの変更・削除、許された場所の新規ファイル、最上位の新規ファイルと書き、範囲外の残りは統合を止めると書く | `multi-repository-guide`                         | F002・F009・F011                   |
| R-08 | 統合の失敗の表に、schedule のタスクの `blocked` と `exec resume --task` を足す                                                                 | `multi-repository-guide`                         | F012                               |
| R-09 | 仮の型で保証がないという制約と、`--no-notify` の説明をそろえて書く                                                                             | `command-reference-orchestrator`                 | F003                               |
| R-10 | modeline の公開 URL の形と、`v2` へ上げるときの書き替えを足す                                                                                  | `schema-versioning-standard`                     | F001・F013・F014                   |
| R-11 | イベント・実行状態・dashboard の置き場と検証の範囲を実物に合わせ、`timeline/tml-index.yaml` は互換用と書くか消す                               | `sysd-index`（`ready`）                          | F004・F005・F010・F012・F013・F019 |
| R-12 | 状態の生成元に checkpoint の seed を足し、優先の規則と `last_run_id` に入る値を書く                                                            | `bdd-job-run`                                    | F005・F007・F009                   |
| R-13 | cron で `missed_run: skip` の定義は、busy で飛ばした回を流し直さないという例外を書く                                                           | `bdd-routine-definition`                         | F011                               |
| R-14 | 停止した run を orchestrator が `--force` で release できる例外と、イベントの同順位は旧ファイル名の形で先に比べることを書く                    | `stsd-task-execution`                            | F004・F011・F012・F014             |
| R-15 | `validate:schema:job-run` が今の置き場を見ていないため、script の対象を直す。それまでは文書に限界を書く                                        | `package.json`（実装の手直し）、`cdsd-execution` | F012                               |
| R-16 | 「段」の定義を、grade・`exec run`・統合の後の処理を並べられ、止まった段から再開できるものに直す                                                | `gl-execution`（`ready`）                        | F001・F002・F009                   |

#### 5.2.2. 型の適用で必要な文書や内容が漏れるもの

このほか Q-11・Q-12・Q-13 も、この区分に入る。

| No   | 直すこと                                                                                 | そろえる文書                                           | 対象の指摘                                                                  |
| ---- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------ | --------------------------------------------------------------------------- |
| R-17 | `git`・`guarded-push`・`P-14` の起動と状態の記録を対象に足すか、対象外と書く             | `sf-task-execution`                                    | F007                                                                        |
| R-18 | 判定計画とクリティカルパスの用語を足す。`approach` と「流」は互いの参照があるため残す    | `gl-planning`（`ready`）                               | F004                                                                        |
| R-19 | 登録簿と Schedule の重複を突き合わせる項目・手順・合否の基準と、失敗したときの扱いを書く | `cdsd-planning`                                        | F011・F012                                                                  |
| R-20 | 概要に、対象者、放置したときの影響、対象外を足す                                         | `cdsd-sharing`                                         | F004                                                                        |
| R-21 | `tsd-index` への参照と「テスト・CI/CD は対象外」を 1 行ずつ足す                          | `tsd-ollama-opencode`、`tsd-omlx-opencode`、`tsd-omlx` | `tsd-ollama-opencode` F003・F005、`tsd-omlx-opencode` F009、`tsd-omlx` F008 |
| R-22 | 業務価値を 1 文で書き、[[prj-0001:prj-overview]] への参照を足す                          | `tsd-index`                                            | F002                                                                        |

#### 5.2.3. 文書の間の食い違い

| No   | 直すこと                                                                                         | そろえる文書                                  | 対象の指摘                                              |
| ---- | ------------------------------------------------------------------------------------------------ | --------------------------------------------- | ------------------------------------------------------- |
| R-23 | 後継のない廃止は `T-05` で決まっているとし、残る論点を「draft を後継なしで終える扱い」だけにする | `bps-deprecation-process`、`cdfd-deprecation` | `bps-deprecation-process` F004、`cdfd-deprecation` F003 |
| R-24 | 廃止の根拠をドキュメントメタ情報標準と `T-05` に、置換の根拠を ID・命名標準の経路 B に直す       | `bps-deprecation-process`                     | F003                                                    |
| R-25 | `T-03`・`T-04` の条件と図のラベルに、PO の廃止の承認を足す                                       | `stsd-deliverable`                            | F002・F003・F008                                        |
| R-26 | 段 1 の表と検証の 2 か所に、言語の回答を足す                                                     | `bps-init-required`                           | F001・F011・F013                                        |
| R-27 | 段ごとに対話して書き込む流れを CDFD に足し、段 1 の対応を `S-03` の一部と `S-04` に直す          | `cdfd-project-config`、`bps-init-required`    | `bps-init-required` F002・F009                          |
| R-28 | 再開した後の渡し先を種別ごと（実行対象、epic、note・decision）に分け、検証の行を足す             | `bps-register-resume-audit`                   | F003・F011                                              |
| R-29 | `S-02` と出力に、着手可能なタスクを足す                                                          | `bps-reporting-monitoring-detection`          | F001・F002・F007                                        |
| R-30 | `T-02` を、着手した後の停止に限る                                                                | `bps-task-judgment-integration`               | F003・F009                                              |
| R-31 | 登録項目の選び方は ID の昇順とし、Schedule の順位の規則と書き分ける                              | `bps-task-selection-preparation`              | F004                                                    |
| R-32 | `P-07-04` のデータストアに登録簿を足し、図に `P-07-01`・`P-07-04` から登録簿への線を足す         | `cdfd-exec-cycle`                             | F013・F014                                              |
| R-33 | `branch_kind` に `hotfix/<topic>` と公開用のブランチの値を足す                                   | `bdd-worktree-branch`                         | F001・F007・F009                                        |
| R-34 | リポジトリの識別項目を足し、ブランチ名との複合キーにする                                         | `bdd-worktree-branch`                         | F005                                                    |
| R-35 | 読み合わせ待ちの行を消し、`cdsd-planning` への参照に替える                                       | `ccd-project-planning`                        | F004                                                    |
| R-36 | `T-08` の条件に、`incomplete`・review の失敗・作業内容の表の不一致を足す                         | `stsd-register-entry`                         | F004                                                    |
| R-37 | 完了した PJR-DAD0 への参照を、残りを扱う PJR-DKMN に替える                                       | `coordinator-orchestrator-guide`              | F003・F005・F015                                        |
| R-38 | 「登録簿で追跡」とだけ書いた 6 行の課題を起票し、ID を書く                                       | `bds-progress-report`（`ready`）              | F004                                                    |

#### 5.2.4. 読みやすさ

| No   | 直すこと                                                                                                 | そろえる文書                                                                                                         | 対象の指摘                                                                                                                         |
| ---- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| R-39 | 同じ文書の中の言い直しを 1 か所にまとめ、長い段落を分ける                                                | `command-reference-grade`、`command-reference-register`、`stsd-routine-run`、`pm-members`（`ready`）                 | `command-reference-grade` F002・F011、`command-reference-register` F009、`stsd-routine-run` F003、`pm-members` F004                |
| R-40 | 正本の再掲と図の重なりを減らす。フロー・遷移・受入条件に固有の内容は残し、大きさの比だけを理由に削らない | `cdfd-uc-schedule`、`sf-task-execution`、`stsd-register-entry`、`stsd-routine-run`、`sysd-critical-flows`（`ready`） | `cdfd-uc-schedule` F008、`sf-task-execution` F013、`stsd-register-entry` F008、`stsd-routine-run` F004、`sysd-critical-flows` F009 |

### 5.3. 判断が要るもの

| No   | 決めること                                                                  | 選べる案                                                                                                                                                                                       | お勧めと理由                                                                    | 決まったら直す文書                                                                     |
| ---- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Q-01 | agent の報告のタグが欠けたとき、完了にしてよいか                            | (a) `ifx-index` の「出力欠落」を成果物・記録の欠落に限り、報告タグは個別の仕様に従う。(b) 報告タグの欠落も完了にしない                                                                         | (a)。個別の仕様 2 件が同じ扱いで書かれている                                    | (a) は `ifx-index`。(b) は `ifx-cmd-ai-provider-cli`、`ifx-file-agent-evidence` と実装 |
| Q-02 | executor からのやり直しを、同じ run で続けるか、新しい run にするか         | (a) 文書を今の動作（同じ run で evidence を上書き）に直す。(b) 新しい run を作るよう実装を直す。(c) 同じ run のまま、前の evidence を必ず残すよう実装を直す                                    | (a)。まず事実に合わせ、前の記録を残したい場合は (c) を別に起票する              | `ifx-file-agent-evidence`                                                              |
| Q-03 | Schedule のタスクの完了を登録簿にも記録するか                               | (a) 実行記録と成果物の `ready` だけにする。(b) 登録簿にもすべて記録する。(c) 例外の判断だけを登録簿に記録する                                                                                  | (a)。Schedule のタスクの完了を登録簿へ書く処理は実装に見当たらない              | `bps-task-completion`、`cdfd-uc-schedule`、`bac-task-completion`、`cdfd-exec-cycle`    |
| Q-04 | 完了の受入条件で、だれが何を判断し、どこまでを確認済みとするか              | (a) `bps-task-completion` の `S-03` にそろえ（PO が判断して `ready` にする）、確認済みは照合と完了 event の記録に限り、完了条件ごとの判定を必須にする。(b) BAC を正とし、BPS を直す            | (a)。業務の流れの正本が BPS で、PO の判断を扱う処理は実装に見当たらない         | `bac-task-completion`                                                                  |
| Q-05 | 事後レビューの登録項目を runner が自動で close することを、どう位置付けるか | (a) 人の判断の例外として書く。(b) 自動の close をやめる。(c) 起票したときの事前承認とみなす                                                                                                    | (a)。実装、`stsd-register-entry`、`exec-operation-guide` と合う                 | `cdfd-exec-cycle`、`bps-task-judgment-integration` の未決の行                          |
| Q-06 | 文書サイトの公開の元は何か                                                  | (a) 運用手順のとおり、タグ・公開用ブランチ・project の統合ブランチと書き、GitHub Actions・Pages への依存を足す。(b) PO が版ごとに承認を記録する手順を運用に足す                                | (a)。今の運用手順に合う                                                         | `cnd-specdojo`。(b) は `opr-docs-site-publishing` も                                   |
| Q-07 | 進捗報告の起票の時機と、対象期間の書き方                                    | (a) 起票は `pr-rulebook` にそろえて報告の前とし、期間は日付で書いて金曜 17 時との対応を本書で定める。(b) `pr-rulebook` に、持ち越し 2 回と時刻での区切りの例外を足す。(c) 区切りを日単位にする | (a)。型を変えず、今の週の区切りも残せる                                         | `bds-progress-report`                                                                  |
| Q-08 | 担当と決裁者を、組織定義・憲章と RACI のどちらに合わせるか                  | (a) RACI に合わせる。(b) 組織定義と憲章に合わせて RACI を直す。(c) 憲章の決裁者は立ち上げ期だけと注記する                                                                                      | (a)。組織定義が責任の正本を RACI と定め、憲章も詳細計画の策定を PM に委ねている | `pm-organization`、`prj-charter`                                                       |
| Q-09 | 代表試行の合格と、成功基準のあいまいな語の判定規則                          | (a) 代表試行の合格を SC-01〜SC-03 の合格と定めて循環をなくし、「重大な不一致」「判断と作業が共有」「有効回答」の確認項目を表で定める。(b) 循環だけを直し、残りは代表課題が決まるまで未決とする | (b)。代表課題が未定なので、確認項目の中身はまだ決めにくい                       | `prj-success-criteria-and-acceptance-criteria`、`pm-quality-management-plan`           |
| Q-10 | agent CLI の更新で問題が起きたときの優先度・連絡先・判断者                  | (a) 本書に暫定の表を書く。(b) `opr-index` を先に作る。(c) 未整備の間は留保と明記する                                                                                                           | (a)。`opr-docs-site-publishing` に同じ形の前例がある                            | `opr-agent-cli-update`                                                                 |
| Q-11 | 分割したコマンドリファレンス 6 件の命名と、導入ブロックの要否               | (a) 標準に分割版の命名を足し、schema の対象も広げ、6 件に導入ブロックを足す。(b) 分割版は概要文と親へのリンクで足りると標準に書く。(c) ファイル名を標準に合わせて変える                        | (a)。今は分割版が標準と検査の両方から外れている                                 | `reference-authoring-standard`、`.remarkrc.yaml`、`command-reference-*` の 6 件        |
| Q-12 | 作業実行の概念図に、定期処理の定義と Job の実行記録を含めるか               | (a) `ccd-task-execution` の依存に 2 件を足す。(b) 対象外とし、理由をカタログのコメントに書く                                                                                                   | (a)。`cdsd` のカタログは同じ 2 件を依存に持つ                                   | `dct-data-model-ccd`                                                                   |
| Q-13 | 機能が割り当てられていないコマンドと、対話型の起動の扱い                    | (a) コマンドは既存の `SF-ORCH-01`・`SF-VIEW-01` へ割り当て、対話型の起動は BPS の対象外と記録する。(b) 統括・無人実行の機能と、対話型の起動の BPS を新しく作る。(c) 両方とも対象外とする       | (a)。文書を増やさずに漏れをなくせる                                             | `sf-index`                                                                             |
| Q-14 | 資源制約の受入値と、版の互換性の条件                                        | (a) BPS との対応は今埋め、値と互換性は起票して未決とする。(b) 値も今決める。(c) 値は受入の対象外とする                                                                                         | (a)。対応は今の文書から埋められ、値には根拠となる実測が要る                     | `sf-task-execution`                                                                    |
| Q-15 | 記録のない技術の選定理由をどう残すか                                        | (a) 主要な技術だけ、選定理由を後から decision に残す。(b) カタログの完了条件を「採用の事実」へ緩める。(c) 記録がないことを留保として明記する                                                   | (a)。理由は利用者しか知らないため、利用者の回答が要る                           | `tsd-index`。(b) は `dct-architecture`                                                 |
| Q-16 | 並列で選んだタスクを、要求の単位で結び付けるか                              | (a) 今は対象外とする。(b) 辞書に要求の識別子を新しく足す。(c) `run_id` の定義を広げる                                                                                                          | (a)。今の `run_id` は run の単位で、要求の単位を記録する項目がない              | `bes-task-ready-selected`。(b)・(c) は `bdd-exec-event` も                             |
| Q-17 | 完了した項目を追跡先にしている論点を、どこで追うか                          | (a) 論点が残っているかを確かめ、残るものだけ新しく起票して差し替える。(b) 論点を閉じ、今の動作を決定として書く                                                                                 | (a)。PJR-TN43 と PJR-W63Q はどちらも `done` で、今は追う先がない                | `bac-task-completion`、`stsd-task-execution`                                           |

### 5.4. 判定の表

同じ文書で原因と判定が同じ指摘は、1 行に番号を並べた。直す案は「直し」の列の番号を 5.2 と 5.3 の表で引く。根拠の行番号は、照らした時点の作業版のものである。

#### 5.4.1. 業務仕様と受入条件

| 文書                                 | 指摘             | 判定           | 根拠                                                                                                                                                         | 直し       |
| ------------------------------------ | ---------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------- |
| `bac-task-completion`                | F003             | 判断が要る     | 「メモ / 将来課題」の追跡先 PJR-TN43・PJR-W63Q の個票は、どちらも `item_status: done`                                                                        | Q-17       |
| `bac-task-completion`                | F007・F011・F017 | 判断が要る     | BAC-05 は PO・PM が照合して PM が記録する。`bps-task-completion` の `S-03` は PO が判断して `ready` にする                                                   | Q-03・Q-04 |
| `bac-task-completion`                | F013             | 判断が要る     | BAC-05 は「確認済み」だが、`src/exec/run/schedule-task.ts`・`schedule-prepare.ts` に PO の判断を扱う処理が見当たらない                                       | Q-04       |
| `bac-task-completion`                | F019             | 判断が要る     | BAC-01 に完了条件ごとの判定がない。`bps-deliverable-evaluation` の `S-02`・`S-03` は必須の出力とする                                                         | Q-04       |
| `bdd-job-run`                        | F005・F007・F009 | 当たり         | 118〜129 行に seed がない。`src/job/job.ts` の `deriveJobState` は `loadJobCheckpointSeeds` を読み、新しい seed を採って `last_run_id` に `seed_id` を入れる | R-12       |
| `bdd-routine-definition`             | F011             | 当たり         | 117 行に例外がない。`src/routine/routine.ts` 181 行は cron と `missed_run: skip` の組を流し直さない                                                          | R-13       |
| `bdd-worktree-branch`                | F001・F009       | 当たり         | `branch_kind` の許容値に hotfix と公開用がない。`src/git/guarded-push.ts` は両方を許す                                                                       | R-33       |
| `bdd-worktree-branch`                | F007             | 一部だけ当たり | push の範囲の文は実装と合う。欠けているのは許容値だけ                                                                                                        | R-33       |
| `bdd-worktree-branch`                | F005             | 当たり         | 説明は「一意なのは同じリポジトリの中だけ」だが、`key_fields` は `branch_name` だけで `unique: true`                                                          | R-34       |
| `bds-progress-report`                | F004             | 一部だけ当たり | 103 行からの表の 6 行は「登録簿で追跡」とだけ書き、ID がない。レポートの出力先は本文にある                                                                   | R-38       |
| `bds-progress-report`                | F010             | 判断が要る     | 83 行は持ち越し 2 回で起票、`pr-rulebook` 77 行は報告を書く前に起票                                                                                          | Q-07       |
| `bds-progress-report`                | F011             | 判断が要る     | 31 行は金曜 17 時で区切り、`pr-rulebook` 23・64 行は日付で書く                                                                                               | Q-07       |
| `bes-task-ready-selected`            | F010             | 判断が要る     | 36・84・102 行の要求識別子が未決。`bdd-exec-event` の `run_id` は run の単位                                                                                 | Q-16       |
| `bps-deprecation-process`            | F003             | 当たり         | ID・命名標準の経路 A はファイル名だけの変更で、後継のない廃止の根拠にならない                                                                                | R-24       |
| `bps-deprecation-process`            | F004             | 当たり         | 78・105 行は未決とするが、`stsd-deliverable` の `T-05` が後継のない廃止を定めている                                                                          | R-23       |
| `bps-init-required`                  | F001・F011・F013 | 当たり         | 27 行と `src/init/init.ts` 319 行は 3 問。31 行と 106 行に言語がない                                                                                         | R-26       |
| `bps-init-required`                  | F002             | 当たり         | 実装と本書は段ごとに対話する。`cdfd-project-config` の `P-01-01` は書き込む前に一組で定め、段ごとの入口がない                                                | R-27       |
| `bps-init-required`                  | F009             | 一部だけ当たり | 35 行に対応付けはある。段 1 が書く共有設定と除外規則は `S-03` に当たり、`S-04` だけでは収まらない                                                            | R-27       |
| `bps-register-resume-audit`          | F003・F011       | 当たり         | 72 行は渡し先が一律。`cdfd-register` 179〜182 行は種別で `P-02-01`〜`P-02-03` に分ける                                                                       | R-28       |
| `bps-reporting-monitoring-detection` | F001・F002・F007 | 当たり         | `S-02`（61 行）と出力にない。`cdfd-schedule` の `P-09-01` は着手可能なタスクを必須とする                                                                     | R-29       |
| `bps-task-completion`                | F004・F008       | 判断が要る     | `S-03` と 70・72 行は登録簿を正本とする。`cdfd-exec-cycle` 58・59・83 行は、登録簿への記録を登録項目に限る                                                   | Q-03       |
| `bps-task-judgment-integration`      | F003・F009       | 当たり         | 23・34 行の `T-02` は着手の前の停止も含む。`cdfd-exec-cycle` の `E-07-01` は着手を記録せずに返す                                                             | R-30       |
| `bps-task-selection-preparation`     | F004             | 当たり         | 60・94 行。`br-task-selection-strategy` 25 行は登録簿を対象外とし、`src/exec/register.ts` の `selectRegisterItems` は ID の昇順で選ぶ                        | R-31       |
| `ccd-project-planning`               | F004             | 一部だけ当たり | 138 行に読み合わせ待ちが残る。`cdsd-planning` 41 行の今の定義とは矛盾しない                                                                                  | R-35       |
| `cdfd-deprecation`                   | F003             | 当たり         | 204 行の未決は、`stsd-deliverable` の `T-05` で決まっている                                                                                                  | R-23       |
| `cdfd-exec-cycle`                    | F003             | 判断が要る     | 50・59 行は人だけが判断するとし、`stsd-register-entry` 70 行と `exec-operation-guide` 2.7 は runner が自動で close するとする                                | Q-05       |
| `cdfd-exec-cycle`                    | F013・F014       | 当たり         | 510 行は登録項目の状態を変えるとする。489 行のデータストアと 5.1 の図に登録簿がない                                                                          | R-32       |
| `cdfd-uc-schedule`                   | F008             | 一部だけ当たり | 長さの多くは 6 つの図の定義で、文は短い。減らせるのは 4 章の表と 5 章の図の重なり程度。指摘の比の数字は未確認（採点の数え方を再現していない）                | R-40       |
| `cdsd-execution`                     | F012             | 当たり         | `package.json` 86 行は `execution/jobs/runs/*.json` だけを見る。今の置き場は `src/job/run-state.ts` のとおり `runs/job/` の下                                | R-15       |
| `cdsd-planning`                      | F011             | 一部だけ当たり | 5 章に正本と検証手順の参照はある。期待結果と失敗したときの扱いがない                                                                                         | R-19       |
| `cdsd-planning`                      | F012             | 当たり         | 77 行に、突き合わせる項目・手順・基準がない                                                                                                                  | R-19       |
| `cdsd-sharing`                       | F004             | 一部だけ当たり | `cdsd-rulebook` 53 行が求める対象者・影響・対象外が概要にない。成功基準は求めていない                                                                        | R-20       |
| `clis-exec-commands`                 | F003             | 当たり         | 122 行は「失われる」とする。`src/exec/worktree-backup.ts` は `exec-backup/` のブランチへ退避する                                                             | R-03       |
| `gl-execution`                       | F001・F002・F009 | 当たり         | 401 行はタスクの段の並びとする。`command-reference-exec` 253・290 行は grade や統合の後の処理も並べる                                                        | R-16       |
| `gl-planning`                        | F004             | 一部だけ当たり | 判定計画とクリティカルパスは用語集に項目がない。`approach` と「流」は 177 行で互いに参照し、書き分けてある                                                   | R-18       |
| `sf-index`                           | F004             | 判断が要る     | `Q-05` に、watch 系・attach・night などのコマンドが未割当のまま残る                                                                                          | Q-13       |
| `sf-index`                           | F012・F013       | 判断が要る     | `Q-02` の対話型の起動に BPS がなく、追跡先の PJR-RHY2 は `done`                                                                                              | Q-13       |
| `sf-task-execution`                  | F005・F015       | 判断が要る     | 8 章の BPS との対応は未記入だが、照らす BPS はそろっている。資源制約の値と版の互換性は決まっていない                                                         | Q-14       |
| `sf-task-execution`                  | F007             | 当たり         | `sf-index` 60・67・68・90 行が `SF-EXEC-01` に置く `git`・`guarded-push`・`P-14` が 2 章にない                                                               | R-17       |
| `sf-task-execution`                  | F013             | 一部だけ当たり | 7 章は機能の受入条件で必要。まとめられるのは 6 章と正本の参照の重なり                                                                                        | R-40       |
| `stsd-deliverable`                   | F002・F003・F008 | 当たり         | `T-03`・`T-04` に PO の承認がない。`document-metadata-standard` 171・376 行と `cdfd-deprecation` の `P-13-01` は人の判断を必須とする                         | R-25       |
| `stsd-register-entry`                | F004             | 当たり         | `T-08`（101・113 行）に、`exec-operation-guide` 593〜596 行の停止の条件が含まれない                                                                          | R-36       |
| `stsd-register-entry`                | F008             | 一部だけ当たり | 大きさの指摘。42 の遷移を持つため長さだけでは不備と言えない。重なりの量は未確認（全文は読んでいない）                                                        | R-40       |
| `stsd-routine-run`                   | F003             | 当たり         | 76 行、`T-11` の補足、「人による確認と再実行」の手順 2 が、次回の判定を拒否しないことを 3 回述べる                                                           | R-39       |
| `stsd-routine-run`                   | F004             | 一部だけ当たり | 大きさの指摘。減らせるのは F003 の言い直しなど。状態と遷移の表は固有の内容。指摘の比の数字は未確認（採点の数え方を再現していない）                           | R-40       |
| `stsd-task-execution`                | F002・F006       | 判断が要る     | 133 行の追跡先 PJR-TN43 は `done`                                                                                                                            | Q-17       |
| `stsd-task-execution`                | F004・F014       | 当たり         | 63・65 行に例外がない。`src/exec/events.ts` の `canReleaseTask` は、停止した run の強制の release を許す                                                     | R-14       |
| `stsd-task-execution`                | F011             | 当たり         | 37 行はパスの昇順とする。`src/exec/events.ts` 362〜366 行は `eventOrderName` を先に比べる                                                                    | R-14       |
| `stsd-task-execution`                | F012             | 当たり         | 上の release とイベントの順の 2 点を合わせて言う指摘                                                                                                         | R-14       |

#### 5.4.2. 外部連携・構成・設計・運用

| 文書                      | 指摘             | 判定           | 根拠                                                                                                                                     | 直し |
| ------------------------- | ---------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| `cnd-specdojo`            | F004             | 判断が要る     | 161 行は PO が承認を記録した版が公開の元。`opr-docs-site-publishing` 37・122・136 行はタグ・公開用ブランチ・統合ブランチ・定期の起動が元 | Q-06 |
| `cnd-specdojo`            | F010             | 判断が要る     | 101・137 行は GitHub を共有を選んだときだけとし、配備の方針に GitHub Actions・Pages がない                                               | Q-06 |
| `ifx-cmd-ai-provider-cli` | F005             | 一部だけ当たり | 84・161〜165 行と `ifx-index` 31 行は食い違う。直すのは `ifx-index` の側とするのがお勧めで、本書の側の誤りとは言えない                   | Q-01 |
| `ifx-file-agent-evidence` | F004・F009・F011 | 判断が要る     | 113・134・189・192 行は新しい run とする。`src/exec/run/schedule-task.ts` 225〜271 行は同じ `pipelineRunId` で状態を作り直す             | Q-02 |
| `ifx-index`               | F008・F015       | 判断が要る     | 31 行は出力の欠落を完了にしない。`ifx-file-agent-evidence` の TC-02 はタグの欠落でも、終了コード 0 と親の検証の合格で成功とする          | Q-01 |
| `opr-agent-cli-update`    | F014             | 判断が要る     | 4 章に優先度・連絡・判断者がなく、未作成の `opr-index` に委ねる。`opr-rulebook` 109〜113 行は省略を禁じる                                | Q-10 |
| `sysd-critical-flows`     | F009             | 一部だけ当たり | 5.4 と 5.2 は同じ AC と検証 ID を挙げ直す。4.1 の検知と責任はフローに固有。指摘の比の数字は未確認（採点の数え方を再現していない）        | R-40 |
| `sysd-index`              | F004             | 当たり         | 53 行は `events.jsonl`。`src/exec/event-records.ts` は `exec/events/` の下の 1 件 1 ファイルの JSON を読む                               | R-11 |
| `sysd-index`              | F005             | 当たり         | 75 行の `dashboard/generated/index.md` に対し、`src/dashboard/dashboard.ts` 976 行は `execution/generated/dashboard.md` に書く           | R-11 |
| `sysd-index`              | F010             | 当たり         | 73 行の `execution/state.yaml` などに対し、実物は `execution/generated/` の `state.json`・`ready.json`・`cpm.json`                       | R-11 |
| `sysd-index`              | F012             | 当たり         | 92 行。`jobs/`・`routines/` は project のリポジトリにあり、CLI のルートの `validate:schema` では見ない                                   | R-11 |
| `sysd-index`              | F013・F019       | 当たり         | 62 行の `timeline/tml-index.yaml` は project にない。`src/shared/timeline-index.ts` は互換用                                             | R-11 |
| `tsd-index`               | F001・F003・F006 | 判断が要る     | 54 行が選定の記録のないものを認める。`dct-architecture` 150〜156 行は選定理由と PO の承認を求める                                        | Q-15 |
| `tsd-index`               | F002             | 一部だけ当たり | 11 行に業務価値の説明がない。1 文と参照で足りる                                                                                          | R-22 |
| `tsd-ollama-opencode`     | F003・F005       | 一部だけ当たり | ライセンス・CI の記述はない。ただし条件は技術仕様に共通の完了条件で、接続の文書に全文は要らず、`tsd-index` 41・58 行に正本がある         | R-21 |
| `tsd-omlx-opencode`       | F009             | 一部だけ当たり | 同上                                                                                                                                     | R-21 |
| `tsd-omlx`                | F008             | 一部だけ当たり | 同上。版を固定しない方針と更新の手順は 74〜78 行にある                                                                                   | R-21 |

#### 5.4.3. リファレンス・ガイド・標準

| 文書                             | 指摘             | 判定           | 根拠                                                                                                                                                                           | 直し |
| -------------------------------- | ---------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---- |
| `command-reference-deliverables` | F008             | 判断が要る     | 冒頭に導入ブロックがない。標準と検査の対象は `*-reference.md` だけで、分割版への適用が決まっていない                                                                           | Q-11 |
| `command-reference-grade`        | F002             | 一部だけ当たり | 214 行と 146〜169 行「前回の指摘の扱い」の一部が重なる                                                                                                                         | R-39 |
| `command-reference-grade`        | F008・F010       | 当たり         | 204 行は終了コード 1。110 行と `src/grade/run.ts` 851〜853 行は、一部だけ済んだとき 2                                                                                          | R-05 |
| `command-reference-grade`        | F009             | 判断が要る     | `command-reference-deliverables` F008 と同じ                                                                                                                                   | Q-11 |
| `command-reference-grade`        | F011             | 当たり         | 204 行の 1 段落に、対応範囲・終了コード・やり直し・翻訳が詰まる                                                                                                                | R-39 |
| `command-reference-orchestrator` | F003             | 当たり         | 本文に仮の型の制約がない。`coordinator-orchestrator-guide` 364〜367 行には書いてある                                                                                           | R-09 |
| `command-reference-register`     | F002・F006       | 当たり         | 217 行の「1 件だけ」が、124〜136 行の複数の対象と 206〜214 行の `domain:`・`track:` と食い違い、説明も重なる                                                                   | R-04 |
| `command-reference-register`     | F009             | 当たり         | `--from` の 1 段落に複数の規則が詰まる                                                                                                                                         | R-39 |
| `coordinator-orchestrator-guide` | F003・F005・F015 | 当たり         | 367・402・406 行の PJR-DAD0 は `done`。残りの PJR-DKMN は `open`                                                                                                               | R-37 |
| `docs-editing-guide`             | F006・F008       | 当たり         | 203・273 行の制限は残っていない。`vscode:src/markdown-table.ts` の `COLUMN_SEPARATOR` は `\` の付いた区切りを列とみなさず、`vscode:test/markdown-table.test.ts` で確かめている | R-02 |
| `exec-operation-guide`           | F001・F007       | 当たり         | 860 行は 1 件だけ必須。871 行と `src/register/document-set-target.ts` は 2 件以上を求める                                                                                      | R-01 |
| `multi-repository-guide`         | F002・F009・F011 | 当たり         | 68 行。`src/exec/repo-integration.ts` の `partitionProductCommitTargets` は追跡済みの変更を常に commit し、同じファイルの 396〜404 行は範囲外の残りで統合を止める              | R-07 |
| `multi-repository-guide`         | F012             | 当たり         | 221〜227 行は登録項目の `waiting` と `exec run --register` の再開だけを書く                                                                                                    | R-08 |
| `reference-authoring-standard`   | F001・F004・F009 | 判断が要る     | 19・45・48〜63・110 行と `.remarkrc.yaml` は `*-reference.md` だけを対象とし、分割版 6 件が外れる                                                                              | Q-11 |
| `schema-versioning-standard`     | F001・F013・F014 | 当たり         | 56・62 行は相対パスだけ。`src/shared/schema-modeline.ts` の `SCHEMA_URL_BASE`・`rewriteSchemaModeline` は公開 URL を使う                                                       | R-10 |
| `use-case-guide`                 | F003             | 当たり         | 123・126 行に `--by` がない。`register-operation-guide` 284 行は、省略したときの名前を人の決定に使わない                                                                       | R-06 |

#### 5.4.4. プロジェクトの文書

| 文書                                           | 指摘                   | 判定       | 根拠                                                                                                                                                                      | 直し |
| ---------------------------------------------- | ---------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| `dct-data-model-ccd`                           | F002・F003・F009・F011 | 判断が要る | `ccd-task-execution` の依存に `bdd-routine-definition`・`bdd-job-run` がない。`dct-data-model-cdsd` 66・67 行にはあるため、「どこにもない」はこのカタログの中だけで当たる | Q-12 |
| `pm-members`                                   | F004                   | 当たり     | owner の規則が 15・50・52 行、公開しない情報が 40・48・54 行で重なる。`pm-members-rulebook` 95 行は共通標準の再掲を禁じる                                                 | R-39 |
| `pm-organization`                              | F006                   | 判断が要る | 19 行の実行は `BA` と代表利用者。`pm-raci` 58 行は `PM` が R、`BA` が C                                                                                                   | Q-08 |
| `pm-organization`                              | F007                   | 判断が要る | 22 行の実行は `BA`・`QE`・`OPS`。`pm-raci` 63・64 行は、初期公開の R が `PM`、品質ゲートの `OPS` が I                                                                     | Q-08 |
| `pm-organization`                              | F008                   | 判断が要る | 20 行は上限も `PM` の最終判断とする。`pm-raci` 60 行は費用・参加時間の上限の A が `PO`                                                                                    | Q-08 |
| `prj-charter`                                  | F003                   | 判断が要る | 75・76 行の決裁者は `PO`。`pm-raci` 40・45 行は管理計画の A が `PM`、成果物カタログの A が `BA`                                                                           | Q-08 |
| `prj-success-criteria-and-acceptance-criteria` | F011                   | 判断が要る | AC-01 は代表試行の合格を条件とし、`pm-quality-management-plan` 35 行の代表試行の合格は AC-01 を条件とするため循環する                                                     | Q-09 |
| `prj-success-criteria-and-acceptance-criteria` | F012                   | 判断が要る | SC-01「重大な不一致」、SC-03「判断と作業が共有」、SC-05「有効回答」の判定規則が、本書にも品質管理計画にもない                                                             | Q-09 |

### 5.5. 残課題

- indie が R-01〜R-40 のうち直す範囲を選び、Q-01〜Q-17 を決める。手直しはその後に別の項目で行う。
- R-15 は `package.json` の手直しを含むため、文書の直しと分けて起票する。
- 大きさの指摘 4 件（`cdfd-uc-schedule` F008、`stsd-register-entry` F008、`stsd-routine-run` F004、`sysd-critical-flows` F009）は、採点と同じ数え方での比を確かめていない。直すときに、重なる箇所を読んで決める。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-tza8-regrade-changed-deliverables]]
