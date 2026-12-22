---
specdojo:
  id: prj-0001:pjr-15ae-i18n-docs-trial-strength-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T04:29:25Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-BZSG
---

# PJR-15AE 試しの訳の規則の強さを、訳した agent と別の agent が突き合わせる

## 1. 概要

試しの訳の rulebook 3 件と recipe 1 件を原文と 1 文ずつ突き合わせ、必須・禁止・推奨の強さと条件の抜けを確かめて英語版を直す

## 2. 入力

- PJR-BZSG の完了条件のうち、訳した agent（opus）と別の agent による強さの突き合わせが行われていなかったため

## 3. 完了条件

- PJR-BZSG で訳した英語版のうち、規則を定める 4 件（`cli:docs/en/specdojo/rulebooks/cdfd-rulebook.md`・`sch-rulebook.md`・`sld-rulebook.md` と `cli:docs/en/specdojo/recipes/cdfd-recipe.md`）を、原文（`cli:docs/ja/specdojo/` の同じパス）と 1 文ずつ突き合わせる。
- 確かめるのは、必須・禁止・推奨・任意の強さが原文と同じか（`translation-standard` の規則の強さの訳し方に従っているか）、条件・例外・数値・対象の範囲が抜けたり足されたりしていないか。
- 食い違いは英語版を直す。原文は変えない。直した箇所と、直さなかった判断を、文書ごとの表で対応結果に書く（原文の文、訳、判定、直した訳）。
- 構造の検査（`translation-structure`）が直した後も error 0 件で通ることを、`cli:tests/docs/specdojo/translations.test.ts` で確かめる。
- 範囲の外の文書と、保護された設定は変えない。`CHANGELOG.md` は変えない。
- 整形・lint を流す。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
