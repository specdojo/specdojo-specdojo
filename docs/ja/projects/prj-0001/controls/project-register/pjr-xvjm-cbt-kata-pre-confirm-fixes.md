---
specdojo:
  id: prj-0001:pjr-xvjm-cbt-kata-pre-confirm-fixes
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T00:37:47Z"
  due_on: null
  completed_at: "2026-12-28T01:29:22Z"
  conclusion: 契約テストの型 3 種の、道具の読み方と合わない例と sample の抜けを直し、リンクの検査が例を読み違える点も直した。0.23.0 に入る
  derived_from:
    - PJR-RS77
  commit_type: fix
  commit_scope: kata
---

# PJR-XVJM 契約テストの型 3 種の、確定の前の直しをする

## 1. 概要

道具の読み方と合わない例、sample の抜け、tag の文書 ID の書き方を、Fable のレビューに沿って直す。

## 2. 入力

- 由来: PJR-RS77（Fable による契約テストの型 5 種のレビュー）の対応結果の「直すことの一覧」と「確定の後に直せること」。場所と直し方の案はそこにある
- 進め方: indie が 2026-12-28 に承認した「Fable が読み、opus が直し、直した所を Fable が見直し、indie が確定する」の、直しの段である
- 対象: `cli:docs/ja/specdojo/` の `cbt-contracts`・`cbt-consistency`・`cbt-test-code` の型と、対応する英語版
- 入れる版: 0.23.0

## 3. 完了条件

- `cbt-contracts`: 「正本」の列の文書の書き方（wikilink、できないときのコードスパン）を rulebook と template に書き、良い例を道具が正しく読む形に直してある。
- `cbt-consistency`: sample に、抜けている突き合わせの行と、人の確認の記録の行を足し、rulebook の決まりとテスト方針の sample の関門に合わせてある。
- `cbt-test-code`: tag に書く文書 ID が短い ID であることと、下位の項目の書き方を、rulebook と recipe に書いてある（選択肢 A。道具と書式は変えない）。
- 「確定の後に直せること」のうち、template の「メモ / 将来課題」の扱いをそろえる件と、契約一覧の sample の `401`・`403` の件を、一緒に直してある。残りは直さず、理由を対応結果に書く。
- 直した表と例を、`specdojo test-docs` の道具で実際に読ませ、意図どおりに読まれることを確かめてある。
- 英語版をそろえ、翻訳元のハッシュを更新してある。
- 上のほかの言い回しや構成は変えない。文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。型の採点も流さない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                           |
| --- | -------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | 直す前の書き方が `unknown-source`、修飾つきの ID の tag が `unknown-id` になることを再現した   |
| 2   | 直して、道具で読ませて確かめる         | DEV  | done | 起票時の雛形の行（直してテストを足す）を書き換えた。再開の指示で、リンクの検査のテストも直した |
| 3   | 対応結果にまとめる                     | DEV  | done | -                                                                                              |

## 5. 対応結果

PJR-RS77 の「直すことの一覧」の 3 件と、「確定の後に直せること」のうち 2 件を、日本語版と英語版に反映した。道具・書式・`status` は変えていない。

### 5.1. 実施内容

対象は `cli:docs/ja/specdojo/` と `cli:docs/en/specdojo/` の同じ名前の文書（各 10 件）。

| 由来     | 文書                                             | 直した内容                                                                                                                                                                                                                       |
| -------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 一覧の 1 | `cbt-contracts-rulebook`                         | 「正本」の列に、文書は ID の wikilink で書き、できない未同梱の文書は先頭のコードスパンに書く決まりを足した。良い例 3 件を、表のセルにそのまま写せる wikilink の形にした。「テストの置き場」はコードスパン 1 つで書くことも足した |
| 一覧の 1 | `cbt-contracts-template`                         | 「正本」の列の案内を「正本の文書の wikilink と、見出し・要件」にした                                                                                                                                                             |
| 一覧の 1 | `cbt-contracts-recipe`                           | 「正本の箇所」の良い例も同じ読み違いを起こす形だったため、wikilink の形にした（レビューの一覧には無い箇所）                                                                                                                      |
| 一覧の 2 | `cbt-consistency-sample`                         | 両立性の行を 2 つ（印刷コマンド連携仕様、売上 API の `429`・`500`）と、人の確認の記録の行を 1 つ足した。行を置いたため、メモの「印刷の 1 回の起動の長さ」を消した                                                                |
| 一覧の 2 | `cbt-policy-sample`                              | 契約の整合の段の頻度に、正本の変更時（後方互換と突き合わせ）と配置のたび（配置する版）を足し、整合性の確認の sample の契機とそろえた                                                                                             |
| 一覧の 3 | `cbt-test-code-rulebook`・`cbt-test-code-recipe` | tag の要求文書 ID は短い ID で書くこと、短い ID が重なるときの扱い（rulebook だけ）、下位の項目の書き方を足した（選択肢 A）                                                                                                      |
| 確定の後 | `cbt-smoke-template`・`cbt-test-code-template`   | 「メモ / 将来課題」の案内を、ほかの 3 つの template と同じ「章ごと削除する」にした                                                                                                                                               |
| 確定の後 | `cbt-contracts-sample`                           | 売上 API の `401`・`403` を「対象外と担保先」に載せた                                                                                                                                                                            |

