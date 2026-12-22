---
specdojo:
  id: prj-0001:pjr-2z2v-i18n-ready-translate-11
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
  registered_at: "2026-12-22T16:28:41Z"
  completed_at: "2026-12-22T22:34:44Z"
  conclusion: 第 11 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-2Z2V ready の文書と型を英訳する（第 11 組／12）

## 1. 概要

全件の英訳のうち第 11 組の 16 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、英訳を順次進めるよう依頼した
- 訳すのは claude、レビューは同じ組の別の項目で codex が行う

## 3. 完了条件

cli の `feature/v0.20.0-i18n` の版を対象にする。

- 次の 16 件の英語版が、`cli:docs/en/` の同じ相対パス・同じ `specdojo.id` にある。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/ja/specdojo/rulebooks/sf-rulebook.md`
  - `cli:docs/ja/specdojo/samples/sf-sample.md`
  - `cli:docs/ja/specdojo/rulebooks/sf-index-rulebook.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/samples/sf-index-sample.md`（古い方式の訳を、今の原文から訳し直す）
  - `cli:docs/ja/specdojo/samples/sld-sample.md`
  - `cli:docs/ja/specdojo/recipes/sysd-critical-flows-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/sysd-critical-flows-rulebook.md`
  - `cli:docs/ja/specdojo/samples/sysd-critical-flows-sample.md`
  - `cli:docs/ja/specdojo/templates/sysd-critical-flows-template.md`
  - `cli:docs/ja/specdojo/recipes/sysd-cross-cutting-policy-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/sysd-cross-cutting-policy-rulebook.md`
  - `cli:docs/ja/specdojo/samples/sysd-cross-cutting-policy-sample.md`
  - `cli:docs/ja/specdojo/templates/sysd-cross-cutting-policy-template.md`
  - `cli:docs/ja/specdojo/recipes/sysd-index-recipe.md`
  - `cli:docs/ja/specdojo/rulebooks/sysd-index-rulebook.md`
  - `cli:docs/ja/specdojo/samples/sysd-index-sample.md`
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
| 1   | 16 件の英語版を作る              | DEV  | done | `cli:docs/en/specdojo/` の同じ相対パス。14 件は新規、`sf-index` の 2 件は今の原文から訳し直した                                   |
| 2   | 原文と構造を突き合わせ、整形する | DEV  | done | 行数、wikilink の ID と順序、日本語の残りを確かめ、Prettier と markdownlint を通した。構造の検査（CLI・テスト）は親の検証に任せた |

## 5. 対応結果

- 完了条件の 16 件を、翻訳標準と用語集に従って英訳した。`status` は draft、`translated_from` は今の形式である。
- 日本語を残した箇所はない。
- 構造の検査 `translation-structure` は、sandbox で起動が許可されず実行していない。用語の warning も見ていない。

用語集に無く、訳語を決めた語は次のとおり。

| 語                                                            | 訳                                                                                                            | 場所                           |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| 利用接点・接点 / 機能構成 / 人間に残す判断 / システム化しない | point of contact / function structure / decisions left to humans / not systematized                           | `sf`・`sf-index`               |
| 払出 / 在庫反映 / 入荷記録 / 月次集計報告                     | quantity taken out・inventory deduction / inventory update / recording received goods / monthly totals report | `sf-sample`・`sf-index-sample` |
| 母屋 / 返品保管箱 / 外部退避媒体 / 納品伝票綴り / 仮メモ挟み  | main house / return storage box / external backup medium / delivery slip binder / temporary memo clip         | `sld-sample`                   |
| 事故論点 / 永続化点 / 再実行性 / 補償 / 成功の確定            | accident concern / persistence point / re-executability / compensation / determination of success             | `sysd-critical-flows`          |
| 受付照会 / 重複排除 / 控え（販売・レシート） / 店番交代       | querying acceptance / duplicate elimination / store copy・receipt copy / shift change                         | `sysd` の完成例 3 件           |
| 優先順位 / 打切り / 秘匿化 / 適合確認の順序と時機             | order of priority / cutting off / masking / order and timing of the conformance check                         | `sysd-cross-cutting-policy`    |
| 設計索引 / 派生物 / 変更経路 / 有人監視                       | design index / derived file / path of change / monitoring by a person                                         | `sysd-index`                   |

用語集の別の意味と区別した語が 2 つある。`sld-sample` の「外部退避媒体」の退避は、文書の退避（evacuation）ではなく複製のことなので backup とした。`sysd-critical-flows` の未決事項の表の「完了条件」は、後続作業のものなので done criteria とした。

章名を挙げている参照先のうち、英語版がまだ無いものは `specdojo:clis-sample` だけである。「代表的な表示と利用者の次の手」を “Representative displays and the user's next step”、「操作の流れ」を “Flow of operation” と先に訳した。参照先を訳すときに合わせる。

表題だけを参照し、英語版がまだ無いものは、`specdojo:document-metadata-standard`、`specdojo:id-and-file-naming-standard`、`specdojo:sample-authoring-standard`、`specdojo:uis-sample`、`specdojo:bps-sample`、`specdojo:bdd-sample`、`specdojo:stsd-sample`、`specdojo:cdsd-sample`、`specdojo:pm-members-sample`、`specdojo:ifx-cmd-sample` である。`specdojo:sysd-index-template` は第 12 組（`PJR-QJ5V`）で訳す。見出しは `sysd-index-sample` の英語版に合わせる。

原文の側の論点（原文は変えていない）:

- `sysd-critical-flows-sample` の SU-02 の行にある「ITC／ETC 全件」（内部・外部結合テスト）は、同じ文書の中で展開されておらず、「検証への引渡し」の表にも区分の列が無い。訳でも略語のまま残した。

残課題: なし。レビューは第 11 組のレビュー項目（`PJR-YQ9M`）で行う。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[prj-0001:pjr-yq9m-i18n-ready-review-11|第 11 組のレビュー]]
