---
specdojo:
  id: prj-0001:pjr-9bj5-i18n-draft-translate-14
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
  registered_at: "2026-12-22T22:41:04Z"
  completed_at: "2026-12-23T06:55:11Z"
  conclusion: 第 14 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-9BJ5 draft の文書と型を英訳する（第 14 組／18）

## 1. 概要

draft の英訳のうち第 14 組の 2 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 2 件の英語版が、下のパスにある。原文は cli の日本語版の同じ相対パスで、`specdojo.id` は原文と同じである。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/en/specdojo/references/command-reference-deliverables.md`
  - `cli:docs/en/specdojo/references/command-reference-grade.md`
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                              | 担当     | 状態 | メモ                                                                                        |
| --- | ----------------------------------------------------------------- | -------- | ---- | ------------------------------------------------------------------------------------------- |
| 1   | `command-reference-deliverables.md` の英訳                        | executor | done | `cli:docs/en/specdojo/references/`                                                          |
| 2   | `command-reference-grade.md` の英訳                               | executor | done | 同上                                                                                        |
| 3   | 整形・markdownlint と、原文との見出し・リンク・表の行・行数の照合 | executor | done | 指摘 0 件、食い違いなし                                                                     |
| 4   | `specdojo-docs-lint translation-structure` による構造と用語の検査 | 親の検証 | open | executor の環境では承認が要るため流していない。親の検証と orchestrator の用語の確認に任せる |

## 5. 対応結果

対象の 2 件を英訳した。`translated_from` は今の形式で、`source_hash` は 2026-12-23 時点の原文の SHA-256 である。

日本語を残した箇所（すべて `command-reference-deliverables.md`。CLI が日本語の設定で読み書きする固定の値のため、翻訳標準に従って残した）:

- `test-docs` の入力の表の名前の対応表の「日本語」の列。原文の日本語を示すことが表の目的である。
- 本文の `充足`・`導通テスト`・`テストコードの場所`・`未実行` と、`title` の既定値の `トレーサビリティ（要求→仕様）`。いずれも英語の説明を添えた。

用語集に無い語の訳（CLI の英語の表示と、訳済みの `cbt-*` の型にそろえた）:

| 語             | 訳                  | 場所                          |
| -------------- | ------------------- | ----------------------------- |
| 道筋           | journey             | `test-docs`                   |
| 導通テスト     | smoke tests         | `test-docs`                   |
| 母集団         | population          | `trace specs`、`test-docs`    |
| 収集一覧       | test inventory      | `test-docs`                   |
| 実行の記録     | run record          | `test-docs`                   |
| 診断           | diagnostic          | `test-docs`                   |
| 評価者、評価役 | grader              | `grade run`                   |
| 突き合わせ先   | comparison source   | `grade` の「対象の選択」      |
| 書き方の標準   | authoring standard  | `grade` の「対象の選択」      |
| 引用           | quotation           | `grade` の前回の指摘、`apply` |
| 忠実性の照合   | fidelity comparison | `grade apply`                 |
| 判定計画       | judgment plan       | `catalog plan`                |

用語集と違う訳を選んだ語:

- 要求: 用語集は `need` だが、`trace specs`・`test-docs` の要求は CLI の表示と訳済みの `cbt-*` の型に合わせて `requirement` とした。
- 段: テストの段と `build`・`grade` の段は、計画の段（`phase`）と意味が違うため `stage` とした。

英語版がまだ無い参照先:

- `timeline-design-guide`（表示名は `Guide to Migrating from Timeline` と仮に訳した）
- `trc-requirements-to-specs-rulebook`、`trc-requirements-to-specs-sample`、`trc-requirements-to-tests-rulebook`、`atc-rulebook`（ID だけの参照で、章の名前は挙げていない）

残課題: 構造の検査は親の検証で、用語の警告は orchestrator が確かめる。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:command-reference-deliverables|CLIコマンドリファレンス（成果物と計画）]]
- [[specdojo:command-reference-grade|CLIコマンドリファレンス（grade）]]
