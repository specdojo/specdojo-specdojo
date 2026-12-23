---
specdojo:
  id: prj-0001:pjr-r4vj-i18n-draft-translate-06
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
  registered_at: "2026-12-22T22:40:22Z"
  completed_at: "2026-12-23T06:50:20Z"
  conclusion: 第 06 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-R4VJ draft の文書と型を英訳する（第 6 組／18）

## 1. 概要

draft の英訳のうち第 6 組の 17 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 17 件の英語版が、下のパスにある。原文は cli の日本語版の同じ相対パスで、`specdojo.id` は原文と同じである。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/en/specdojo/samples/cbt-policy-sample.md`
  - `cli:docs/en/specdojo/templates/cbt-policy-template.md`
  - `cli:docs/en/specdojo/recipes/cbt-smoke-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/cbt-smoke-rulebook.md`
  - `cli:docs/en/specdojo/samples/cbt-smoke-sample.md`
  - `cli:docs/en/specdojo/templates/cbt-smoke-template.md`
  - `cli:docs/en/specdojo/recipes/cbt-test-code-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/cbt-test-code-rulebook.md`
  - `cli:docs/en/specdojo/samples/cbt-test-code-sample.md`
  - `cli:docs/en/specdojo/templates/cbt-test-code-template.md`
  - `cli:docs/en/specdojo/rulebooks/cdfd-d2-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/cdfd-d2-sequence-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/cdfd-mermaid-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/cdfd-mermaid-sequence-rulebook.md`
  - `cli:docs/en/specdojo/recipes/cdfd-uc-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/cdfd-uc-rulebook.md`
  - `cli:docs/en/specdojo/samples/cdfd-uc-sample.md`
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ                       |
| --- | -------------------------- | ---- | ---- | -------------------------- |
| 1   | 17 件の英訳                | DEV  | done | -                          |
| 2   | 整形と、原文との突き合わせ | DEV  | done | 構造の検査は親の検証で行う |

## 5. 対応結果

完了条件に挙げた 17 件の英語版を `cli:docs/en/specdojo/` に作った。日本語はどの文書にも残していない。

### 5.1. 用語集に無く、訳を決めた語

| 語                                     | 訳                                                           | 場所                                   |
| -------------------------------------- | ------------------------------------------------------------ | -------------------------------------- |
| 道筋 / 関門                            | journey / gate                                               | cbt-policy、cbt-smoke                  |
| 代役 / 照合先 / 照合の外               | stand-in / what it is matched against / outside the matching | cbt-policy、cbt-test-code              |
| 観測点 / 根拠の契約 / 後始末           | observation point / basis contract / cleanup                 | cbt-smoke、cbt-test-code               |
| 相手 / 手の内でない                    | counterpart / outside your control                           | cbt の各文書                           |
| 参加単位 / 縦の線 / 出来事             | participating unit / vertical line / occurrence              | cdfd-uc、シーケンス図の記法ルール 2 件 |
| 受け渡し / 戻り / 起点イベント         | handover / return / starting event                           | cdfd の各文書                          |
| 業務のまとまり / 囲み / 配置制御用の線 | business grouping / enclosure / line for layout control      | cdfd の記法ルール、cdfd-uc             |
| 系統 / 共用領域 / 描き方               | stream / shared area / drawing style                         | cdfd-uc                                |

- cbt の「段」は stage、「要求」は requirement と訳した。先に英訳された cbt の文書に合わせたもので、用語集の「段」（phase）とは意味が違う。用語の警告に出る可能性がある。
- バッククォートの中の日本語のテスト名と結果の値、Mermaid のノード ID も英語にした。日本語を残さない条件に合わせたものである。

### 5.2. 参照先の英語版がまだ無く、見出しを仮に訳したもの

| 参照先                        | 仮の見出し                                                                                               |
| ----------------------------- | -------------------------------------------------------------------------------------------------------- |
| `nfr-performance` の rulebook | “Scope of application and load conditions”、“Measurement and verification methods”、“Unresolved matters” |
| `opr-incident-sample`         | “Evidence”、“Switching to paper shop copies of sales, and copying and reconciliation”                    |

これらの英訳のときに、見出しを上の文字列にそろえるか、本件の参照を直す。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]: 訳し方の根拠。
