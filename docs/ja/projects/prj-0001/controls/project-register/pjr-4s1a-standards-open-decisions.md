---
specdojo:
  id: prj-0001:pjr-4s1a-standards-open-decisions
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-28T06:00:19Z"
  derived_from:
    - PJR-3RD4
---

# PJR-4S1A 標準 3 件の確定の前に決めること

## 1. 確認事項

標準を確定する前に、単独運用での main への昇格、ロールの追加、非推奨の標準の扱い、標準の章の名前、sample の表の前の文の 5 つを決める。

## 2. 入力

- D-1 のお勧めは、単独運用の間は merge commit と必須の検査の合格を守り、本人の確認で昇格できると明記すること
- D-2 のお勧めは、ロールを 8 つに固定すると本文に書くこと（後から広げるのは互換を保てるが、逆は保てない）
- D-3 のお勧めは、確定の対象から外し、非推奨のまま置くこと
- S-1（標準の章の名前を表のとおりに固定するか）のお勧めは、表は章の役割を示すものとし、名前は問わないと書くこと
- Sa-1（sample の表の前に必ず 1 文を置くか）のお勧めは、対応を示す表と、確かめて受け入れる表だけに絞ること
- D-1〜D-3 の選択肢と根拠は PJR-3RD4、S-1・Sa-1 は PJR-AP37 の対応結果にある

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
