---
specdojo:
  id: prj-0001:pjr-3nd7-i18n-ready-translate-06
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
  registered_at: "2026-12-22T16:28:18Z"
  completed_at: "2026-12-22T20:26:16Z"
  conclusion: 第 06 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-3ND7 ready の文書と型を英訳する（第 6 組／12）

## 1. 概要

全件の英訳のうち第 6 組の 17 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、英訳を順次進めるよう依頼した
- 訳すのは claude、レビューは同じ組の別の項目で codex が行う

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 17 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/recipes/bac-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/bac-rulebook.md`
  - `cli:docs/ja/specdojo/samples/bac-sample.md`
  - `cli:docs/ja/specdojo/templates/bac-template.md`
  - `cli:docs/ja/specdojo/rulebooks/bdd-rulebook.md`
  - `cli:docs/ja/specdojo/rulebooks/bds-rulebook.md`
  - `cli:docs/ja/specdojo/samples/bds-sample.md`
  - `cli:docs/ja/specdojo/recipes/bes-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/bes-rulebook.md`
  - `cli:docs/ja/specdojo/samples/bes-sample.md`
  - `cli:docs/ja/specdojo/templates/bes-template.md`
  - `cli:docs/ja/specdojo/recipes/br-recipe.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/rulebooks/br-rulebook.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/samples/br-sample.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/br-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/samples/ccd-sample.md`
  - `cli:docs/ja/specdojo/rulebooks/ccd-mermaid-rulebook.md`
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                    | 担当 | 状態 | メモ                                                                        |
| --- | ------------------------------------------------------- | ---- | ---- | --------------------------------------------------------------------------- |
| 1   | 17 件を今の原文から英訳する（`br-*` の 4 件は訳し直し） | DEV  | done | 新規 13 件、訳し直し 4 件                                                   |
| 2   | 整形・lint・構造の検査を行い、結果を記録する            | DEV  | done | 17 件とも `source_hash` が今の原文と一致。用語の warning は一覧にしていない |

## 5. 対応結果

- 完了条件の 17 件の英語版を `cli:docs/en/specdojo/` に置いた。`status` は draft、`translated_from` は今の形式である。日本語は残していない。
- 構造の検査（`translations.test.ts`）、Prettier、markdownlint は合格した。`index stale-translations` でも 17 件は古い訳に挙がらない。
- `specdojo-docs-lint translation-structure` の直接の実行は承認が要り、できなかった。error はテストで確かめたが、用語の warning は見ていない。レビューで流して確かめる。

用語集に無く、訳した語は次のとおり。繰り返し使う語は用語集への追加を検討する。

| 語                                           | 訳                                                                                    | 場所                         |
| -------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------- |
| 業務担当者                                   | people in charge of the business（business owner は事業主と読めるため避けた）         | `bac-*`、`br-*`、`bes-*`     |
| 受入対象、証跡、引き継ぎ                     | acceptance target、evidence、handoff                                                  | `bac-*`                      |
| 引き継ぎメモ                                 | handoff notes                                                                         | `bac-sample`                 |
| 業務イベント一覧、発生境界、相関情報、後処理 | business event list、boundary of occurrence、correlation information、post-processing | `bes-*`                      |
| 事実を成立させる主体                         | party that makes the fact hold                                                        | `bes-*`                      |
| 受領金額                                     | amount received                                                                       | `bac-sample`、`bes-sample`   |
| 日次締め記録、日次販売集計、確認版           | daily closing record、daily sales summary、confirmation version                       | `bds-sample`                 |
| 補充候補、休業日、締め未確定、再出力         | replenishment candidate、shop holiday、closing not finalized、re-output               | `bds-sample`、`bds-rulebook` |
| 簡易列挙、詳細列挙                           | simple enumeration、detailed enumeration                                              | `bdd-rulebook`               |
| 継承、親子、役割名、下位概念、識別範囲       | inheritance、parent-child、role name、subconcept、identification range                | `ccd-*`                      |

参照先の英語版がまだ無く、見出しや表題を用語集に沿って仮に訳したものは次のとおり。英語版ができたら照合する。

- 章の名前: `specdojo:sample-authoring-standard` の “Maintenance rules”、`specdojo:document-metadata-standard` の “Typed references”（いずれも `bac-*`）
- 文書の表題: `specdojo:document-metadata-standard`、`specdojo:id-and-file-naming-standard`、`specdojo:deliverables-reference`、`specdojo:sample-authoring-standard`、`specdojo:bdd-sample`、`specdojo:bes-index-sample`、`specdojo:cdsd-sample`、`specdojo:clis-sample`、`specdojo:prj-success-criteria-and-acceptance-criteria-sample`

残課題:

- `bdd-rulebook` と `ccd-mermaid-rulebook` の原文は、論理名・クラス名・役割名を日本語にすると定めている。強さを変えずに訳したため、英語版でも規則は「日本語」のままで、例と完成例の図は英語になっている。英語で文書を書く利用者に合わせて規則を「文書の言語」へ改めるかは、原文側で判断する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-index]]
- 翻訳標準: `cli:docs/ja/specdojo/standards/translation-standard.md`
- 派生元: PJR-CYHR
