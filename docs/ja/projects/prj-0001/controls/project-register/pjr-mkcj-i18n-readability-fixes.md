---
specdojo:
  id: prj-0001:pjr-mkcj-i18n-readability-fixes
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T15:49:05Z"
  completed_at: "2026-12-22T16:12:04Z"
  conclusion: 6 点の訳し分けを用語集と翻訳標準に入れ、英語版 3 件を直し、pjr-rulebook を今の原文から訳し直した。
  derived_from:
    - PJR-CYHR
---

# PJR-MKCJ 英語版の読みにくい訳と紛らわしい訳語を直す

## 1. 概要

見直しとレビューの訳し分けなど 6 点を用語集と翻訳標準に入れ、英語版 3 件を直し、pjr-rulebook を訳し直す

## 2. 入力

- 2026-12-23 に indie が 6 点の直しを承認した。記帳の訳は、当初の案 register update がコマンド名と紛れるため recording にする

## 3. 完了条件

対象は cli の `feature/v0.20.0-i18n` の版とする。

用語集と翻訳標準（同じ種類の誤りを全件の英訳で繰り返さないため）:

- `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` と翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）から、次の訳し分けが分かる。すでに分かる記述があれば足さない。

| 原文                                     | 訳                                                                                                                                            |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 見直す（直すために改めて検討する）       | revise または revisit。review は、レビュー（段・役割・観点としての確かめ）にだけ使う                                                          |
| 必須性の「選択」（必須・条件付き・選択） | Optional。Selectable は使わない                                                                                                               |
| 記帳                                     | recording（動詞は record in the register）。record-keeping は使わない。コマンドの `register update` と紛れるため register update とも訳さない |
| 補う                                     | 文脈に合わせて add・fill in・complete など。supplement に固定しない                                                                           |
| 根拠のない具体化                         | adding unsupported details など、根拠が無い細部を書き足すことだと分かる言い方                                                                 |
| 見送る                                   | defer または leave as is。pass over は使わない                                                                                                |

英語版の文書:

- `cli:docs/en/specdojo/guides/ryu-guide.md`・`cli:docs/en/specdojo/rulebooks/cdfd-rulebook.md`・`cli:docs/en/specdojo/guides/register-operation-guide.md` の 3 件が、上の訳し分けに合っている。3 件とも全文を英語だけで通して読み、英語の読み手が意味を取り違える直訳や不自然な言い回しを直してある。
- `cli:docs/en/specdojo/rulebooks/pjr-rulebook.md` を今の原文から訳し直してあり、`register-operation-guide.md` が指す見出しがすべて英語版の `pjr-rulebook.md` にある。`translated_from` は今の形式（`source_hash` と `date`）である。
- ほかの英語版でも、上の表に反する訳（`record-keeping`・`Selectable`・`pass over`、「見直す」の意味の `review`）を検索して直してある。検索の結果を対応結果に書く。
- 見出しを変えたときは、同じ文書とほかの英語版からの参照（引用符・コード表記の章名と、アンカーのリンク）も合わせてある。
- 規則の強さと、条件・例外・数値を変えない。日本語の原文は、翻訳標準と用語集のほかは変えない。`status` は draft のままにする。

検証と報告:

- 構造の検査（`cli:tests/docs/specdojo/translations.test.ts`）で、訳し直した `pjr-rulebook.md` と 3 件の error が 0 件である。
- 整形・lint・関係する単体テストを流す。全件のテストと `docs:build` はオーケストレーターが確かめるので、流せないことだけを理由に incomplete にしない。全件のテストは報告の validations に載せない。
- `CHANGELOG.md` と保護された設定は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。

## 4. 作業内容

