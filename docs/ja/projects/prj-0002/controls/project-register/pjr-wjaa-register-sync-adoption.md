---
specdojo:
  id: prj-0002:pjr-wjaa-register-sync-adoption
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: question
  item_status: open
  priority: low
  registered_at: "2026-12-20T07:01:44Z"
  derived_from:
    - prj-0001:PJR-CYD9
---

# PJR-WJAA prj-0002 の登録簿で同期（専用ブランチ）を使うか

## 1. 確認事項

prj-0002 は 2026-12-09 に specdojo-specdojo へ移したとき登録簿の同期を使っておらず、使わないと決めた記録も無い。prj-0001 と同じく sync を有効にするかを決める

## 2. 入力

- 経緯: prj-0001 は 2026-11-25 から登録簿の同期を使う。prj-0002 は旧リポジトリの feature/prj-0002/register-sync が取り込まれないまま、2026-12-09（PJR-S3PZ）に project/prj-0002/develop へ移り、設定に sync が無い。
- 利点: run の統合とオーケストレーターの記帳が同時でも登録簿の commit がぶつからない。prj-0001 と attach の通知の道（専用ブランチをリモートから取り込んで気づく）がそろい、確かめが片方で済む。
- 考えどころ: prj-0002 の規模では今のままでも大きな問題は出ていない。入れるには prj-0002 の設定（保護された設定）を変える。prj-0002 の側で決め、prj-0002 のオーケストレーターが進める。
- きっかけ: prj-0001 の PJR-CYD9（attach の通知）の確かめで、prj-0002 は同期を使わないため通知の道が prj-0001 と違うと分かった（indie、2026-12-20）。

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
