---
specdojo:
  id: prj-0001:pjr-86f4-register-date-timezone-default
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: question
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-27T16:27:37Z"
  due_on: null
  derived_from:
    - PJR-0VMB
---

# PJR-86F4 登録簿の日付と Dev Container の時刻を、利用者の時間帯に合わせるか

## 1. 確認事項

既定が UTC のため、日本の朝 9 時前に起票・完了すると一覧の日付が前の日になる。init で時間帯を決めて書くかを indie に決めてもらう。

## 2. 入力

- 由来: PJR-0VMB の調べ（2026-12-28）。登録簿の「登録日」「完了日」は `run.register_date_timezone`（既定は `UTC`）で暦日にする。`init` はこの値を書かないため、日本の利用者が 0:00〜8:59 に起票・完了すると、前の日の日付になる。コンテナを使わないときも同じである
- Dev Container の `devcontainer.json` は `TZ` を指定しないため、コンテナの中で `date` から「今日」を作ると、同じ時間帯は前の日になる
- 記録する日時そのものは `Z` の付いた UTC で、正しい

## 3. 背景

既定が UTC のままなのは、`init` が時間帯の設定を書かないためである。日本の利用者は、朝 9 時前の起票・完了が一覧で前の日になる。

## 4. 回答候補

| 案  | 内容                                                           | 良い点                       | 悪い点                                         |
| --- | -------------------------------------------------------------- | ---------------------------- | ---------------------------------------------- |
| A   | `init` がホストの帯を読み、`run.register_date_timezone` に書く | 一覧の日付が利用者の暦に合う | コンテナの `date` は UTC のまま                |
| B   | `devcontainer.json` に `TZ` を入れる                           | コンテナの「今日」が合う     | 一覧の日付は直らない                           |
| C   | A と B の両方。帯は `init` で 1 回だけ決め、両方に使う         | 両方が合う                   | すでに導入した利用者には、設定を足す案内が要る |

お勧めは C とする。`init` の質問は増やさず、ホストの帯を既定にして、設定で変えられるようにする。入れる版は、新しく導入する人の設定が変わるため 0.23.0 以降とする。

## 5. 回答・結論

案 C を採る。`init` のときにホストの時間帯を読み取り、登録簿の日付（`run.register_date_timezone`）と Dev Container の時刻の両方に設定する。質問は増やさず、設定で変えられるようにする。導入済みの利用者には、設定の足し方を案内する。0.23.0 に入れる。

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
