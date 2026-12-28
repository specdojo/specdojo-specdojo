---
specdojo:
  id: prj-0001:pjr-2twb-stale-ops-sample-grade-cleanup
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-28T01:13:26Z"
  due_on: null
  completed_at: "2026-12-28T02:50:38Z"
  conclusion: 廃止した運用の sample 2 件の採点の記録とカタログの項目を片付け、不合格の型があるように見える状態を無くした
  derived_from:
    - PJR-1J4S
  commit_type: chore
  commit_scope: catalog
---

# PJR-2TWB 廃止した運用の sample 2 件の採点の記録とカタログの項目を片付ける

## 1. 概要

もう無い sample の不合格の記録が残り、型の状態を誤って見せるため、片付ける。

## 2. 入力

- 由来: PJR-1J4S（Fable のレビュー）。廃止して `trash` に移した単冊の sample 2 件（`opd-sample`・`opr-sample`）の採点の記録と、型の成果物カタログの項目が残り、不合格の型があるように見える
- `opr-sample` のカタログの項目は、もう無いパスを指す。`opr-access-control-sample` などの分冊の `depends_on` と、終わった schedule の strategy も `opr-sample` を参照している

## 3. 完了条件

- 型の成果物カタログから 2 件を外し、分冊の `depends_on` を後継の sample に直してある。
- 2 件の採点の記録を消し、`specdojo grade list` に不合格として出ないことを確かめてある。
- 終わった schedule と実行記録は、履歴として変えない。変えないことで `catalog validate`・`exec validate` に新しいエラーが出ないことを確かめてある。出る場合は、扱いの案を対応結果に書いて止まる。
- 同じように、廃止した文書や無いパスを指すカタログの項目と採点の記録がほかに無いかを調べ、あれば一覧にしてある。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                                           | 担当 | 状態 | メモ                                                                                  |
| --- | -------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す                         | DEV  | done | `PJR-1J4S` の対応結果、採点記録 2 件、`dct-kata.yaml` の `opr-sample` 警告を確認      |
| 2   | `dct-kata.yaml` と採点記録 2 件を整理し、検証を通す            | DEV  | done | 2 件の削除と分冊 7 件の `depends_on` 修正。雛形の行（テスト追加）を実作業に置き換えた |
| 3   | 他に廃止文書や無いパスを指すカタログ項目と採点記録が無いか調査 | DEV  | done | 全カタログと `execution/grade/` 配下を走査し、対応結果に一覧化                        |
| 4   | 対応結果にまとめる                                             | DEV  | done | 実施内容・検証結果・他の一覧・CHANGELOG 事項を記録                                    |

## 5. 対応結果

### 5.1. 実施内容

- [[prj-0001:dct-kata|成果物カタログ（実践の型）]]（`docs/ja/projects/prj-0001/010-deliverables-catalog/dct-kata.yaml`）から、廃止済みの `opd-sample`（`path: cli:docs/ja/specdojo/trash/opd-sample.md`）と `opr-sample`（存在しない `path: opr-sample.md`）の 2 件を削除した。
- `dct-kata.yaml` で `opr-sample` を `depends_on` に持っていた分冊 7 件を、後継の `opr-index-sample` に付け替えた。
  - `opr-access-control-sample`・`opr-backup-restore-sample`・`opr-batch-sample`・`opr-change-sample`・`opr-support-sample` の 5 件: `[opd-index-sample, opr-sample]` を `[opd-index-sample, opr-index-sample]` に変更。
  - `opr-incident-sample`・`opr-monitoring-sample` の 2 件: すでに `opr-index-sample` を含んでいたため重複を除き、`[opr-index-sample, opr-sample]` を `[opr-index-sample]` に変更。
- `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.opd-sample.yaml`（`verdict: fail`・37 点）と `docs/ja/projects/prj-0001/execution/grade/results/cli/specdojo.opr-sample.yaml`（`verdict: needs-work`・92 点）の 2 件を削除した。`execution/grade/criteria/` と `execution/grade/pipeline/` には該当の記録は無かった。
- 確認結果:
  - `npx specdojo grade list --project prj-0001 --target kata --verdict fail`・`--verdict needs-work`（0 件）、および `--target deliverable --verdict fail`・`--verdict needs-work` に `opd-sample`・`opr-sample` が出ないことを確かめた。
  - 完了済みの schedule（`sch-strategy-kata-wave-5.yaml`・`sch-strategy-kata-review-all.yaml`・`sch-strategy-kata-review-calibration.yaml` と対応する track）および実行記録は変更せず、`npx specdojo catalog validate --project prj-0001`・`npx specdojo catalog build --project prj-0001`・`npx specdojo exec validate --project prj-0001` に新しいエラーや警告が出ないこと、`catalog validate` の `opr-sample` の文書不在の警告が消えたことを確かめた。

