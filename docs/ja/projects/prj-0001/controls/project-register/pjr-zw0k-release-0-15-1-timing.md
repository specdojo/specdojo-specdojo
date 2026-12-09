---
specdojo:
  id: prj-0001:pjr-zw0k-release-0-15-1-timing
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: decided
  priority: high
  owner: PO
  registered_at: "2026-12-08T14:51:47Z"
  completed_at: "2026-12-09T21:56:10Z"
  conclusion: 0.15.1 として今すぐ公開する（2026-12-10 公開済み）
  derived_from:
    - PJR-A9S4
---

# PJR-ZW0K PJR-A9S4 の直しを 0.15.1 で出すか、いつ push するか

## 1. 確認事項

specdojo-cli の develop に PJR-A9S4 の直し（fdd14f5）と、PJR-JSEY の中身の無い merge の commit 2 件が push されずにある。specdojo-specdojo は npm link で直した CLI を使っている。0.15.1 を出す時期と、specdojo-cli の develop・specdojo-specdojo の feature/prj-0001/orch-npm-scripts の push と取り込みを決める。

## 2. 入力

- 0.15.0 のままでは、repos を宣言した project で cli を変えない exec run --register がすべて waiting になる。npm link を外すと再び起きる
- feature/prj-0001/orch-npm-scripts（a146f92b）は、package.json に orch:opus・agy・sol・copilot を戻す commit。分割の下書きでの移行漏れ

## 3. 背景

0.15.0 では、repos を宣言した project で cli を変えない `exec run --register` がすべて waiting になる（PJR-A9S4）。直しは specdojo-cli の develop にあり、specdojo-specdojo は npm link で直した CLI を使って回避していた。

## 4. 回答候補

| 候補 | 内容                                    | 利点                                | 懸念                                 |
| ---- | --------------------------------------- | ----------------------------------- | ------------------------------------ |
| A    | 0.15.1 として今すぐ公開する             | npm link なしで利用者も直しを使える | 公開の手間がかかる                   |
| B    | 次の版まで待ち、npm link で回避を続ける | 公開の手間を後へまとめられる        | 利用者は 0.15.0 の不具合を踏み続ける |

## 5. 回答・結論

A を採る。PJR-A9S4 の直しを含めて 0.15.1 を今すぐ公開する（PJR-W1DB）。

- specdojo-cli の develop（A9S4 の直し `fdd14f5` を含む）は 2026-12-09 に guarded-push で送り、2026-12-10 に PR #1 で main へ merge し、0.15.1 として npm に公開した。
- specdojo-specdojo の `feature/prj-0001/orch-npm-scripts`（`a146f92b`）は `project/prj-0001/develop` に取り込み済みで、origin にも送ってある。

## 6. 承認

| 項目     | 内容                                                               |
| -------- | ------------------------------------------------------------------ |
| 回答者   | indie                                                              |
| 回答日   | 2026-12-09                                                         |
| 承認方式 | commit                                                             |
| 証跡     | 対話のオーケストレーターのセッションでの利用者の指示（2026-12-09） |

- 承認方式は既定で `commit`（`register close` により `decided` へ遷移）を用いる。
- 回答が不可逆・高リスク・framework schema 破壊的変更を伴う場合は `PR` 方式で承認し、証跡に PR URL と merge SHA を記載する。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
