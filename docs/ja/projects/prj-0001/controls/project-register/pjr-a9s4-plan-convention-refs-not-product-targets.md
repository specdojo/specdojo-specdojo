---
specdojo:
  id: prj-0001:pjr-a9s4-plan-convention-refs-not-product-targets
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-08T14:29:48Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-S3PZ
---

# PJR-A9S4 plan の展開した規約の参照をプロダクトリポジトリの対象と数えない

## 1. 概要

repos で cli を宣言した prj-0001 では、plan の共通の規約の節の [[specdojo:...]] が cli:docs/... に展開され、targetedProductRepos が cli を対象と数える。そのため cli を変えない exec run --register がすべて「no product changes in cli」で waiting になる（PJR-JSEY の smoke で発覚）。

## 2. 入力

- 2026-12-08 の PJR-JSEY の smoke（S3PZ の作業 9）で、executor は個票だけを変えて完了したのに、`block_reason`「no product changes in cli although the plan targets it」で waiting になった
- 原因: exec run の setup が expandPromptRefs(readPlanFile(planPath)) で plan を展開し、共通の規約の節の参照が cli:docs/ja/specdojo/exec-templates/xp-common-conventions-template.md などになる。editOutcomeFailure（cli:src/exec/run/agent-pipeline.ts）がこの展開後の文面を targetedProductRepos（cli:src/exec/executor-outcome-checks.ts）に渡し、本文の `<repo>`:`<path>` の正規表現で cli を対象と判定する。失敗した plan を同じ手順で展開して ['cli'] が返ることを手元で再現した
- 利用者の決定（2026-12-08）: 直した CLI は 0.15.1 の公開の前に、specdojo-cli の npm link で specdojo-specdojo へ当てて先に試す

## 3. 完了条件

- `cli:src/exec/run/agent-pipeline.ts` の `editOutcomeFailure` が対象のリポジトリを判定するとき、共通の規約の節の取り込み（`readPlanFile` の `expandPlanConventions`）と `[[id]]` の展開（`expandPromptRefs`）で入った `<repo>:<path>` を数えない。判定には、展開する前の plan の本文、plan の frontmatter の `targets`、個票の `target_path`・`targets` を使う。
- `cli:src/exec/executor-outcome-checks.ts` の `targetedProductRepos` の既存の規則（approach の plan は frontmatter の `targets` だけで判定する、`app1: 説明` は数えない）を変えない。
- 次の 3 件を確かめるテストを `cli:tests/` に足す。
  - 規約の節が `cli:docs/ja/specdojo/exec-templates/xp-common-conventions-template.md` に展開される plan（2026-12-08 の PJR-JSEY の run と同じ形）で、`cli` が対象にならず、`cli` に変更が無くても `no product changes` で止まらない。
  - 展開する前の plan の本文に `cli:src/<path>` と書いた plan では、従来どおり `cli` が対象になる。
  - 個票の `targets` に `cli:<path>` がある場合も、従来どおり `cli` が対象になる。
- 変更は `cli:src/exec/` の下と `cli:tests/` の下に限る。`specdojo-specdojo` の文書・設定は変えない。
- 親の検証（`cli` の typecheck・lint・test-unit・test-integration を含む）が通る。
- 個票の対応結果の「CHANGELOG に書く事項」の小節に、区分 Fixed の行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                                                           | 担当 | 状態 | メモ                                                |
| --- | -------------------------------------------------------------------------------------------------------------- | ---- | ---- | --------------------------------------------------- |
| 1   | 失敗した PJR-JSEY の plan と同じ形の入力で、`targetedProductRepos` が `cli` を返すことをテストで再現する       | DEV  | open | 入力の原因の項を参照                                |
| 2   | `editOutcomeFailure` へ渡す plan を、展開する前の本文に替える（または展開で入った参照を除く）                  | DEV  | open | 対象は `cli:src/exec/run/` の下                     |
| 3   | 本文や `targets` に `cli:<path>` を書いた場合に、従来どおり対象になるテストを足す                              | DEV  | open | -                                                   |
| 4   | 対応結果に、実施内容と「CHANGELOG に書く事項」の小節を書く                                                     | DEV  | open | 区分は Fixed                                        |
| 5   | 統合の後、オーケストレーターが `specdojo-cli` で build と `npm link` をし、PJR-JSEY を `--resume` して確かめる | DEV  | open | 利用者の決定（2026-12-08）。executor の作業ではない |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
