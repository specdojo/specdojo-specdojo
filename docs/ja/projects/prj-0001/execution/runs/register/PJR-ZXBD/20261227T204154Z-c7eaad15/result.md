---
specdojo:
  id: prj-0001:xer-pjr-zxbd-20261227t204154z-c7eaad15
  type: exec-result
  task_id: PJR-ZXBD
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ZXBD/20261227T204154Z-c7eaad15/plan.md
  started_at: "2026-12-27T20:44:20.240Z"
  completed_at: "2026-12-27T20:57:31.734Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-docs, cli:test-unit"
---

# Edit Result

## 1. 実施内容

- `guide`・`reference`・`standard` の大きさの指標で、検証や承認を主題とする章を、文書そのものの運用・検証の章と数えないようにしました。ほかの型の集計としきい値は変えていません。
- executor の報告では、127 件の比較で判定が変わったのは `exec-outcome-guide` だけでした (major から指摘なし)。
- 再開の回では一時ファイルが消えていることを確かめ、個票の対応結果の記述を「オーケストレーターが消した」に直しました。executor は完了と報告しています。
- 親の検証では `npm run test:docs` と `npm run test:unit` (いずれも cli) が失敗しています。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-grade.md`: 大きさの指標で運用・検証の章をどう数えるかの説明を、英語版のコマンドリファレンスに足しました。
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 大きさの指標で運用・検証の章をどう数えるかの説明を、日本語版のコマンドリファレンスに足しました。
- `cli:src/grade/size-metrics.ts`: `guide`・`reference`・`standard` では、「見直し条件」のように対象を書かない見出しの章、「この文書の検証」のように文書を名指しする見出しの章、その下で見出し語を含む小節だけを数えるようにしました。「検証結果の判定」のように具体的な対象が残る見出しは、主題の章とみなして数えません。
- `cli:tests/src/grade/size-metrics.test.ts`: 文書の運用の章として数える場合と、主題の章として数えない場合の両方を確かめるテストを足しました。

## 3. 申し送り

- 親の検証の `npm run test:docs` (cli) は exit 1 でした。出力では `tests/docs/specdojo/english-docs-japanese.test.ts` の 161 行目の検査が失敗し、差分に「検証結果の判定」「業務受入条件」の日本語を含む英語の文が出ています。英語版のコマンドリファレンスの記述と、この検査の扱いを確認してください。
- 親の検証の `npm run test:unit` (cli、関連テストのみ) も失敗しています。失敗の内容は渡された要約からは分からないため、`parent-validation-attempt-1-cli_test-unit.log` を確認してください。
- 見分け方: 見出し語・汎用の語・助詞を除いて具体的な対象が残る見出しを主題とみなす案を採った。文書ごとの宣言が要らず、今ある見出しを意図どおりに分けられたため。題名の語を使う案は、`exec-outcome-guide` の題名に「検証」が無く直らないため採らなかった。
- 限界: 見出しの文言だけで見分けるため、主題の章でも見出しが「検証」だけなら数える。文書の運用の章でも、見出しに別の対象を書けば数えない。
- `exec-outcome-guide` の採点の記録には、本文の重複などほかの指摘も残っている。判定は次の採点で決まる。
- プロジェクトの worktree に `tmp/inv.mts` と `tmp/inventory.txt` が残っている。`tmp/` は commit の対象外である。
- CHANGELOG に書く事項（区分: 修正）: `grade` の大きさの指標が、ガイド・リファレンス・標準で、検証や承認を主題として説明する章（「検証結果の判定」など）を、文書そのものの運用・検証の章と数えないようにしました。「見直し条件」「この文書の検証」のように文書そのものを扱う章は、今までどおり数えます（PJR-ZXBD）。
- 適用外の検証: `npm run validate:history-links`（プロジェクトの package.json に validate:history-links の script が無い）

## 4. 進め方

見出し語・汎用の語・助詞を除いて具体的な対象が残る見出しを、主題の章とみなします。文書ごとの宣言が要らず、今ある見出しを意図どおりに分けられるためです。題名の語を使う案は `exec-outcome-guide` が直らず、文書ごとに主題の章を宣言する案は文書が増えるたびに手当てが要り、見出し語から「検証」を外す案はほかの型の集計まで変わるため、採りませんでした。
