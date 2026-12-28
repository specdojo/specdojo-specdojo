---
specdojo:
  id: prj-0001:xer-pjr-xvjm-20261228t005523z-8774aada
  type: exec-result
  task_id: PJR-XVJM
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XVJM/20261228T005523Z-8774aada/plan.md
  started_at: "2026-12-28T00:55:35.117Z"
  completed_at: "2026-12-28T01:05:43.268Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-docs"
---

# Edit Result

## 1. 実施内容

- 契約テストの型 3 種（`cbt-contracts`・`cbt-consistency`・`cbt-test-code`）を PJR-RS77 のレビューに沿って直し、template の案内と、契約一覧の sample の 401・403 の扱いも直しました。変更は日英の型の文書 各 10 件です。executor は、個票の更新と翻訳元のハッシュの更新も報告しています。
- 親の検証の `npm run test:docs`（`cli`）は失敗しています（exit 1）。`tests/docs/specdojo/shipped-doc-links.test.ts` が、`docs/en/specdojo/rulebooks/cbt-contracts-rulebook.md` の `[[ifx-cmd-receipt-print]]` と `[[nfr-availability]]` を「product の文書 ID ではない」と指摘しています。出力は一部が省略されているため、指摘の全件はここでは確認できません。
- executor の確認では、日英の契約一覧の sample を `test-docs generate` に読ませて errors 0 でした。警告は 30 件で、テストの実物が無いことによる `contract-untested` 29 件と、もとからある `undecided-source` 1 件です（英語版の内訳も同じ）。翻訳 469 件はすべて fresh でした。
- 親の検証のうち、`lint:md:changed`・`lint:fm:changed`・`lint:mermaid`・`lint:d2`・`validate:schema` は、実行された対象ですべて成功しました。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/cbt-contracts-recipe.md`: 日本語版と同じく、「正本の箇所」の良い例を直しました。
- `cli:docs/en/specdojo/recipes/cbt-test-code-recipe.md`: 日本語版と同じく、tag の文書 ID と下位の項目の書き方を追記しました。
- `cli:docs/en/specdojo/rulebooks/cbt-contracts-rulebook.md`: 日本語版と同じく、「正本」の列の書き方の決まりと良い例を直しました。親の検証の `test:docs` は、このファイル内の wikilink を指摘しています。
- `cli:docs/en/specdojo/rulebooks/cbt-test-code-rulebook.md`: 日本語版と同じく、tag の文書 ID と下位の項目の書き方を追記しました。
- `cli:docs/en/specdojo/samples/cbt-consistency-sample.md`: 日本語版と同じく、呼出順序・再送条件・時間切れの突き合わせの行と確認の記録の行を足しました。
- `cli:docs/en/specdojo/samples/cbt-contracts-sample.md`: 日本語版と同じく、401・403 を載せない理由と担保先を書きました。
- `cli:docs/en/specdojo/samples/cbt-policy-sample.md`: 日本語版と同じく、契約の整合の段の頻度を直しました。
- `cli:docs/en/specdojo/templates/cbt-contracts-template.md`: 日本語版と同じく、「正本」の書き方の案内をそろえました。
- `cli:docs/en/specdojo/templates/cbt-smoke-template.md`: 日本語版と同じく、未確定の事項が無いときは章ごと削除する扱いにしました。
- `cli:docs/en/specdojo/templates/cbt-test-code-template.md`: 日本語版と同じく、未確定の事項が無いときは章ごと削除する扱いにしました。
- `cli:docs/ja/specdojo/recipes/cbt-contracts-recipe.md`: 「正本の箇所」の良い例を、道具が文書として読める書き方にそろえました。
- `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md`: 要求の tag に書く文書 ID が短い ID であることと、下位の項目の書き方を追記しました。
- `cli:docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md`: 「正本」の列の文書は wikilink で書き、できない文書は先頭のコードスパンに書く決まりを足し、良い例をこの形にそろえました。
- `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`: 要求の tag に書く文書 ID は短い ID であることと、下位の項目の書き方を追記しました。
- `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md`: テスト方針の関門が求める、呼出順序・再送条件・時間切れの突き合わせの行と、確認の記録の行を足しました。
- `cli:docs/ja/specdojo/samples/cbt-contracts-sample.md`: 売上 API の 401・403 を契約の行に載せない理由と担保先を書きました。
- `cli:docs/ja/specdojo/samples/cbt-policy-sample.md`: 契約の整合の段の頻度を、レビューの直し方の案に合わせて直しました。
- `cli:docs/ja/specdojo/templates/cbt-contracts-template.md`: 案内を、rulebook と同じ「正本」の書き方にそろえました。
- `cli:docs/ja/specdojo/templates/cbt-smoke-template.md`: 未確定の事項が無いときの扱いを、ほかの型と同じ「章ごと削除する」にしました。
- `cli:docs/ja/specdojo/templates/cbt-test-code-template.md`: 未確定の事項が無いときの扱いを、ほかの型と同じ「章ごと削除する」にしました。

## 3. 申し送り

- `npm run test:docs`（`cli`）の失敗は未解消です。`shipped-doc-links.test.ts` が指摘する wikilink の書き方を直して再実行してください。日本語版など、ほかのファイルにも指摘があるかは `docs/ja/projects/prj-0001/execution/runs/register/PJR-XVJM/20261228T005523Z-8774aada/parent-validation-attempt-1-cli_test-docs.log` で確認してください。
- 直した所の Fable による見直しは PJR-604Y で行う。確定（ready への変更）は indie が判断する。
- 売上 API の 401・403 は契約の行にせず、「対象外と担保先」に理由と担保先を書いた。行にすると cbt-test-code-sample の「契約一覧に権限の契約はない」などの記述も変わるためである。見直しで妥当かを見てほしい。
- 完了条件に名前の無い 2 か所も直した。cbt-contracts-recipe の「正本の箇所」の良い例（同じ読み違いを起こす形）と、cbt-policy-sample の契約の整合の段の頻度（レビューの直し方の案にある）である。
- 「確定の後に直せること」の残り 2 件は直していない。cbt-test-code-sample の架空の検査の名前は題材の中の例で、決まりを誤る原因にならない。内部の部品のテストの置き場を設定の `internal_tests` とそろえる案内は、確定の後に足しても、すでに書いた文書が変わらない。
- CHANGELOG に書く事項の区分・文案・利用者への影響は、個票の対応結果の「CHANGELOG に書く事項」に書いた。CHANGELOG.md は変えていない。
- 英語版の rulebook と recipe の良い例は日本語版と同じ形に直したが、道具で読ませたのは日本語版の例だけである。契約一覧の sample は日英とも読ませた。cbt-consistency-sample は test-docs が読まない型のため、契約一覧の相手の行と目で突き合わせた。
- 確認用のファイルが project と cli の tmp/xvjm/ に残っている（削除に承認が要ったため）。tmp/ は commit の対象外である。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script が無い。個票の参照は wikilink とインラインコードだけで書いた。）

## 4. 進め方

PJR-RS77（Fable によるレビュー）の直すことの一覧に沿って、日本語版と英語版の型の文書を同じ内容に直しました。要求の tag に修飾つきの ID を書けるようにする案は、区切りの書式が変わり、既にある tag の書き直しが要るため採らず、短い ID で書く決まりを明記しました。直した日本語版の例と日英の契約一覧の sample は `test-docs generate` に読ませて確かめました。
