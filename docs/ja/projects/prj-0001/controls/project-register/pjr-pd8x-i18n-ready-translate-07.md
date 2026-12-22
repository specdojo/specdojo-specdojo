---
specdojo:
  id: prj-0001:pjr-pd8x-i18n-ready-translate-07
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
  registered_at: "2026-12-22T16:28:22Z"
  completed_at: "2026-12-22T20:26:53Z"
  conclusion: 第 07 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-PD8X ready の文書と型を英訳する（第 7 組／12）

## 1. 概要

全件の英訳のうち第 7 組の 14 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、英訳を順次進めるよう依頼した
- 訳すのは claude、レビューは同じ組の別の項目で codex が行う

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 14 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/recipes/cdfd-overview-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/cdfd-overview-rulebook.md`
  - `cli:docs/ja/specdojo/samples/cdfd-overview-sample.md`
  - `cli:docs/ja/specdojo/templates/cdfd-overview-template.md`
  - `cli:docs/ja/specdojo/rulebooks/cdt-rulebook.md`
  - `cli:docs/ja/specdojo/samples/cdt-sample.md`
  - `cli:docs/ja/specdojo/recipes/cpd-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/cpd-rulebook.md`
  - `cli:docs/ja/specdojo/samples/cpd-sample.md`
  - `cli:docs/ja/specdojo/templates/cpd-template.md`
  - `cli:docs/ja/specdojo/recipes/cxd-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/cxd-rulebook.md`
  - `cli:docs/ja/specdojo/samples/cxd-sample.md`
  - `cli:docs/ja/specdojo/templates/cxd-template.md`
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ                                                                                                     |
| --- | -------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------------- |
| 1   | 14 件の英語版を作る              | DEV  | done | `cli:docs/en/specdojo/` の同じ相対パスに新規作成した                                                     |
| 2   | 原文と構造を突き合わせ、整形する | DEV  | done | 行数・リンクと、図を持つ sample・template の日本語のない行を確かめた。構造の検査の本体は親の検証に任せた |

## 5. 対応結果

- 完了条件の 14 件を、翻訳標準と用語集に従って英訳した。`status` は draft、`translated_from` は今の形式である。
- 残した日本語の記号: `cdfd-overview-template` の D2 の 2 行（`_PROCESS_AREA_ID_〜_PROCESS_AREA_ID_`）の「〜」。かな・漢字のない行は、構造の検査が原文と同じ内容を求めるため変えられない。本文の範囲の書き方は「to」にしたので、この 2 行だけ書き方が違う。
- 「今の方式」（`cdfd-overview` の recipe と template）は、そのまま訳すと何を指すか分からないため、rulebook の「プロセスグループ方式」と同じ `process-group style` と訳した。原文も同じ語にそろえるのがよい。
- 構造の検査 `translation-structure` は、sandbox で起動が許可されず実行していない。用語の warning も見ていない。

用語集に無く、訳語を決めた語は次のとおり。

| 語                                                           | 訳                                                                                                        | 場所                                                                    |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| プロセスグループ方式 / 業務のまとまり / 補助操作 / 調整役    | process-group style / business grouping / auxiliary operation / coordinator                               | `cdfd-overview`                                                         |
| 顧客登録 / 月次見直し / 日次締め記録 / 商品の流れ            | customer registration / monthly revision / daily closing record / flow of goods                           | `cdfd-overview-sample`                                                  |
| 業務分類 / コード表 / 定義方式                               | business classification / coding scheme / definition method                                               | `cdt`。「分類一覧」の訳が code table のため、「コード表」は別の訳にした |
| 棚札タグ / 季節商品 / 試験商品                               | shelf label tag / seasonal product / experimental product                                                 | `cdt-sample`                                                            |
| 確定度 / 授受情報 / 接点                                     | certainty / information exchanged / point of contact（部品は contact point）                              | `cpd`・`cxd`                                                            |
| 控え / レシート控え                                          | store copy / receipt copy                                                                                 | `cpd-sample`・`cxd-sample`                                              |
| 販売受付 / 明細確認 / 会計処理 / 記録アクセス / 印字連携     | sales intake / line item check / checkout processing / record access / print integration                  | `cpd`                                                                   |
| 販売処理サービス / レシート印刷基盤 / 本部商品・売上管理基盤 | sales processing service / receipt printing platform / headquarters product and sales management platform | `cpd-sample`・`cxd-sample`                                              |

参照先の英語版がまだ無く、見出しや表題の訳を先に決めたものは次のとおり。参照先を訳すときに合わせる。

- `specdojo:cdfd-d2-rulebook`: “Rules for colors and lines”、“How to draw each type of diagram”
- `specdojo:cdfd-mermaid-rulebook`: “Edges”、“Minimal styles for a clean appearance”、“How to draw each type of diagram”
- `specdojo:cdfd-mermaid-sequence-rulebook`: “Handover arrows”、“Minimal styles for a clean appearance”
- 表題だけを参照するもの: `specdojo:stsd-rulebook`、`specdojo:mip-index-rulebook`、`specdojo:dmd-rulebook`、`specdojo:cdfd-uc-rulebook`、`specdojo:cpd-mermaid-rulebook`、`specdojo:cxd-mermaid-rulebook`、`specdojo:document-metadata-standard`、`specdojo:id-and-file-naming-standard`、`specdojo:bdd-sample`、`specdojo:gl-sample`、`specdojo:uis-sample`、`specdojo:cnd-sample`、`specdojo:clis-sample`、`specdojo:ifx-cmd-sample`

残課題: 作業用の `tmp/t.mjs`（1 行、commit の対象外）が worktree に残っている。削除のコマンドが許可されなかったため、親か人が消す。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
