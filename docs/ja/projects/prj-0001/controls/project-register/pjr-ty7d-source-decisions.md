---
specdojo:
  id: prj-0001:pjr-ty7d-source-decisions
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: DEV
  registered_at: "2026-12-23T22:19:42Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-D78F
---

# PJR-TY7D 日本語の原文の論点 21 件を、決めた案のとおりに直す

## 1. 概要

英訳のレビューで残った論点 J1〜J21 を、indie が認めたお勧めのとおりに日英の両方で直す

## 2. 入力

- 2026-12-24 に indie が、監査の指摘と判断待ちの項目を推奨どおりに進めると承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。2026-12-24 に indie が、PJR-D78F の対応結果「indie の判断が要るもの」の J1〜J21 を、お勧めのとおりに進めると決めた。

- J1〜J21 を、お勧めのとおりに直してある。お勧めが「今のまま」「型を手直しするときに決める」のもの（J10・J18）は変えない。J4 は「試用を止めない」側にそろえる。
- J19〜J21 は案 A（文書の言語で読み替える共通の決まりを 1 か所に置く）とする。置き場は `cli:docs/ja/specdojo/standards/` の合う標準から選び、理由を書く。「日本語名」「です・ます体」「日本語の commit の文」などを英語の成果物でどう読み替えるかが 1 つの表で分かり、rulebook・採点の観点・標準の該当する文から参照できる。文書の言語は、型は `kata_locale`、CLI が書く文は `output_locale` で決まることと、成果物の本文の言語を書く人がどう決めるかを書く。
- 各論点について、直した文書と箇所を表で書く。同じ食い違いがほかの文書にあれば、そこも直す。
- 日本語版と英語版の両方が同じ意味で、英語版の `translated_from` が今の原文に合う。
- PJR-FRAW・PJR-VBKC の「原文の側の気づき」のうち、文の意味が前後から決まるものも直す。決まらないものは一覧に残す。
- きぬやの会計の完成例（`kinuya-accounting-` で始まる文書）の食い違い C-01〜C-12 は、別の項目 PJR-QF2V で直すので触れない。J15 は PJR-QF2V に任せる。
- 用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せる。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
