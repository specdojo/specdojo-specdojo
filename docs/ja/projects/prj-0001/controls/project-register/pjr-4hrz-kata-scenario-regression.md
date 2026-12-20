---
specdojo:
  id: prj-0001:pjr-4hrz-kata-scenario-regression
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: low
  registered_at: "2026-12-20T01:15:21Z"
  derived_from:
    - PJR-MDBW
---

# PJR-4HRZ 主要な型を実案件の変更シナリオと生成回帰で検証するか

## 1. 確認事項

ChatGPT のレビューの P1・P3（prj・CDFD・BR・BPS・BES・BAC を一貫した変更シナリオで検証、生成回帰の評価、既存システム改修・個人アプリ・公共業務のプロファイルの sample）を行うか、行うなら範囲と時期を決める。

## 2. 入力

- 入力元: indie が ChatGPT に文書サイト（<https://docs.specdojo.org/ja/specdojo>）を見せて得たレビュー（specdojo-kata-review-2026-12-20.md、cli develop 1b8c55b 時点）。オーケストレーターが実物と照らして対応要否を決めた（2026-12-20）。
- 規模が大きく、型を増やすより既存の主要な型を確定させる方針（重要指摘 1・6）に関わるため、PO の判断を仰ぐ。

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
