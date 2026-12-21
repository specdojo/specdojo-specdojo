---
specdojo:
  id: prj-0001:pjr-pjhr-fix-needs-work-architecture-docs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-21T14:11:19Z"
  due_on: "2026-12-26"
---

# PJR-PJHR 採点で needs-work のアーキテクチャと運用の文書を直す

## 1. 概要

C4・基盤・運用手順の 11 文書を、採点の指摘と実物に照らして直す

## 2. 入力

- 数えた結果（2026-12-21 22:59、`grade list --target deliverable --verdict needs-work`）: 42 件。プロダクトの文書 34 件を 3 つの todo に分け、prj-0001 のプロジェクトの文書 8 件は、人が決めた内容を含むため外した
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 完了条件

対象は次の文書だけとする。

- `cli:docs/ja/product/030-architecture/010-c4/cpd-specdojo-cli.md`
- `cli:docs/ja/product/030-architecture/010-c4/cxd-specdojo.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-docs-site-hosting.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-home-mac-dev-server-usage.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-home-mac-dev-server.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-index.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-ollama-opencode.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-ollama.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-omlx-opencode.md`
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-omlx.md`
- `cli:docs/ja/product/090-operations/opr-agent-cli-update.md`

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
