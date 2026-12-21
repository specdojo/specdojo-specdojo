---
specdojo:
  id: prj-0001:pjr-msth-flow-level-ryu
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-21T23:16:49Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-5C60
---

# PJR-MSTH 一式の流れを組み立てる流を導入し、epic や todo で指定するかを決める

## 1. 確認事項

PJR-5C60 の不足（作る文書の組み合わせ・文書の間の確かめ）に対し、事実を集める段から採点までの流れを名前付きの定義にして epic や todo で選べるようにするかを決める

## 2. 入力

- indie の提案（2026-12-22）: 全体の流れを組み立てる ryu（approach）を新たに導入して、todo や epic で指定するフレームが必要なのでは

## 3. 背景

indie の提案（2026-12-22）: PJR-5C60 の不足に対して、全体の流れを組み立てる流（approach）を新たに導入し、todo や epic で指定するフレームが要るのではないか。

オーケストレーターの整理:

- 今の流（`approach`）は、1 つのタスクで型をどこまで頼るか（`draft`・`fully-guided`・`recipe-guided`・`freeform` など）を決める。一式の流れ（事実を集める・作る文書を選ぶ・順番・文書の間の確かめ・採点）を決める単位は無い。
- 近いものは Schedule の strategy（`sch-strategy-<track>.yaml`）で、track ごとに成果物の範囲・フェーズの構成・`approach_rules` を決める。ただし track ごとに 1 つ書くもので、名前を付けて別のプロジェクトや別の epic で使い回す形になっていない。通しで読む段や事実の台帳の段も持たない。
- epic は track と 1 対 1 で、track には strategy が 1 つ付く。そのため、epic で流れを指定するなら「epic が名前の付いた流れを選び、strategy をそこから作る」形が自然。schedule を使わない小さな仕事では、todo で選ぶ形も要る。
- 語の扱い: 「流」はすでにタスク単位の `approach` を指している。同じ語で一式の流れも指すと、どちらの単位かが分かりにくい。別の名前にするか、流を 2 つの階層で定義し直すかを決める必要がある。

決めること:

1. 一式の流れを、名前の付いた再利用できる定義として導入するか。
2. 導入するなら、呼び名（流を広げるか、別の語か）と、指定する場所（epic・todo・strategy）。
3. PJR-9NRN の試行の記録（たどった流れの表）を待ってから決めるか。

オーケストレーターの推奨: 3 を採り、試行で実際にたどった流れを材料に 1・2 を決める。きぬやの通しと SpecDojo の試行の 2 例があれば、流れのどこが題材によらず共通かを分けられる。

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
