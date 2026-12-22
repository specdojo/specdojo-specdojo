---
specdojo:
  id: prj-0001:pjr-bzsg-i18n-docs-trial-translation
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-22T03:47:26Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-CYHR
  depends_on:
    - PJR-PSFY
---

# PJR-BZSG 文書と型の試しの訳を 10 件作る

## 1. 概要

入口の文書 4 件・CDFD の型の 1 組・よく使う rulebook 2 件を英語に訳し、強さの突き合わせと構造の検査を通して、indie が訳の質を確かめる材料をそろえる

## 2. 入力

- indie の依頼（2026-12-22）: 文書と型の英語化（PJR-CYHR）を、対訳表と照合の検査、試しの訳 10 件から進める
- indie の判断（2026-12-22）: 対訳表は用語集に集約する

## 3. 完了条件

- 試しの訳として、次の 10 件の英語版を `cli:docs/en/` の同じ相対パス・同じ `specdojo.id` で作る。元の文書の版を `translated_from` に記録する。
  - 入口: コマンドリファレンスの索引、`exec-operation-guide`、`register-operation-guide`（登録簿の運用ガイド）、`ryu-guide`。
  - 型の 1 組: CDFD の rulebook・recipe・template・sample（`cdfd-rulebook`・`cdfd-recipe`・`cdfd-template` と、対応する sample 1 件）。
  - 残り 2 件: 英語版がまだ無い rulebook のうち、よく使われる 2 件を選び、選んだ理由を対応結果に書く。
- 訳語は用語集（`gl-*.yaml` の `englishName`）と、PJR-PSFY で作った翻訳の決まりに従う。用語集に無い語が要るときは、訳さずに対応結果に挙げる（用語集を変えるのは別の項目）。
- PJR-PSFY で作った構造の検査が、10 件すべてで通る。
- rulebook の必須・禁止・推奨の強さ（must・must not・should など）が原文と変わっていないことを、訳した agent とは別の agent（reporter でよい）が 1 文ずつ突き合わせ、結果を対応結果に書く。
- 文書サイト（`docs:build`）で英語版が読めることは、親の検証で確かめる。
- 訳の質は indie が確かめる。この項目の完了は、確かめる材料（10 件の一覧と、迷った訳の一覧）がそろったことで判断する。
- 原文（日本語）は変えない。範囲の外の文書と保護された設定は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 整形・lint を流す。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
