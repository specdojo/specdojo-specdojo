---
specdojo:
  id: prj-0001:pjr-r5j0-fix-fable-findings-business-flow-3
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-01T14:22:12Z"
  block_reason: "executor rate limit reached; rate limit fallback: opus-executor -> sonnet-executor at 2027-01-01T14:33:49.708Z"
  derived_from:
    - PJR-FG8N
  depends_on:
    - PJR-FG8N
---

# PJR-R5J0 定期実行・計画・派生文書の 15 文書を、Fable の指摘どおりに直す

## 1. 概要

PJR-FG8N の指摘 F-01〜F-17 を直す。人が決めること（J-01〜J-06）は変えない

## 2. 入力

- PJR-FG8N の対応結果の「指摘」の表（F-01〜F-17）
- J-01〜J-06 は indie がこれから決める。F-11（J-01）と F-12（J-05）は決定の後に直すので、ここでは変えない
- 表の下の「対象の外で見つけた点」2 つも直す。bes-index と cdfd-exec-cycle は PJR-086N でも直しているので、今の本文を読み、済んでいれば変えない

## 3. 完了条件

- F-11・F-12 を除く F-01〜F-17 の 1 件ごとに、直した文書と章、または直さなかった理由が対応結果の表にある。
- 直した内容が、指摘の根拠の文書・schema・`src/` の実装に合っている。指摘が誤りだと分かったときは直さず、根拠を書いてある。
- `cdfd-uc-schedule` と `cdfd-schedule` で、`P-09`・`P-10` が読み書きするデータストアが一致している（F-01）。
- 図（D2）と、図の説明の番号・表の行が一致している。
- 直した内容と同じことを書いているほかの文書で、新しい食い違いを作っていない。
- J-01〜J-06 に当たる点は、決めずに残してある。
- 対象の文書の `status` は変えていない。`catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                     | 担当 | 状態 | メモ |
| --- | ------------------------ | ---- | ---- | ---- |
| 1   | F-01・F-02（重い）を直す | DEV  | open | -    |
| 2   | 残りの軽い指摘を直す     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