- `401`・`403` は契約の行にせず、載せない理由と担保先を書いた。行にすると、`cbt-test-code-sample` の「契約一覧に権限の契約はない」やテスト方針の sample の記述も変わり、範囲が広がるためである。
- 英語版 10 件の翻訳元のハッシュと日付を更新した。
- 1 回目の親の検証で `cli:tests/docs/specdojo/shipped-doc-links.test.ts` が落ちた。二重のバッククォートで囲んだ良い例の wikilink を、検査がリンクと数えたためである。型の例は変えず、検査の `linkableText` を、開きと同じ数のバッククォートで閉じるコードスパンを除くように直した。コードスパンの外と、閉じていないバッククォートの後の wikilink が今までどおり検査の対象に残ることを確かめるテストを 1 件足した。

### 5.2. 確かめたこと

- 良い例: rulebook の良い例 3 件と recipe の良い例を契約一覧の表に写し、`specdojo test-docs generate` に読ませた。文書は `ifx-cmd-receipt-print`・`nfr-availability`・`ifx-api-sales`、箇所は後ろのコードスパンと読まれた。先頭のコードスパンで書いた文書も読まれ、直す前の書き方だけが `unknown-source` になった。
- tag: `@req:bac-checkout:BAC-01` と `@req:bac-checkout:BAC-01:C-01` は `prj-0001:bac-checkout` の `BAC-01` に結ばれ、`@req:prj-0001:bac-checkout:BAC-01` は `unknown-id` になった。
- sample: 日英の `cbt-contracts-sample` を読ませ、正本・要求・段・母集団の誤りは 0 件だった。`undecided-source` の 1 件は、もとからある商品マスタの行である。テストの実物が無いため、`contract-untested` は警告として出る。
- `cbt-consistency-sample` は、`test-docs` が読まない型である。契約一覧の相手の行と目で突き合わせ、すべてに両立性の行かメモがあることを確かめた。
- `index stale-translations` は、469 件すべてが新しい（stale 0 件）。
- リンクの検査: `shipped-doc-links.test.ts` だけを流し、4 件すべてが通った。

### 5.3. 直さなかったこと

- `cbt-test-code-sample` の CI の検査の名前（架空の `npm run check:test-placement`）: 完了条件の対象に無い。架空の題材の中の例で、書く人が決まりを誤る原因にならない。
- 内部の部品のテストの置き場を、文書の行と設定の `internal_tests` でそろえる案内: 完了条件の対象に無い。型の決まりは正しく、確定の後に足しても、すでに書いた文書は変わらない。

### 5.4. CHANGELOG に書く事項

- 区分「修正」: 「契約テストの型で、道具の読み方と合わない例と、sample の抜けを直しました。`cbt-contracts` は、「正本」の列の文書を wikilink で書くこと（できない文書は先頭のコードスパン）を決まりに書きました。`cbt-test-code` は、tag の要求文書 ID が短い ID であることと、下位の項目の書き方を書きました。`cbt-consistency` の sample には、文書間の照合の行と確認の記録の行を足しました。」
- すでに型を使っている利用者への影響: 道具と書式は変わらない。「正本」の列の文書を地の文で書いていて `unknown-source` が出る行は、wikilink に直す。tag に修飾つきの ID を書いていて `unknown-id` が出るテストは、短い ID に直す。

### 5.5. 残課題

- 直した所を Fable が見直し、indie が確定を判断する。見直しは PJR-604Y で行う。

## 6. 関連ドキュメント

- [[prj-0001:pjr-rs77-kata-confirm-review-cbt]]（由来）
- [[prj-0001:pjr-604y-nfr-cbt-kata-recheck]]（直した所の見直し）
- [[specdojo:cbt-contracts-rulebook]]
- [[specdojo:cbt-consistency-rulebook]]
- [[specdojo:cbt-test-code-rulebook]]
