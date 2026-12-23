---
specdojo:
  id: prj-0001:pjr-b5sk-i18n-draft-translate-08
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
  registered_at: "2026-12-22T22:40:33Z"
  completed_at: "2026-12-23T06:51:32Z"
  conclusion: 第 08 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-B5SK draft の文書と型を英訳する（第 8 組／18）

## 1. 概要

draft の英訳のうち第 8 組の 15 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 15 件の英語版が、下のパスにある。原文は cli の日本語版の同じ相対パスで、`specdojo.id` は原文と同じである。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/en/specdojo/rulebooks/cpd-mermaid-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/cxd-mermaid-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/dct-rulebook.md`
  - `cli:docs/en/specdojo/recipes/dmd-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/dmd-rulebook.md`
  - `cli:docs/en/specdojo/samples/dmd-sample.md`
  - `cli:docs/en/specdojo/templates/dmd-template.md`
  - `cli:docs/en/specdojo/rulebooks/dmd-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/dmd-index-sample.md`
  - `cli:docs/en/specdojo/rulebooks/dss-rulebook.md`
  - `cli:docs/en/specdojo/samples/dss-sample.md`
  - `cli:docs/en/specdojo/rulebooks/gl-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/ifx-api-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/ifx-cmd-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/ifx-msg-rulebook.md`
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                         | 担当 | 状態 | メモ                                  |
| --- | ---------------------------- | ---- | ---- | ------------------------------------- |
| 1   | 15 件を原文から英訳する      | DEV  | done | 15 件とも新規                         |
| 2   | 原文と構造を照合し、整形する | DEV  | done | 構造の検査は親の `test:docs` に任せる |

## 5. 対応結果

第 8 組の 15 件の英語版を、完了条件に挙げたパスに置いた。`translated_from` は今の形式、`status` は draft である。

### 5.1. 検証

- Prettier の整形は通った。
- 見出しの数、表の行の総数、wikilink を含む行の数が、15 件とも原文と一致することを grep で照合した。
- `translations.test.ts` は、project の作業ディレクトリから流すと用語集の相対パスを解決できず失敗した。訳の合否は出ていないため、親の `test:docs` で確かめる。markdownlint も親の検証に任せる。用語の警告は未確認である。

### 5.2. 残した日本語

- `gl-rulebook.md` の記述例 3 行（`用語集（販売）`、`つけ`、`ツケ, 掛け売り`、`売掛債権取引`）: `locale: ja` の用語集に書く値の例であり、英語にすると例が成り立たない。英語の説明を添えた。
- `ifx-cmd-rulebook.md` の `コマンド`: `interfaces[].kind` に書く値のため。英語の説明を添えた。

これ以外の、図・表・バッククォートの中の例示（ノード名、画面名、章名など）は英語にした。

### 5.3. 用語集に無い語

| 語                                       | 訳                                                                     | 場所                       |
| ---------------------------------------- | ---------------------------------------------------------------------- | -------------------------- |
| 件数照合・サンプル照合・重要値照合       | count comparison, sample comparison, key value comparison              | dmd の 6 件                |
| 照合表・照合レポート                     | comparison sheet, comparison report                                    | dmd の 6 件                |
| 許容差・許容差ε                          | tolerance, tolerance ε                                                 | dmd の 6 件                |
| 増分基準・概算件数                       | increment basis, estimated count                                       | dmd の 6 件                |
| 冪等性方式・再実行性                     | method of idempotency, re-executability                                | dmd の 6 件                |
| 停止許容時間・業務停止時間               | allowable downtime, business downtime                                  | dmd の rulebook・sample 等 |
| 転記用の表・読み合わせ・洗い替え         | copying sheet, read-aloud check, full replacement                      | dmd の sample 2 件         |
| 切替日・移行リハーサル・最終棚卸・現在庫 | switch date, migration rehearsal, final stocktaking, current inventory | dmd の sample 2 件         |
| 判定計画                                 | assessment plan                                                        | `dct-rulebook.md`          |
| 物理分割・反復成果物                     | physical split, repeated deliverable                                   | `dct-rulebook.md`          |
| 部品・レイアウトの型・状態の見せ方       | component, layout pattern, presentation of states                      | dss の 2 件                |
| 節目・基準版                             | stage, baseline version                                                | `dss-sample.md`            |
| 操作性要件・操作性目標                   | usability requirements, usability target                               | dss の 2 件                |
| 店員                                     | shop clerk                                                             | `cxd-mermaid-rulebook.md`  |
| 発行者・購読者                           | publisher, subscriber                                                  | `ifx-msg-rulebook.md`      |
| 起動方式・管理境界                       | startup form, management boundary                                      | `ifx-cmd-rulebook.md`      |

### 5.4. 英語版がまだ無い参照先の章

訳した見出しと照らせないため、参照先を訳すときに同じ文字列にそろえる。

| 参照先                                                                               | 章の訳                                                  | 参照元                  |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------- | ----------------------- |
| [[specdojo:mip-index-rulebook\|移行計画 作成ルール]]                                 | “Migrations that do not create downstream deliverables” | `dmd-index-rulebook.md` |
| [[specdojo:command-reference-deliverables\|CLIコマンドリファレンス（成果物と計画）]] | “catalog / deliverable”、“trace”                        | `dct-rulebook.md`       |
| `dct-index`（成果物カタログ索引）                                                    | “Common rules”                                          | `dct-rulebook.md`       |

### 5.5. 原文について気づいたこと

- `dmd-rulebook.md` と `dmd-index-rulebook.md` は、原文の H1 がどちらも「データ移行設計 作成ルール」である。訳で区別を足さず、どちらも “Data Migration Design Rulebook” とした。区別するなら原文を先に直す。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[prj-0001:pjr-cyhr-i18n-docs-and-kata]]
