---
specdojo:
  id: prj-0001:pjr-0tvw-i18n-ready-translate-10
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
  registered_at: "2026-12-22T16:28:37Z"
  completed_at: "2026-12-22T22:34:04Z"
  conclusion: 第 10 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-0TVW ready の文書と型を英訳する（第 10 組／12）

## 1. 概要

全件の英訳のうち第 10 組の 19 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、英訳を順次進めるよう依頼した
- 訳すのは claude、レビューは同じ組の別の項目で codex が行う

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 19 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/rulebooks/prj-issues-and-approach-rulebook.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/samples/prj-issues-and-approach-sample.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/prj-issues-and-approach-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/recipes/prj-overview-recipe.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/rulebooks/prj-overview-rulebook.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/samples/prj-overview-sample.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/templates/prj-overview-template.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/recipes/prj-scope-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/prj-scope-rulebook.md`
  - `cli:docs/ja/specdojo/samples/prj-scope-sample.md`
  - `cli:docs/ja/specdojo/templates/prj-scope-template.md`
  - `cli:docs/ja/specdojo/recipes/prj-stakeholder-register-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/prj-stakeholder-register-rulebook.md`
  - `cli:docs/ja/specdojo/samples/prj-stakeholder-register-sample.md`
  - `cli:docs/ja/specdojo/templates/prj-stakeholder-register-template.md`
  - `cli:docs/ja/specdojo/recipes/prj-success-criteria-and-acceptance-criteria-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/prj-success-criteria-and-acceptance-criteria-rulebook.md`
  - `cli:docs/ja/specdojo/samples/prj-success-criteria-and-acceptance-criteria-sample.md`
  - `cli:docs/ja/specdojo/templates/prj-success-criteria-and-acceptance-criteria-template.md`
- 翻訳標準（`cli:docs/ja/specdojo/standards/translation-standard.md`）と用語集（`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`、完成例は `cli:docs/ja/specdojo/samples/gl-sample.yaml`）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文・用語集・翻訳標準・`CHANGELOG.md`・保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない。
- 整形・lint と、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、CLI が動かなければ親の検証に任せる）が通る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ                                                                                                                              |
| --- | -------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 19 件の英語版を作る              | DEV  | done | `cli:docs/en/specdojo/` の同じ相対パス。12 件は新規、古い方式の 7 件は今の原文から訳し直した                                      |
| 2   | 原文と構造を突き合わせ、整形する | DEV  | done | 行数、wikilink の ID と順序、日本語の残りを確かめ、Prettier と markdownlint を通した。構造の検査（CLI・テスト）は親の検証に任せた |

## 5. 対応結果

- 完了条件の 19 件を、翻訳標準と用語集に従って英訳した。`status` は draft、`translated_from` は今の形式である。
- 残した日本語は 2 か所。`prj-overview-rulebook` の `プロジェクト概要.md` と、`prj-success-criteria-and-acceptance-criteria-rulebook` の `成功基準と受入条件.md` で、日本語名を使うときのファイル名そのものを定める規則のため、訳すと規則が変わる。
- 構造の検査 `translation-structure` は、sandbox で起動が許可されず実行していない。用語の warning も見ていない。

用語集に無く、訳語を決めた語は次のとおり。

| 語                                                                | 訳                                                                                                                   | 場所                                                                                       |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 初期公開（単独の場合）/ 初期公開・初期リリース（並記の場合）      | initial release / initial publication or initial release                                                             | `prj-overview`・`prj-stakeholder-register`・`prj-success-criteria-and-acceptance-criteria` |
| 時間軸 / 取捨選択方針 / 公開方針 / 行き詰まり / 長期滞留          | time horizon / selection policy / publication policy / dead end / long-held stock                                    | `prj-overview`・`prj-success-criteria-and-acceptance-criteria`                             |
| 代替 / 補完 / 補完策（案の関係）                                  | alternative / complementary / complementary measure                                                                  | `prj-issues-and-approach`                                                                  |
| 記録継続性 / 利用者負荷 / 導入のしやすさ / 補充の目安数           | recording continuity / user burden / ease of introduction / replenishment quantity guideline                         | `prj-issues-and-approach-sample`                                                           |
| 変更入口 / 再検討 / 在庫低下 / 簡易レポート / 運用補助            | where to start a change / reconsideration / low inventory / simple report / operation support                        | `prj-scope`                                                                                |
| 必要な合意 / 評価根拠 / 希望チャネル / 証跡要件 / 影響受容者      | necessary agreement / basis for the evaluation / preferred channel / evidence requirement / person affected          | `prj-stakeholder-register`                                                                 |
| 判定段階 / 判定時期 / 初期受入 / 技術的受入 / 価値提供 / 開始残高 | assessment stage / assessment timing / initial acceptance / technical acceptance / value provision / opening balance | `prj-success-criteria-and-acceptance-criteria`                                             |

「合格基準」は用語集の「合格条件」と同じ意味で使われているため、pass criteria と訳した。`prj-stakeholder-register` の「影響度」は用語集どおり influence とし、template の目印 `_IMPACT_LEVEL_` は変えていない。

章名を挙げている参照先のうち、英語版がまだ無いものは 1 件である。`prj-overview-rulebook` が挙げる `specdojo:document-metadata-standard` の「文書の改訂・廃止とライフサイクル変更管理」を “Document revision and retirement, and life cycle change management” と先に訳した。参照先を訳すときに合わせる。

表題だけを参照し、英語版がまだ無いものは、`specdojo:deliverables-reference`、`specdojo:pm-change-request-log-sample`、`specdojo:dec-sample` である。

第 9 組が先に決めていた章名のうち、`prj-scope-sample` の 4 つと `prj-success-criteria-and-acceptance-criteria-sample` の 2 つは、本項目の見出しと同じ文字列にした。

残課題: なし。レビューは第 10 組のレビュー項目（`PJR-EG5Q`）で行う。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[prj-0001:pjr-29ag-i18n-ready-translate-09|第 9 組の英訳]]
- [[prj-0001:pjr-eg5q-i18n-ready-review-10|第 10 組のレビュー]]