| No  | 作業                                       | 担当 | 状態 | メモ                                        |
| --- | ------------------------------------------ | ---- | ---- | ------------------------------------------- |
| 1   | 用語集と翻訳標準に訳し分けを足す           | DEV  | done | 記帳は用語集、ほかの 5 点は翻訳標準に置いた |
| 2   | 英語版 3 件を直し、pjr-rulebook を訳し直す | DEV  | done | 見出しの参照も合わせた                      |
| 3   | ほかの英語版を検索して直し、検証する       | DEV  | done | 構造の検査は親の `test:docs` で確かめる     |

## 5. 対応結果

実施内容:

- 用語集（共通）の「記帳」の `englishName` を `record-keeping` から `recording` に変え、使わない訳を注記に足した。用語 ID `tm-record-keeping` は、ほかの文書が参照しているため変えていない。
- 翻訳標準の「強さと言い回し」に、必須性の「選択」・見直す・補う・根拠のない具体化・見送るの訳を足した。
- `ryu-guide.md`・`cdfd-rulebook.md`・`register-operation-guide.md` の英語版を全文読み、6 点の訳し分けに合わせ、意味を取り違える直訳を直した。`ryu-guide.md` で変えた見出しは、文書内の参照も合わせた。
- 個票の節の名前は、英語版の template の見出し（`Inputs`・`Awaiting decisions`・`Rationale` など）に合わせた。
- `pjr-rulebook.md` を今の原文から訳し直し、`translated_from` を `source_hash` と `date` の形式にした。`register-operation-guide.md` が指す 3 つの見出し（`Ending without going through intermediate statuses`・`Transition criteria for the ticket status`・`Generated list and derived views`）がある。

ほかの英語版の検索の結果（`docs/en` 全体）:

| 検索した訳                  | 直した文書                                                                                              | 直した後 |
| --------------------------- | ------------------------------------------------------------------------------------------------------- | -------- |
| `record-keeping`            | `exec-operation-guide.md`                                                                               | 0 件     |
| `Selectable`                | `cdfd-recipe.md`・`cdfd-template.md`                                                                    | 0 件     |
| `pass over`                 | 3 件のほかには無い                                                                                      | 0 件     |
| `supplement`                | `exec-operation-guide.md`・`sch-rulebook.md`                                                            | 0 件     |
| 「見直す」の意味の `review` | `cdfd-recipe.md`、`prj-issues-and-approach` の rulebook・recipe・sample・template、`sf-index-sample.md` | 0 件     |

`review` は、レビュー・審査・人による確かめの意味のものだけを残した。

検証:

- 用語集の schema の検査と参照の検査、Prettier の検査を通した。
- 見出しの階層、表の数と行数、wikilink が `pjr-rulebook.md` の原文と一致することを照合した。ほかの 3 件は、表の行の総数が原文と一致することを照合した。
- 構造の検査の CLI は executor の権限では実行できなかった。`translations.test.ts` は親の `test:docs` で流れ、この 4 件の error が 0 件であることを確かめる。

CHANGELOG に書く事項:

- 英語版の流のガイド・概念データフロー図の rulebook・登録簿運用ガイドなどの読みにくい訳を直し、プロジェクト登録簿の rulebook の英語版を今の原文から訳し直した。用語集の「記帳」の英語名を `recording` に変え、翻訳標準に訳し分けを足した。

残課題:

- `register-operation-guide.md` の原文は、内容が変質したときに type を `register update` で見直すと書くが、用語集（登録簿）は `register update` では分類を変えられないとする。原文は対象外のため変えず、訳は原文のままにした。どちらが正しいかを確かめて原文を直す。
- `exec-operation-guide.md` の英語版は、個票の「作業内容」の表を “Work content” と訳しているが、英語版の template の見出しは `Work items` である。今回の 6 点の外のため変えていない。
- worktree の `tmp/mkcj-edit.py` は、削除に承認が要り消せなかったため空にした。commit の対象外で、worktree を外すと消える。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cyhr-i18n-docs-and-kata]]: 起票元
- [[specdojo:translation-standard|翻訳標準]]: 訳し分けの追加先
- [[gl-common|用語集（共通）]]: 「記帳」の訳の正本
