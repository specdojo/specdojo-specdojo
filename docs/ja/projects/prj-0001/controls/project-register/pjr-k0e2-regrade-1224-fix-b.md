---
specdojo:
  id: prj-0001:pjr-k0e2-regrade-1224-fix-b
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-23T22:50:50Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-TZA8
---

# PJR-K0E2 再採点で見つかった当たっている指摘を直す（画面・機能・用語集・外部連携・システム設計）

## 1. 概要

2026-12-24 の再採点で要修正になった文書の重い指摘を本文と照らし、当たっているものだけを直す

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。親の項目は PJR-TZA8 で、2026-12-24 の採点の結果を使う。採点はオーケストレーターが流すので、executor は流さない。

- 対象の文書は次のとおりである。
  - `cli:docs/ja/product/010-business-specs/040-user-interface-model/bds-progress-report.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bds-progress-report.yaml`）
  - `cli:docs/ja/product/010-business-specs/040-user-interface-model/clis-exec-commands.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/clis-exec-commands.yaml`）
  - `cli:docs/ja/product/010-business-specs/040-user-interface-model/uis-open-document-by-id.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/uis-open-document-by-id.yaml`）
  - `cli:docs/ja/product/010-business-specs/050-system-functions/sf-index.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/sf-index.yaml`）
  - `cli:docs/ja/product/010-business-specs/050-system-functions/sf-task-execution.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/sf-task-execution.yaml`）
  - `cli:docs/ja/product/010-business-specs/060-glossary/gl-common.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/gl-common.yaml`）
  - `cli:docs/ja/product/010-business-specs/060-glossary/gl-execution.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/gl-execution.yaml`）
  - `cli:docs/ja/product/010-business-specs/060-glossary/gl-planning.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/gl-planning.yaml`）
  - `cli:docs/ja/product/010-business-specs/060-glossary/gl-quality.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/gl-quality.yaml`）
  - `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-ai-provider-cli.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/ifx-cmd-ai-provider-cli.yaml`）
  - `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/ifx-cmd-github-cli.yaml`）
  - `cli:docs/ja/product/020-external-interface-specs/ifx-file-agent-evidence.yaml`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/ifx-file-agent-evidence.yaml`）
  - `cli:docs/ja/product/040-system-design/sysd-antigravity-agent-settings.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/sysd-antigravity-agent-settings.yaml`）
  - `cli:docs/ja/product/040-system-design/sysd-critical-flows.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/sysd-critical-flows.yaml`）
  - `cli:docs/ja/product/040-system-design/sysd-index.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/sysd-index.yaml`）
  - `cli:docs/ja/product/050-business-acceptance-criteria/bac-task-completion.md`（採点結果 `docs/ja/projects/prj-0001/execution/grade/results/cli/bac-task-completion.yaml`）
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