### 5.2. ほかの廃止文書・無いパスを指すカタログ項目と採点記録の一覧

`prj-0001` の全カタログ（`010-deliverables-catalog/dct-*.yaml`）と全採点記録（`execution/grade/` の `results/`・`criteria/`・`pipeline/`）を走査した結果、本項目で片付けた 2 件のほかに該当する項目・記録は次のとおりである（`prj-0000` にはカタログ・採点記録とも無い）。いずれも本項目では変更していない。

#### 5.2.1. カタログ項目（廃止文書: 15 件、未作成パス: 81 件）

廃止文書（`status: deprecated` または `trash/`）を指す項目は次の 15 件である。

| カタログ            | 件数 | 状態                                                     | `local_id`                                                                                                                                                                                                                                          |
| ------------------- | ---- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dct-kata.yaml`     | 13   | `cli:docs/ja/specdojo/samples/` に `deprecated` で残置   | `tsp-index-sample`、`utc-index-sample`、`utc-sample`、`itc-index-sample`、`itc-sample`、`stc-index-sample`、`stc-sample`、`etc-index-sample`、`etc-sample`、`atc-index-sample`、`atc-sample`、`trc-requirements-to-tests-sample`、`imp-test-sample` |
| `dct-planning.yaml` | 2    | `docs/ja/projects/prj-0001/trash/`（`deprecated`）を指す | `sch-strategy-data-flow`（`kind: work`、`sch-milestones` の `depends_on` からも参照）、`sch-track-data-flow`（`kind: generated`）                                                                                                                   |

- `dct-kata.yaml` の 13 件はカタログに残っているため、`specdojo grade list --project prj-0001 --target deliverable --verdict needs-work` で `etc-index-sample`・`itc-index-sample`・`tsp-index-sample` の 3 件が選ばれる（`--target kata` では `deprecated` のため除外される）。

実在しないパスを指す項目は 16 カタログに計 81 件あるが、`trash/` 等へ移された廃止文書は無く、すべて未作成の計画成果物（`catalog validate` が「`based_on` を検証する文書が見つかりません」と警告する対象）である。

| カタログ                                | 件数 | `local_id`                                                                                                                                                                                                      |
| --------------------------------------- | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dct-architecture.yaml`                 | 2    | `tsd-specdojo-cli`、`tsd-docs-site`                                                                                                                                                                             |
| `dct-business-acceptance-criteria.yaml` | 10   | `bac-init`、`bac-register-lifecycle`、`bac-catalog-planning`、`bac-task-execution`、`bac-routine`、`bac-multi-project`、`bac-agent-config-operation`、`bac-derived-content`、`bac-reporting`、`bac-deprecation` |
| `dct-business-model-bes.yaml`           | 2    | `bes-routine-due`、`bes-derived-content-requested`                                                                                                                                                              |
| `dct-business-model-br.yaml`            | 7    | `br-actor-assignment`、`br-execution-result-judgment`、`br-routine-action-routing`、`br-review-verdict`、`br-agent-config-safety-boundary`、`br-branch-integration-direction`、`br-deprecation-route-selection` |
| `dct-current-state.yaml`                | 1    | `cdfd-jibungoto-planet`                                                                                                                                                                                         |
| `dct-data-model-bdd.yaml`               | 8    | `bdd-project-config`、`bdd-operations-config`、`bdd-deliverables-catalog`、`bdd-schedule-strategy`、`bdd-schedule-track`、`bdd-deliverable`、`bdd-derived-view`、`bdd-report-record`                            |
| `dct-data-model-ccd.yaml`               | 2    | `ccd-task-execution`、`ccd-sharing`                                                                                                                                                                             |
| `dct-data-model-cdt.yaml`               | 4    | `cdt-deliverable-kind`、`cdt-exec-mode`、`cdt-routine-action-kind`、`cdt-role`                                                                                                                                  |
| `dct-impact-analysis.yaml`              | 4    | `imp-business`、`imp-data`、`imp-interface`、`imp-operations`                                                                                                                                                   |
| `dct-migration-planning.yaml`           | 8    | `mip-index`、`dmd-index`、`mtp-index`、`cop-index`、`otp-index`、`dmd-slack-records`、`cop-specdojo-operations`、`otp-hypercare`                                                                                |
| `dct-non-functional-requirements.yaml`  | 9    | `nfr-index`、`nfr-reliability`、`nfr-availability`、`nfr-maintainability`、`nfr-integrity`、`nfr-security-safety`、`nfr-performance`、`nfr-operations`、`nfr-usability`                                         |
| `dct-operations.yaml`                   | 7    | `opd-index`、`opd-monitoring`、`opd-incident-response`、`opd-access-management`、`opr-index`、`opr-incident-response`、`opr-routine-monitoring`                                                                 |
| `dct-system-acceptance-criteria.yaml`   | 8    | `sac-reliability`、`sac-availability`、`sac-maintainability`、`sac-integrity`、`sac-security-safety`、`sac-performance`、`sac-operations`、`sac-usability`                                                      |
| `dct-system-design.yaml`                | 1    | `dss-docs-site`                                                                                                                                                                                                 |
| `dct-test-specs.yaml`                   | 6    | `cbt-policy`、`cbt-contracts`、`cbt-consistency`、`cbt-smoke`、`cbt-test-code`、`trc-requirements-to-specs`                                                                                                     |
| `dct-user-interface-model.yaml`         | 2    | `clis-index`、`bds-index`                                                                                                                                                                                       |

