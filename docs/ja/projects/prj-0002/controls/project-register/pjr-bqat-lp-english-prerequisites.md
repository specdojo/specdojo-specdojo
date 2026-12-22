---
specdojo:
  id: prj-0002:pjr-bqat-lp-english-prerequisites
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: question
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-22T23:05:34Z"
  due_on: "2026-12-31"
  derived_from:
    - PJR-Z6NM
---

# PJR-BQAT LP の英語版の着手の前に決めること（用語集の参照の仕方、文書へのリンクと公開の時期）

## 1. 確認事項

PJR-Z6NM（LP の英語版）の着手の前に、prj-0001 の用語集・翻訳標準の参照の仕方と、英語版から文書へのリンクの扱い・公開の時期を決める

## 2. 入力

- prj-0001 の用語集と翻訳標準は specdojo-cli の feature/v0.20.0-i18n にだけあり、2026-12-23 の時点で ../specdojo-cli は develop を checkout している。PJR-V7G0 で訳語を直している最中
- LP の文書へのリンクは、すべて docs.specdojo.org の日本語の文書を指す。英語の文書はまだ公開していない

## 3. 背景

_TODO_: この確認が必要になった背景、前提、制約を記載する。

## 4. 回答候補

| 候補 | 内容   | 利点   | 懸念   |
| ---- | ------ | ------ | ------ |
| A    | _TODO_ | _TODO_ | _TODO_ |

## 5. 回答・結論

_TODO_: 回答または採択した方針を記載する。未回答の場合は `-` とする。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 回答者   | _TODO_ |
| 回答日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
