---
specdojo:
  id: prj-0001:pjr-16ny-routine-sync-migration-conflict
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: decided
  priority: high
  owner: indie
  registered_at: "2026-12-11T22:19:23Z"
  due_on: "2026-12-12"
  completed_at: "2026-12-11T22:38:45Z"
  conclusion: "A: cli で直し、0.16.0 の前に入れる"
  derived_from:
    - PJR-XZZM
---

# PJR-16NY routine の同期への移行で、手で commit した routine の記録が branch-merge と branch-guard を止める件をどう解くか

## 1. 確認事項

XZZM の取り込みの後、develop に手で commit した routine の記録（8ef46433・ffa84fa2）が sync/routine と add/add で衝突し、guard の範囲の検査も通らない。cli で直す（A）・履歴から外す（B）・今回だけ手で解く（C）を決める

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 背景

- 状況（2026-12-12 未明）: XZZM を取り込んで dist を作り直したため、cron の routine は 12-11 16:00 UTC から `sync/routine` へ記帳している。その前に、オーケストレーターが routine の記録を develop へ手で commit していた（`8ef46433`・`ffa84fa2`）。
- 起きていること:
  - `register branch-merge` が `reports/watch-scan/watch-scan-20261211T150000Z.md` の add/add で止まる。develop の手の版と routine のブランチの版が違う。
  - `register branch-guard --range 306dada8..HEAD` が、手の 2 件の commit の routine の範囲のファイルで失敗する。このため、project の develop の push（pre-push）も通らない見込み。
  - 衝突は手で解かず、index を空に戻して止めた。
- 選択肢:
  - A: cli で直す。branch-guard は、routine の同期を使い始める前の commit を対象から外す。branch-merge は、routine の範囲の add/add を routine のブランチの版で解く。履歴は書き換えない。
  - B: 手の 2 件を develop の履歴から外す（rebase）。履歴を書き換えるため、利用者の承認が要る。
  - C: 今回に限り、guard を飛ばして push し、衝突は routine の版で手で解く。
- 推奨: A。履歴を書き換えず、ほかの利用者が同じ移行で同じ形に当たるのを防げる。リリースの前に入れるかを決めてほしい。

## 4. 回答候補

| 候補 | 内容                                                                                         | 利点                                                     | 懸念                                                  |
| ---- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------- |
| A    | cli で直す（移行の前の commit を guard から外し、routine の範囲の衝突を routine の版で解く） | 履歴を書き換えない。ほかの利用者の同じ移行でも止まらない | cli の変更が要り、リリースの前に 1 件増える           |
| B    | 手の 2 件を develop の履歴から外す（rebase）                                                 | cli を変えずに済む                                       | 履歴の書き換え。60 件あまりの記帳の commit を作り直す |
| C    | 今回だけ guard を飛ばして push し、衝突を手で解く                                            | すぐ済む                                                 | CI の guard は残り、ほかの利用者も同じ形で止まる      |

## 5. 回答・結論

A を採る。cli で直し、次のリリース（specdojo 0.16.0）の前に入れる。

## 6. 承認

| 項目     | 内容                                        |
| -------- | ------------------------------------------- |
| 回答者   | indie                                       |
| 回答日   | 2026-12-12                                  |
| 承認方式 | commit                                      |
| 証跡     | オーケストレーターとの対話（2026-12-12 朝） |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
