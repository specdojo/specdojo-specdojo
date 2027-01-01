---
specdojo:
  id: prj-0001:pjr-41g1-fix-fable-findings-business-flow-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-01T12:54:59Z"
  derived_from:
    - PJR-5MJ5
  depends_on:
    - PJR-5MJ5
---

# PJR-41G1 業務の流れの 12 文書を、Fable の指摘どおりに直す

## 1. 概要

PJR-5MJ5 の指摘 F-01〜F-14 を直す。人が決めること（J-01〜J-07）は変えない

## 2. 入力

- PJR-5MJ5 の対応結果の「指摘」の表（F-01〜F-14）。直し方の列に、正しいとする側とその理由がある
- J-01〜J-07 は indie がこれから決める。F-02 は CDFD の記述を今の実装に合わせ、止めるか続けるかは未決として載せる。F-09 の main 保護の条件（J-04）と、F-13 の担当（CDFD に合わせる）以外の判断は加えない
- 対象の 12 文書の外では、F-06 が求める cdfd-exec-cycle と、プロセス ID の範囲が合わない成果物カタログ prj-0001:dct-business-model-bps の概要だけを直す

## 3. 完了条件

- F-01〜F-14 の 1 件ごとに、直した文書と章、または直さなかった理由が対応結果の表にある。
- 直した内容が、指摘の根拠の文書と `src/` の実装に合っている。指摘が誤りだと分かったときは直さず、根拠を書いてある。
- 図（D2）と、図の説明の番号・表の行が一致している。
- 直した内容と同じことを書いているほかの 12 文書で、新しい食い違いを作っていない。
- J-01〜J-07 に当たる未決の点は、決めずに残してある。
- 対象の文書の `status` は変えていない。
- `catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ |
| --- | ---------------------------------------- | ---- | ---- | ---- |
| 1   | F-01〜F-06（重い）を直す                 | DEV  | open | -    |
| 2   | F-07〜F-14（軽い）とカタログの概要を直す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
