---
specdojo:
  id: prj-0001:pjr-gvf5-fix-fable-findings-business-flow-4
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
  registered_at: "2027-01-01T15:38:20Z"
  derived_from:
    - PJR-E9MD
  depends_on:
    - PJR-E9MD
---

# PJR-GVF5 廃止・並行作業・報告・安全の境界の 13 文書を、Fable の指摘どおりに直す

## 1. 概要

PJR-E9MD の指摘 16 件（D・P・R・S の各番号）を直す。人が決めること（J-01〜J-06）は変えない

## 2. 入力

- PJR-E9MD の対応結果の「指摘」の表（D-01〜D-05、P-01〜P-08、R-01・R-02、S-01）と「文書どうしの食い違いと、正しいとする側」
- J-01〜J-06 は indie がこれから決める。D-02 は残る差だけに書き直し、どちらに合わせるかは決めない。P-07 は経路の規則と判定例だけを直し、U-01 の枝の間の方向は未決のまま残す
- S-01 の bps-config-change-proposal-approval は、ready への昇格が承認済みの 12 文書の 1 つなので、指摘の点だけを直す
- PJR-E9MD が src と行ごとに照らしていないと書いた範囲（bps-parallel-isolation-work の S-02・E-02、bps-parallel-sync-integration の S-01〜S-04・E-01〜E-03・E-05、bps-parallel-main-promotion の S-01・S-05・E-02〜E-04）も照らし、違えば直す

## 3. 完了条件

- 指摘 16 件の 1 件ごとに、直した文書と章、または直さなかった理由が対応結果の表にある。
- 直した内容が、指摘の根拠の文書と `src/` の実装に合っている。指摘が誤りだと分かったときは直さず、根拠を書いてある。
- 入力に挙げた「照らしていない範囲」を `src/` と照らし、段・例外ごとに、合う・違う（直した）が表にある。
- 図（D2）と、図の説明の番号・表の行が一致している。
- 直した内容と同じことを書いているほかの文書で、新しい食い違いを作っていない。
- J-01〜J-06 に当たる点は、決めずに残してある。
- 対象の文書の `status` は変えていない。`catalog validate` と lint は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ |
| --- | -------------------------------- | ---- | ---- | ---- |
| 1   | D-01・P-01・P-05（重い）を直す   | DEV  | open | -    |
| 2   | 残りの軽い指摘を直す             | DEV  | open | -    |
| 3   | 照らしていない範囲を実装と照らす | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
