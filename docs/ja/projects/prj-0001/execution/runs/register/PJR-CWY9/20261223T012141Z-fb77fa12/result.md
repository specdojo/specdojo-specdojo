---
specdojo:
  id: prj-0001:xer-pjr-cwy9-20261223t012141z-fb77fa12
  type: exec-result
  task_id: PJR-CWY9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-CWY9/20261223T012141Z-fb77fa12/plan.md
  started_at: "2026-12-23T01:21:52.886Z"
  completed_at: "2026-12-23T01:34:41.731Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 6 組の英語版 17 件を原文と 1 文ずつ照合し、英語だけで通読して、14 件の 62 か所（意味・範囲・訳語 30、読みやすさ 32）を直した。強さ・数値・条件・例外の食い違いと抜け・足しすぎはなかった。整形は通り、Markdown lint と構造の検査は実行が許可されず親の検証に任せた。個票の作業内容・対応結果・関連ドキュメントを記入した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/cbt-smoke-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/cbt-test-code-recipe.md`: 変更
- `cli:docs/en/specdojo/recipes/cdfd-uc-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cbt-smoke-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cbt-test-code-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdfd-d2-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdfd-d2-sequence-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdfd-mermaid-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdfd-mermaid-sequence-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdfd-uc-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/cbt-policy-sample.md`: 変更
- `cli:docs/en/specdojo/samples/cbt-smoke-sample.md`: 変更
- `cli:docs/en/specdojo/samples/cbt-test-code-sample.md`: 変更
- `cli:docs/en/specdojo/samples/cdfd-uc-sample.md`: 変更

## 3. 申し送り

- Markdown lint と `translation-structure` は executor に実行が許可されなかった（`node packages/docs-lint/bin/specdojo-docs-lint.js` と `npx specdojo-docs-lint` のどちらも承認待ちで止まった）。親の検証の `cli:lint-md-changed` と `cli:test-docs` で確かめる。直したのは本文と表のセルの文だけで、見出し・表の行と列・コードブロックの行・wikilink・`translated_from` は変えていない。用語の警告の一覧は orchestrator が流して見る。
- 作業用のファイル `tmp/cwy9/rep.py` と `tmp/cwy9/s1.json`（project の task worktree）は、削除が許可されず残っている。`tmp/` は commit の対象外。
- 直さなかった判断: バッククォートの中の日本語の値を英語にした訳（`なし` を `None`、`合格`・`不合格`・`未実施`・`保留` を `Pass`・`Fail`・`Not performed`・`On hold`、`母集団` を `Population`、例のテスト名）は、翻訳標準の「訳さないもの」の文面と違うが、英語の成果物に書き手が記入する値で、範囲の外の `cbt-contracts` の英語版とも同じ訳のため、そのままにした。
- 直さなかった判断: 「照合の外」の `outside the matching` は範囲の外の `cbt-policy-rulebook`・`cbt-contracts-recipe` の英語版と同じ行の名前、「縦の線」の `vertical line` は範囲の外の `cdfd-rulebook` の英語版が `vertical lifeline`、「売場商品」の `goods for the shelf` は範囲の外の `cdfd-sample` の英語版と同じ訳で、どれも範囲の外と合わせて決める必要があるため、そのままにした。今回「照合先」だけを用語集に合わせて `compared against` にしたので、`outside the matching` と語が分かれている。
- 決まりの案（翻訳標準）: 「対応のない主張」を `claims that nothing corresponds to` に固定する（`counterpart` は Contract-Based Testing の「相手」の訳語と紛れる）。「補完」は欠けた情報を埋める意味では `fill in` とし、`complete`・`completion` を避ける。「削る」は `cut` でなく `remove`。件数だけを指す「件数」は `count`。「訳さないもの」に、書き手が記入する値は訳し、道具が読む値だけ日本語のまま残す区別を書く。
- 決まりの案（用語集）: 「照合」を足して `compare` と `matching` のどちらかにそろえる。「縦の線」を足して `vertical line` と `vertical lifeline` のどちらかにそろえる。完成例の用語集に「売場商品」を足す（候補 `goods on the sales floor`）。
- 原文の側の食い違い（直していない）: `cdfd-d2-sequence-rulebook` の全体方針がかぎ括弧で挙げる「縦の線」という名前の章・列が無い（該当は列「縦の線にする要素」と節「縦の線と出来事」）。`cdfd-uc-rulebook` の「概念データフロー」が同じものを「開始イベント」「開始の出来事」と呼び分けている。`cdfd-mermaid-rulebook` の「ノードとコンテナ」の箇条書きが空行で 2 つのリストに分かれている。「なし」の書き方が `cbt-policy-template`・`cbt-test-code-rulebook` はバッククォート、`cbt-smoke-template`・`cbt-test-code-template` はかぎ括弧でそろっていない。
- 英語版がまだ無く、挙げた章の名前を照合できていない参照先: `clis-sample`、`sac-sample`、`nfr-security-safety-sample`、`nfr-availability-sample`、`nfr-usability-sample`、`ifx-api-sample`、`ifx-cmd-sample`、`opr-incident-sample`（“Evidence”、“Switching to paper shop copies of sales, and copying and reconciliation”）、`nfr-performance-rulebook`（“Scope of application and load conditions”、“Measurement and verification methods”、“Unresolved matters”）、`sac-rulebook`（“Premises”、“Operation”、“Expected results”、“Assessment method”）。英訳が入ったときに照合し直す。
- `catalog validate` は終了コード 0 だが、対象の外の成果物について `based_on` を検証する文書が見つからない warning と、rulebook が宣言していない sample の warning が出た。本項目の変更によるものではなく、カタログと設定は変えていない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script が無い（実行すると Missing script で終わる））
- 人の確認が必要: `npx specdojo-docs-lint translation-structure docs/en/specdojo/rulebooks/cbt-smoke-rulebook.md`（executor の sandbox では実行が承認待ちで止まった。直した 14 件を含む 17 件の構造の検査は、親の検証の `cli:test-docs` か orchestrator が流して確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-CWY9` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-CWY9` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-CWY9` | merged    | not applicable | `85ba1db4143158a47dfda1af081fa880e9b6511e` | 2026-12-23T01:35:22.895Z |
| `prj-0001:PJR-CWY9` | `vscode`   | `develop`              | `exec/prj-0001-PJR-CWY9` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T01:35:22.895Z |

<!-- markdownlint-enable MD013 -->
