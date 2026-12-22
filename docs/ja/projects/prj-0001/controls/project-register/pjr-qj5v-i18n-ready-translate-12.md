---
specdojo:
  id: prj-0001:pjr-qj5v-i18n-ready-translate-12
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
  registered_at: "2026-12-22T16:28:44Z"
  completed_at: "2026-12-22T22:35:28Z"
  conclusion: 第 12 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-QJ5V ready の文書と型を英訳する（第 12 組／12）

## 1. 概要

全件の英訳のうち第 12 組の 6 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、英訳を順次進めるよう依頼した
- 訳すのは claude、レビューは同じ組の別の項目で codex が行う

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 6 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/templates/sysd-index-template.md`
  - `cli:docs/ja/specdojo/recipes/tsd-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/tsd-rulebook.md`
  - `cli:docs/ja/specdojo/samples/tsd-sample.md`
  - `cli:docs/ja/specdojo/rulebooks/tsd-index-rulebook.md`
  - `cli:docs/ja/specdojo/samples/tsd-index-sample.md`
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                                | 担当 | 状態 | メモ                                                      |
| --- | ------------------------------------------------------------------- | ---- | ---- | --------------------------------------------------------- |
| 1   | 対象の 6 件を翻訳標準と用語集に従って英訳する                       | DEV  | done | `cli:docs/en/specdojo/` の同じ相対パスに追加した          |
| 2   | 整形・lint と、見出し・表・箇条書き・リンクの数の原文との突き合わせ | DEV  | done | 構造の検査は CLI を実行できなかったため、親の検証に任せる |

## 5. 対応結果

対象の 6 件の英語版を、同じ相対パス・同じ `specdojo.id`・`status: draft` で追加した。`translated_from` には今の原文の版を記録した。日本語の残りはない。

英語版がまだ無い参照先は次のとおり。英語版ができた時に、名前を照合する。

- `specdojo:opd-index-sample`: 章の名前を “Backup and restore policy (RTO/RPO)” と仮に訳した（`tsd-sample.md` の「Scope and responsibility boundaries」）。
- `specdojo:document-metadata-standard`: 表示名だけの参照で、章の名前は挙げていない。

用語集に無い語は次のとおり訳した。

| 語                   | 訳                                                                 | 場所                                                                         |
| -------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| 技術スタック詳細定義 | detailed technology stack definition（既存の英語版のガイドと同じ） | `tsd-rulebook.md`、`tsd-recipe.md`、`tsd-sample.md`                          |
| 技術領域             | technology area                                                    | `tsd-rulebook.md`、`tsd-recipe.md`、`tsd-index-rulebook.md`                  |
| 分冊・別冊           | separate document                                                  | `tsd-rulebook.md`、`tsd-recipe.md`、`tsd-index-rulebook.md`                  |
| 動作確認             | operation check                                                    | `tsd-rulebook.md`、`tsd-recipe.md`、`tsd-sample.md`、`tsd-index-rulebook.md` |
| 切り戻し             | switch back                                                        | `tsd-rulebook.md`、`tsd-recipe.md`、`tsd-sample.md`                          |
| 切り分け             | isolating the cause                                                | `tsd-rulebook.md`、`tsd-sample.md`                                           |
| 店頭タブレット       | shop tablet                                                        | `tsd-sample.md`、`tsd-index-sample.md`                                       |
| 開発端末             | development machine                                                | `tsd-sample.md`、`tsd-index-sample.md`                                       |
| 作業端末             | operations machine                                                 | `tsd-sample.md`                                                              |

コード表記の中の日本語のプレースホルダは、`<CONNECTION_STRING>`・`<change-summary>`・`<timestamp>` に訳した。

残課題: 用語集に無い語を用語集へ足すかの判断。英訳のレビューは同じ組の別の項目で行う。

## 6. 関連ドキュメント

- `cli:docs/ja/specdojo/standards/translation-standard.md`（翻訳標準）
- `cli:docs/ja/product/010-business-specs/060-glossary/`（用語集）
