---
specdojo:
  id: prj-0001:pjr-32da-fix-needs-work-business-specs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-12-21T14:00:04Z"
  due_on: "2026-12-26"
  block_reason: "executor rate limit reached; rate limit fallback: opus-executor -> sonnet-executor at 2026-12-21T14:38:49.683Z"
---

# PJR-32DA 採点で needs-work の業務仕様と外部 I/F の文書を直す

## 1. 概要

プロダクトの業務仕様と外部 I/F の 13 文書を、採点の指摘と実装に照らして直す

## 2. 入力

- 数えた結果（2026-12-21 22:59、`grade list --target deliverable --verdict needs-work`）: 42 件。プロダクトの文書 34 件を 3 つの todo に分け、prj-0001 のプロジェクトの文書 8 件は、人が決めた内容を含むため外した
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 完了条件

対象は次の文書だけとする。

- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-plan-result.yaml`
- `cli:docs/ja/product/010-business-specs/020-data-model/bdd-exec-state.yaml`
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-planning.md`
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-sharing.md`
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-job-run.md`
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-register-entry.md`
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-routine-run.md`
- `cli:docs/ja/product/010-business-specs/030-business-model/bes-index.md`
- `cli:docs/ja/product/010-business-specs/030-business-model/bes-task-ready-selected.md`
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-deliverable-evaluation.md`
- `cli:docs/ja/product/010-business-specs/030-business-model/br-task-selection-strategy.md`
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-index.md`
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-ai-provider-cli.yaml`

直し方:

- 先に、文書ごとの採点の記録（project の `docs/ja/projects/prj-0001/execution/grade/results/cli/` にある、文書の ID の名前のファイル）を読む。指摘を今の本文・型（rulebook）・実装と照らし、当たるものだけを直す。当たらない指摘は、文書ごとに理由を対応結果に書いて直さない。
- 重い指摘（major 以上）は、直すか、直さない理由を 1 件ずつ書く。軽い指摘は、読み手が判断を誤る食い違いと、事実の誤りを優先する。
- 書いてあることが実装と違えば、`cli:src/` と設定の実物を確かめ、確かめた場所を対応結果に書いてから本文を合わせる。実装の側が誤りに見えるときは、本文を変えずに対応結果へ書く。
- 決まった方針・業務の決め方・ID・見出しの構成は変えない。人の判断が要るものは `_UNDECIDED_` か対応結果に残し、推測で決めない。
- 指摘に応じて文を足すより、重複と再掲を減らす。全体の文字数を増やさないことを目安にする。
- `status` は変えない。型・`src`・範囲の外の文書は変えない。型の側が原因なら文案を対応結果に書く。`CHANGELOG.md` は変えない。
- 整形と lint・参照の検査を流す。全件のテストと `docs:build` は親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