#### 5.2.2. 採点の記録（`execution/grade/`、計 101 件）

1. `results/cli/` のうち、無いパスを指す採点結果（21 件）:
   - 廃止して `cli:docs/ja/product/trash/` に移された旧 CDFD の移動前パスを指す 6 件: `cdfd-action.yaml`・`cdfd-check.yaml`・`cdfd-do.yaml`・`cdfd-onboarding.yaml`・`cdfd-plan.yaml`（以上 5 件 `needs-work`）、`cdfd-uc-deliverable.yaml`（`pass`）。
   - きぬや会計サンプルの再編で削除・改名され現存しない 15 件: `specdojo.kinuya-accounting-bes-export-sample.yaml`・`specdojo.kinuya-accounting-bes-monthly-sample.yaml`・`specdojo.kinuya-accounting-bps-annual-sample.yaml`・`specdojo.kinuya-accounting-cdfd-sample.yaml`（以上 4 件 `needs-work`）、`specdojo.kinuya-accounting-bes-annual-sample.yaml`・`specdojo.kinuya-accounting-bes-daily-sample.yaml`・`specdojo.kinuya-accounting-bps-daily-sample.yaml`・`specdojo.kinuya-accounting-bps-export-sample.yaml`・`specdojo.kinuya-accounting-bps-monthly-sample.yaml`・`specdojo.kinuya-accounting-bps-opening-balance-sample.yaml`・`specdojo.kinuya-accounting-br-annual-sample.yaml`・`specdojo.kinuya-accounting-br-daily-sample.yaml`・`specdojo.kinuya-accounting-br-export-sample.yaml`・`specdojo.kinuya-accounting-br-monthly-sample.yaml`・`specdojo.kinuya-accounting-cdfd-migration-sample.yaml`（以上 11 件 `pass`）。
2. `results/cli/` のうち、パスは実在するが廃止文書（`status: deprecated` または `trash/`）を指す採点結果（51 件）:
   - `cli:docs/ja/product/trash/` を指す旧 CDFD 7 件: `prj-0001.cdfd-agent-config-operation.yaml`・`prj-0001.cdfd-catalog-planning.yaml`・`prj-0001.cdfd-derived-content.yaml`・`prj-0001.cdfd-register-lifecycle.yaml`（以上 4 件 `needs-work`）、`prj-0001.cdfd-deprecation.yaml`・`prj-0001.cdfd-init.yaml`・`prj-0001.cdfd-multi-project.yaml`（以上 3 件 `pass`）。
   - `cli:docs/ja/specdojo/` 内の `status: deprecated` の型の文書を指す 44 件:
     - `needs-work`（3 件）: `specdojo.etc-index-sample.yaml`、`specdojo.itc-index-sample.yaml`、`specdojo.tsp-index-sample.yaml`。
     - `pass`（41 件）: `specdojo.atc-index-rulebook.yaml`、`specdojo.atc-index-sample.yaml`、`specdojo.atc-rulebook.yaml`、`specdojo.atc-sample.yaml`、`specdojo.cld-rulebook.yaml`、`specdojo.cld-sample.yaml`、`specdojo.cstd-rulebook.yaml`、`specdojo.cstd-sample.yaml`、`specdojo.dct-data-model-cld-template.yaml`、`specdojo.dec-rulebook.yaml`、`specdojo.dec-sample.yaml`、`specdojo.etc-index-rulebook.yaml`、`specdojo.etc-rulebook.yaml`、`specdojo.etc-sample.yaml`、`specdojo.imp-test-rulebook.yaml`、`specdojo.imp-test-sample.yaml`、`specdojo.itc-index-rulebook.yaml`、`specdojo.itc-rulebook.yaml`、`specdojo.itc-sample.yaml`、`specdojo.ntp-rulebook.yaml`、`specdojo.ntp-sample.yaml`、`specdojo.pm-change-request-log-rulebook.yaml`、`specdojo.pm-change-request-log-sample.yaml`、`specdojo.pm-issue-log-rulebook.yaml`、`specdojo.pm-issue-log-sample.yaml`、`specdojo.pm-risk-register-rulebook.yaml`、`specdojo.pm-risk-register-sample.yaml`、`specdojo.stc-index-rulebook.yaml`、`specdojo.stc-index-sample.yaml`、`specdojo.stc-rulebook.yaml`、`specdojo.stc-sample.yaml`、`specdojo.test-document-scope-standard.yaml`、`specdojo.tml-rulebook.yaml`、`specdojo.tml-sample.yaml`、`specdojo.trc-requirements-to-tests-rulebook.yaml`、`specdojo.trc-requirements-to-tests-sample.yaml`、`specdojo.tsp-index-rulebook.yaml`、`specdojo.utc-index-rulebook.yaml`、`specdojo.utc-index-sample.yaml`、`specdojo.utc-rulebook.yaml`、`specdojo.utc-sample.yaml`。
