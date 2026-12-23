---
specdojo:
  id: prj-0001:pjr-qfjm-regrade-1224-fix-a
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-23T22:50:24Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-TZA8
---

# PJR-QFJM 再採点で見つかった当たっている指摘を直す（業務フロー・データ・業務プロセス）

## 1. 概要

2026-12-24 の再採点で要修正になった文書の重い指摘を本文と照らし、当たっているものだけを直す

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。親の項目は PJR-TZA8 で、2026-12-24 の採点の結果を使う。採点はオーケストレーターが流すので、executor は流さない。

- 対象の文書は次のとおりである。
  - `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-exec-cycle.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/cdfd-exec-cycle.yaml`）
  - `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-routine.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/cdfd-routine.yaml`）
  - `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-schedule.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/cdfd-schedule.yaml`）
  - `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-uc-register.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/cdfd-uc-register.yaml`）
  - `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-uc-schedule.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/cdfd-uc-schedule.yaml`）
  - `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-event.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bdd-exec-event.yaml`）
  - `cli:docs/ja/product/010-business-specs/020-data-model/bdd-routine-definition.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bdd-routine-definition.yaml`）
  - `cli:docs/ja/product/010-business-specs/020-data-model/bdd-worktree-branch.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bdd-worktree-branch.yaml`）
  - `cli:docs/ja/product/010-business-specs/020-data-model/ccd-project-planning.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/prj-0001.ccd-project-planning.yaml`）
  - `cli:docs/ja/product/010-business-specs/020-data-model/stsd-deliverable.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/stsd-deliverable.yaml`）
  - `cli:docs/ja/product/010-business-specs/020-data-model/stsd-register-entry.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/stsd-register-entry.yaml`）
  - `cli:docs/ja/product/010-business-specs/030-business-model/bps-deliverable-evaluation.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bps-deliverable-evaluation.yaml`）
  - `cli:docs/ja/product/010-business-specs/030-business-model/bps-derived-project-scoped.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bps-derived-project-scoped.yaml`）
  - `cli:docs/ja/product/010-business-specs/030-business-model/bps-init-required.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bps-init-required.yaml`）
  - `cli:docs/ja/product/010-business-specs/030-business-model/bps-routine-register-schedule-cycle.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bps-routine-register-schedule-cycle.yaml`）
  - `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-completion.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bps-task-completion.yaml`）
  - `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-judgment-integration.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bps-task-judgment-integration.yaml`）
  - `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-verification.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bps-task-verification.yaml`）
- 各文書の採点結果にある major の指摘を 1 件ずつ、本文と関係する文書・コードに照らし、「当たっている」「当たっていない」「事実を新しく決めないと直せない」に分けてある。minor は、当たっていて同じ箇所の直しで済むものだけを扱う。
- 当たっている指摘だけを直してある。コードと文書が食い違うときは、今のコードの動きに文書を合わせ、コードは変えない。コードの側が誤っていると思われるものは、直さずに一覧にする。
- 確定済み（`status: ready`）の文書の決まりの意味を変える直しと、事実を新しく決める直しは、変えずに一覧にし、選択肢とお勧めを書く。
- 点数を上げるためだけの言い回しの追加や、文書の量を増やすだけの直しはしない。
- 指摘ごとの仕分け・直した箇所・直さない理由が、対応結果の表にある。
- ID・`depends_on`・リンク・用語集の訳語を変えない。`docs/en/` に対になる英語版がある文書は、英語版も同じ意味に直し、`translated_from` を更新する。
- 整形・lint が通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- `CHANGELOG.md` と保護された設定は変えない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
