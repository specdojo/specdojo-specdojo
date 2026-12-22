---
specdojo:
  id: prj-0001:pjr-41dd-i18n-ready-translate-04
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
  registered_at: "2026-12-22T16:28:10Z"
  completed_at: "2026-12-22T20:25:01Z"
  conclusion: 第 04 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-41DD ready の文書と型を英訳する（第 4 組／12）

## 1. 概要

全件の英訳のうち第 4 組の 5 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、英訳を順次進めるよう依頼した
- 訳すのは claude、レビューは同じ組の別の項目で codex が行う

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 5 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/guides/routine-operation-guide.md`
  - `cli:docs/ja/specdojo/guides/schedule-design-guide.md`
  - `cli:docs/ja/specdojo/guides/schedule-operation-guide.md`
  - `cli:docs/ja/specdojo/guides/specdojo-overview-guide.md`
  - `cli:docs/ja/specdojo/guides/track-design-guide.md`
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ                                              |
| --- | ---------------------------------------- | ---- | ---- | ------------------------------------------------- |
| 1   | 5 件の英語版を作る                       | DEV  | done | `cli:docs/en/specdojo/guides/` に新規 5 件        |
| 2   | 見出しの参照を英語版と照らしてそろえる   | DEV  | done | 英語版がまだ無い参照先は対応結果に一覧            |
| 3   | 整形・markdownlint・構造の検査を実行する | DEV  | done | 用語の warning の一覧は未確認（対応結果の残課題） |

## 5. 対応結果

5 件（`routine-operation-guide`、`schedule-design-guide`、`schedule-operation-guide`、`specdojo-overview-guide`、`track-design-guide`）の英語版を `cli:docs/en/specdojo/guides/` に新規に作った。`status` は draft、`translated_from` は今の原文の hash である。本文・表・図・例に日本語は残していない。`translations.test.ts` は通った（見出し・リンク・コード・表・版の error なし）。

用語集に無く、訳した主な語は次のとおり。

| 語                                 | 訳                                                             | 場所                                               |
| ---------------------------------- | -------------------------------------------------------------- | -------------------------------------------------- |
| 理解の負債                         | comprehension debt（README と同じ）                            | `specdojo-overview-guide`                          |
| 継続的仕様工学、仕様道             | Continuous Specification Engineering、Spec-Dō（README と同じ） | `specdojo-overview-guide`                          |
| 記して、形にして、磨き続ける       | Record, give it form, and keep sharpening it（README と同じ）  | `specdojo-overview-guide`                          |
| 回し方                             | way of running                                                 | `specdojo-overview-guide`                          |
| 実行枠、回                         | execution slot、scheduled run                                  | `routine-operation-guide`                          |
| 手元の状態の報告、共有の状態の報告 | reports on local state、reports on shared state                | `routine-operation-guide`                          |
| 内容分類軸、実行管理軸             | content classification axis、execution management axis         | `schedule-design-guide`、`specdojo-overview-guide` |
| 配布物の Kata                      | bundled Kata                                                   | `schedule-design-guide`                            |
| 選択戦略、工程計算                 | selection strategy、CPM calculation                            | `schedule-operation-guide`                         |
| 作業系列、ドメイン別トラック       | stream of work、track by domain                                | `track-design-guide`                               |
| 恒常運用、関与の仕方               | ongoing operations、involvement                                | `track-design-guide`                               |

名前を挙げた章のうち、参照先の英語版がまだ無いものは次のとおり。英語版ができたら、見出しを次の訳と照らす。

| 参照先                             | 使った訳                                                                                                                                                                 |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `specdojo-philosophy`              | The field: Continuous Specification Engineering、The problem SpecDojo solves: comprehension debt                                                                         |
| `document-metadata-standard`       | Context markers                                                                                                                                                          |
| `job-definition-standard`          | Declaring a review before integration and conventions for the review agent                                                                                               |
| `exec-watch-guide`                 | Watching for stopped executions、Applying remedies to stopped executions、Coexisting with an orchestrator left running、Proposed diagnoses of stops that need a decision |
| `command-reference-deliverables`   | trace stale / trace confirm、schedule strategy (deterministic strategy generation)                                                                                       |
| `command-reference-exec`・`-grade` | routine、exec run、grade（コマンド名のまま）                                                                                                                             |

残課題: `translation-structure` の CLI は権限の都合で実行できず、用語の warning の一覧は見ていない。レビューの項目で確かめる。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[gl-common|用語集（共通）]]
- [[gl-kata|用語集（型の記述）]]
