---
specdojo:
  id: prj-0001:pjr-e83h-output-locale-name
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-21T15:03:41Z"
  derived_from:
    - PJR-W0V1
---

# PJR-E83H CLI が作る文の言語を選ぶ設定の名前を output_locale にしてよいか

## 1. 確認事項

英語版で長く使う設定の名前と置き場、環境変数・オプションを足さないことを、公開の前に決める

## 2. 入力

- 案の比較は PJR-W0V1 の対応結果の「言語の選び方の比較」にある。勧めは、最上位の `output_locale`（既定は `ja`）、環境変数とオプションは足さない
- 統合ブランチ `feature/v0.20.0-i18n` にだけ入っていて未公開。名前を変える手間は小さいため、決まる前に docs・trace の英語化を進める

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
