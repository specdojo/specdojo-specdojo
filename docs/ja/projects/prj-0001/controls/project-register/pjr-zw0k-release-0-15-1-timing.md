---
specdojo:
  id: prj-0001:pjr-zw0k-release-0-15-1-timing
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: high
  owner: PO
  registered_at: "2026-12-08T14:51:47Z"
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
