---
specdojo:
  id: prj-0001:xer-pjr-qf4g-20261223t062748z-011e1b61
  type: exec-result
  task_id: PJR-QF4G
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-QF4G/20261223T062748Z-011e1b61/plan.md
  started_at: "2026-12-23T06:28:40.606Z"
  completed_at: "2026-12-23T06:38:27.085Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 17 組の英語版 13 件を原文と全文照合し、英語だけでも通読した。10 件に計 36 か所（意味・範囲 22、読みやすさ 14）の直しを入れ、3 件は変更なし。数値・ID・規則の強さ・条件と例外に食い違いは無かった。個票の作業内容・対応結果・関連ドキュメントを記入した。構造の検査は executor では実行できず、親の検証に任せた。

## 2. 変更ファイル

- `cli:docs/en/specdojo/samples/kinuya-accounting-bac-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-bes-advisor-report-sent-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-bps-advisor-report-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-bps-import-reconciliation-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-bps-monthly-journal-file-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-br-journal-mapping-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-br-monthly-import-content-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-br-receivable-check-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-cdfd-bridge-sample.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-dmd-opening-balance-sample.md`: 変更

## 3. 申し送り

- 構造の検査（`translation-structure`）は executor の環境で実行が許可されなかった。直しは行の中の語句だけで、行数・見出し・表・コードブロック・リンクは変えていないが、親の検証 `cli:test-docs` の結果で確かめてほしい。Markdown の lint も親の検証（`cli:lint-md-changed`・`lint-md-changed`）に任せた。用語の warning の一覧は orchestrator が流して見る。
- `catalog validate` は出力に error 行が 0 件であることだけ確かめた。終了コードは executor の環境で取得できなかった。warning は、きぬや会計の完成例をどの作成ルールも宣言していないという、本項目の範囲の外のもの。
- 翻訳標準に足す決まりの案 1: 記録が「残る」「残す」は `is recorded`・`record` と訳し、`remain` は前からの状態が続く意味にだけ使う（4 件の文書に 10 か所あった）。
- 翻訳標準に足す決まりの案 2: 「`_ASSUMPTION_` の例である」「`_ASSUMPTION_` の値で」は `_ASSUMPTION_` examples・`_ASSUMPTION_` values と訳し、`examples of` を使わない（5 件の文書にあった）。
- 翻訳標準に足す決まりの案 3: 判定の結果名（対象なし・要確認・判定不能など）を文に置くときは `results in …`・`returns a … result` の形にし、`is nothing to import`・`becomes nothing to import` は使わない（5 件の文書にあった）。
- 用語集の完成例 `gl-sample.yaml` に足す案: きぬや会計の完成例の語が無く、組の間で訳が割れている。第 17 組の 13 件 / 範囲の外の 4 件（`kinuya-accounting-prj-overview-sample`・`kinuya-accounting-prj-scope-sample`・`kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample`・`kinuya-accounting-mip-index-sample`）の順に、確認資料 confirmation report / check report、確認日 confirmation date / check date、商品 merchandise / product inventory、決算 year-end accounts / annual accounts、手書きの帳面 handwritten notebooks / handwritten books、取り込み記録 import log / import record(s)、差 difference / discrepancy。用語集に足してからどちらかにそろえる。範囲の外の 4 件は変えていない。
- 原文の側の論点 1（直していない）: `cli:docs/ja/specdojo/samples/kinuya-accounting-bps-import-reconciliation-sample.md` の例外 E-01 の処置「年度を切り替えていなければ、前の年度に戻せるか確かめる」は条件が逆に読める。戻せるかを確かめるのは年度を切り替えた後のはず。訳は字面どおりのままにした。
- 原文の側の論点 2（直していない）: `cli:docs/ja/specdojo/samples/kinuya-accounting-bac-sample.md` の BAC-04 の期待結果「2 月分のファイルに 1 月の 50 件の打ち消しだけが入り」は、2 月の新規の仕訳も入るため、「だけ」が 1 月の分にかかることを書いたほうがよい。訳は `For January, …` と補って読んでおり、変えずに残した。
- 一時ファイルは作っていない。CHANGELOG の文案は統括の項目でまとめるため書いていない。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-QF4G` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-QF4G` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-QF4G` | merged    | not applicable | `aa63eee4080e602b3f8264af3523df5866a98100` | 2026-12-23T06:39:06.824Z |
| `prj-0001:PJR-QF4G` | `vscode`   | `develop`              | `exec/prj-0001-PJR-QF4G` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T06:39:06.824Z |

<!-- markdownlint-enable MD013 -->
