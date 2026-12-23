---
specdojo:
  id: prj-0001:pjr-t2pv-i18n-draft-translate-05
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
  registered_at: "2026-12-22T22:40:16Z"
  completed_at: "2026-12-23T06:49:43Z"
  conclusion: 第 05 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-T2PV draft の文書と型を英訳する（第 5 組／18）

## 1. 概要

draft の英訳のうち第 5 組の 16 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

- 作業用の一時ファイルは作らない。作って消せなかったときは、パスを申し送りに書けば「一時ファイルを残さない」を満たしたものとし、完了として報告してよい（orchestrator が消す）

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 16 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/rulebooks/bes-index-rulebook.md`
  - `cli:docs/ja/specdojo/samples/bes-index-sample.md`
  - `cli:docs/ja/specdojo/recipes/bps-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/bps-rulebook.md`
  - `cli:docs/ja/specdojo/samples/bps-sample.md`
  - `cli:docs/ja/specdojo/templates/bps-template.md`
  - `cli:docs/ja/specdojo/recipes/cbt-consistency-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/cbt-consistency-rulebook.md`
  - `cli:docs/ja/specdojo/samples/cbt-consistency-sample.md`
  - `cli:docs/ja/specdojo/templates/cbt-consistency-template.md`
  - `cli:docs/ja/specdojo/recipes/cbt-contracts-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md`
  - `cli:docs/ja/specdojo/samples/cbt-contracts-sample.md`
  - `cli:docs/ja/specdojo/templates/cbt-contracts-template.md`
  - `cli:docs/ja/specdojo/recipes/cbt-policy-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/cbt-policy-rulebook.md`
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                             | 担当 | 状態 | メモ                                               |
| --- | ------------------------------------------------ | ---- | ---- | -------------------------------------------------- |
| 1   | 対象の 16 件を英訳し、版の記録を付ける           | DEV  | done | -                                                  |
| 2   | 原文と見直し、整形・lint・構造の検査を通す       | DEV  | done | 用語の警告 21 件はレビューで見る（対応結果を参照） |
| 3   | 用語集に無い語と、英語版の無い参照先を一覧にする | DEV  | done | 対応結果に記載                                     |

## 5. 対応結果

完了条件の 16 件の英語版を `cli:docs/en/specdojo/` に作った。既存の文書は変えていない。日本語は残していない。構造の検査は誤り 0 件で通った。用語の検査は executor が実行できず、orchestrator が代わりに流した。結果は 16 件とも構造の誤り 0、用語の警告 21 件である。警告は主に、語義の違い（要求・完了・担当・モデル・配置など）と、CLI の表示名に合わせた `Treatment`・`What to verify` による。訳は変えず、同じ組のレビューの項目で見る。

訳し方の判断は次のとおり。

- 契約一覧の表の決まった値と列名（`Own`・`Counterpart`・`Population`・`All`、`Source of truth`・`What to verify` など）は、CLI が読む英語の値に合わせ、日本語の値は残さなかった。翻訳標準の「バッククォートの中の値は残す」とは異なる。
- このため「確かめること」（列名は `What to verify`）と「要求の文書」（`Requirement document`）は用語集の訳と異なる。
- 既存の `cli:docs/en/specdojo/references/deliverables-reference.md` は「自分・相手」を “own side / other side” としており、今回の “own / counterpart” と異なる。範囲外のため直していない。

用語集に無く、訳した語は次のとおり。

| 語                               | 訳                                                          | 場所                   |
| -------------------------------- | ----------------------------------------------------------- | ---------------------- |
| 段、関門、代役                   | stage、gate、stand-in                                       | `cbt-*`                |
| 母集団、担保先、該当なしの組     | population、where it is covered、pairs that do not apply    | `cbt-contracts-*`      |
| 両立性、詳細化、後方互換、妥当性 | compatibility、refinement、backward compatibility、validity | `cbt-*`                |
| 起点領域                         | starting area                                               | `bes-index-*`          |
| 転記漏れ                         | copying omission                                            | `cbt-contracts-*`      |
| 習熟時間                         | time to become proficient                                   | `cbt-contracts-sample` |
| 受領金額、支払区分               | amount received、payment category                           | `bes-index-*`          |
| 保留記録                         | hold record                                                 | `bps-sample`           |
| 補充不要記録                     | record that replenishment is not needed                     | `bps-sample`           |
| 重複不要記録                     | record that no new request is needed because of a duplicate | `bps-sample`           |

参照先の英語版がまだ無く、章の名前を仮に訳したものは次のとおり。参照先を訳すときに、見出しと文字列をそろえる。

| 参照先                    | 仮に訳した章の名前                                                                                                           |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `cbt-test-code-rulebook`  | “Test names and contracts”、“Records of tests performed by people”                                                           |
| `opr-rulebook`            | “Acceptance check of operations work”                                                                                        |
| `clis-sample`             | “Input information”、“Output information”、“Operations and command references”、“Decisions on exit”、“Printing not complete” |
| `cbt-policy-sample`       | “Stages and gates”、“How to divide contracts”                                                                                |
| 印刷コマンド連携仕様      | “Format of the result”                                                                                                       |
| `receipt-print-reference` | “Result”                                                                                                                     |

章の名前を挙げずにリンクだけしている参照先で、英語版がまだ無いものは、`mip-index-rulebook`、`dmd-rulebook`、`stsd-rulebook`、`cdsd-rulebook`、`cbt-smoke-rulebook`、`sac-sample`、`nfr-*-sample`、`ifx-api-sample`、`ifx-cmd-sample`、`opr-*-sample` である。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[prj-0001:pjr-index|プロジェクト登録簿]]（派生元 PJR-CYHR）
