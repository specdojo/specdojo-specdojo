---
specdojo:
  id: prj-0001:pjr-m6xm-business-flow-decisions-2
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: high
  owner: PO
  registered_at: "2027-01-01T17:00:29Z"
  derived_from:
    - PJR-2F91
---

# PJR-M6XM 業務の流れの文書を確定するために、残る 22 点をどう決めるか

## 1. 確認事項

Fable のレビューで出た、人が決めること 22 点（PJR-8WP9 の D-01〜D-14、PJR-V8PM の J-01〜J-07、未決の印が残る文書の ready を禁じるか）を決める。決まると 14 文書を ready に進められる

## 2. 入力

- PJR-8WP9 の対応結果の「人が決めること」の表（D-01〜D-14。選べる案とお勧め）
- PJR-V8PM の対応結果の「人が決めること」の表（J-01〜J-07。選べる案とお勧め）
- D-15: 決める人と決める時機を書いた `_UNDECIDED_`・`_ASSUMPTION_` が残る文書を ready にしてよいか。A: 型ごとの決まりのまま認める（お勧め。当面の扱いが書いてあれば使え、採点に判断待ちと出る）。B: 標準で一律に禁じる（今 ready の 7 文書と、2027-01-02 に ready にした 4 文書を draft に戻すか、印を解く）
- ほかに確かめてもらうこと: ready の bac-task-completion の 3 点と N-02、ready の bds-progress-report の 3 か所と N-01・N-02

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
