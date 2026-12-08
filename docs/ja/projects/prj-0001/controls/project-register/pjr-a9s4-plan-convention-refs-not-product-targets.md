---
specdojo:
  id: prj-0001:pjr-a9s4-plan-convention-refs-not-product-targets
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-08T14:29:48Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-08T14:47:20Z"
  conclusion: exec run の対象リポジトリの判定を、規約の写しを取り込む前の plan で行うよう直した（specdojo-cli fdd14f5）
  derived_from:
    - PJR-S3PZ
---

# PJR-A9S4 plan の展開した規約の参照をプロダクトリポジトリの対象と数えない

## 1. 概要

repos で cli を宣言した prj-0001 では、plan の共通の規約の節の [[specdojo:...]] が cli:docs/... に展開され、targetedProductRepos が cli を対象と数える。そのため cli を変えない exec run --register がすべて「no product changes in cli」で waiting になる（PJR-JSEY の smoke で発覚）。

## 2. 入力

- 2026-12-08 の PJR-JSEY の smoke（S3PZ の作業 9）で、executor は個票だけを変えて完了したのに、`block_reason`「no product changes in cli although the plan targets it」で waiting になった
- 原因（2026-12-08 に訂正）: plan の共通規約の写し（execution/conventions/`<sha256>.txt`）に、cli:src/shared/plan-templates.ts の conventionsResourceReference がテンプレートの置き場を cli:docs/ja/specdojo/exec-templates/xp-common-conventions-template.md の形で書く。exec run が readPlanFile でこの写しを plan へ取り込み、editOutcomeFailure（cli:src/exec/run/agent-pipeline.ts）がその文面を targetedProductRepos（cli:src/exec/executor-outcome-checks.ts）に渡して cli を対象と判定した。起票の時点では [[specdojo:...]] の展開が原因と書いたが誤りだった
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

| No  | 作業                                                                                                           | 担当 | 状態 | メモ                                                                                        |
| --- | -------------------------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------- |
| 1   | 失敗した PJR-JSEY の plan と同じ形の入力で、`targetedProductRepos` が `cli` を返すことをテストで再現する       | DEV  | done | `cli:tests/src/exec/run/edit-outcome-targets.test.ts` の最初のテストで再現を確かめる        |
| 2   | `editOutcomeFailure` へ渡す plan を、展開する前の本文に替える（または展開で入った参照を除く）                  | DEV  | done | plan のファイルをそのまま読む `planTextForTargets` を足した                                 |
| 3   | 本文や `targets` に `cli:<path>` を書いた場合に、従来どおり対象になるテストを足す                              | DEV  | done | 本文の場合と個票の `targets` の場合の 2 件                                                  |
| 4   | 対応結果に、実施内容と「CHANGELOG に書く事項」の小節を書く                                                     | DEV  | done | 区分は Fixed                                                                                |
| 5   | 統合の後、オーケストレーターが `specdojo-cli` で build と `npm link` をし、PJR-JSEY を `--resume` して確かめる | DEV  | open | 利用者の決定（2026-12-08）。統合の後にオーケストレーターが行う作業で、executor は実行しない |

## 5. 対応結果

### 5.1. 実施内容

- `cli:src/exec/run/agent-pipeline.ts`: `planTextForTargets` を足した。`planPath` の plan をファイルのまま読み、`readPlanFile` の規約の節の展開と `expandPromptRefs` の `[[id]]` の展開をする前の文面を返す。読めないときは従来どおりプロンプトの文面を返す。`editOutcomeFailure` は対象のリポジトリをこの文面と個票の `target_path`・`targets`（`hints`）で判定する。frontmatter の `targets` も同じ文面から読む。
- `editOutcomeFailure` はテストのために export した。`targetedProductRepos` は変えていない（approach の plan は frontmatter の `targets` だけで判定する規則と、`app1: 説明` を数えない規則はそのまま）。
- `cli:tests/src/exec/run/edit-outcome-targets.test.ts` を足した。PJR-JSEY の run と同じ形の plan で `cli` が対象にならず `no product changes` で止まらないこと（展開後の文面を直接渡すと `['cli']` になることも確かめる）、本文の `cli:src/<path>` と個票の `targets` の `cli:<path>` で従来どおり止まること、plan のファイルが読めない場合にプロンプトの文面を使うことを確かめる。
- 単体の確認として `npx vitest run tests/src/exec/run/edit-outcome-targets.test.ts`（4 件成功）と、変更した 2 ファイルの `npx prettier --check` を `cli` で実行した。typecheck・lint・test-unit・test-integration は親の検証で確かめる。

### 5.2. CHANGELOG に書く事項

- Fixed: `exec run` は、plan に取り込まれた共通の規約の節や `[[id]]` の展開で入った `<repo>:<path>`（例: `cli:docs/...`）を、変更が必要なプロダクトリポジトリと数えなくなった。これらのリポジトリを変えないタスクが「no product changes in `<repo>` although the plan targets it」で waiting になっていた。対象は、展開する前の plan の本文と frontmatter の `targets`、個票の `target_path`・`targets` で判定する。

### 5.3. 残課題

- 作業内容の 5（統合の後の build・`npm link`・PJR-JSEY の `--resume` での確認）はオーケストレーターが行う。

## 6. 関連ドキュメント

- 派生元: PJR-S3PZ（PJR-JSEY の smoke で発覚）