3. `criteria/` のうち、無いパスまたは廃止文書を指す完了条件詳細（25 件）:
   - リポジトリ分割前の無いパス `docs/ja/product/010-business-specs/010-data-flow/cdfd-*.md`（実体は `cli:docs/ja/product/trash/` で `deprecated`）を指す 12 件: `cdfd-action-96f0bab377-done-criteria.yaml`、`cdfd-agent-config-operation-7b25e34545-done-criteria.yaml`、`cdfd-catalog-planning-713da80155-done-criteria.yaml`、`cdfd-check-de77e19930-done-criteria.yaml`、`cdfd-derived-content-f01cc9b09e-done-criteria.yaml`、`cdfd-do-96363482bc-done-criteria.yaml`、`cdfd-init-4faa3ec7f6-done-criteria.yaml`、`cdfd-multi-project-a66c0a6bdf-done-criteria.yaml`、`cdfd-onboarding-61a4d6c9ef-done-criteria.yaml`、`cdfd-plan-53594c9748-done-criteria.yaml`、`cdfd-register-lifecycle-84e4c24a97-done-criteria.yaml`、`cdfd-uc-deliverable-20176468f7-done-criteria.yaml`。
   - `status: deprecated` の旧テスト仕様の型の sample を指す 13 件: `atc-index-sample-c976abf89a-done-criteria.yaml`、`atc-sample-f80731fe92-done-criteria.yaml`、`etc-index-sample-b7ef9a99de-done-criteria.yaml`、`etc-sample-5f407b5968-done-criteria.yaml`、`imp-test-sample-8dddfd12ef-done-criteria.yaml`、`itc-index-sample-56f7f177d6-done-criteria.yaml`、`itc-sample-e2fbba5b66-done-criteria.yaml`、`stc-index-sample-3e295a583b-done-criteria.yaml`、`stc-sample-1a47056447-done-criteria.yaml`、`trc-requirements-to-tests-sample-bb18eaf8ac-done-criteria.yaml`、`tsp-index-sample-f9bd372c0e-done-criteria.yaml`、`utc-index-sample-4a49c1f93c-done-criteria.yaml`、`utc-sample-d92655cf88-done-criteria.yaml`。
4. `pipeline/` のうち、リポジトリ分割前の無いパス `docs/ja/specdojo/rulebooks/cdfd-*.md`（実体は `cli:docs/ja/specdojo/rulebooks/` に現役で存在）を `document` に持つ状態記録（4 件）:
   - `cdfd-d2-rulebook-95dc2b305973.json`、`cdfd-overview-rulebook-619870dee1c1.json`、`cdfd-rulebook-d7eed624a6fb.json`、`cdfd-uc-rulebook-c03ac3f5bb5d.json`。

### 5.3. CHANGELOG に書く事項

なし。`prj-0001` 内部の成果物カタログと採点記録の整理であり、利用者への影響はない。

## 6. 関連ドキュメント

- [[prj-0001:dct-kata|成果物カタログ（実践の型）]]: `opd-sample`・`opr-sample` の削除と分冊 7 件の `depends_on` を直したカタログ。
- [[prj-0001:pjr-1j4s-kata-confirm-review-operations|PJR-1J4S 運用と運用テストの型 8 種を、確定の前に Fable で review する]]: 本項目の起票元のレビュー記録。
- [[prj-0001:pjr-4jyk-opr-index-sample-consistency|PJR-4JYK 運用手順の sample（opr-index・opr）の正本と担当の食い違いを直す]]・[[prj-0001:pjr-f2hr-opd-sample-deprecate|PJR-F2HR 書き直し前の形が残った opd-sample を非推奨にする]]: 2 件の旧 sample を非推奨にして `trash/` へ移した経緯。
- [[specdojo:opr-index-sample|駄菓子屋きぬや 販売管理システム 運用手順（全体構成）]]: `opr-sample` の後継の sample。
