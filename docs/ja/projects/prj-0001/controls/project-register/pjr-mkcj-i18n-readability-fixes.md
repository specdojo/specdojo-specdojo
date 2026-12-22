---
specdojo:
  id: prj-0001:pjr-mkcj-i18n-readability-fixes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T15:49:05Z"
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

| No  | 作業                                       | 担当 | 状態 | メモ |
| --- | ------------------------------------------ | ---- | ---- | ---- |
| 1   | 用語集と翻訳標準に訳し分けを足す           | DEV  | open | -    |
| 2   | 英語版 3 件を直し、pjr-rulebook を訳し直す | DEV  | open | -    |
| 3   | ほかの英語版を検索して直し、検証する       | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
