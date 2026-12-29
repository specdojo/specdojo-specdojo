---
specdojo:
  id: prj-0001:pjr-nept-init-timezone
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-29T08:54:01Z"
  due_on: "2026-12-30"
  block_reason: "parent validation failed: cli:test-unit; rate limit fallback: agy-opus-executor -> opus-executor at 2026-12-29T09:19:08.424Z"
  derived_from:
    - PJR-86F4
---

# PJR-NEPT init で時間帯を決め、登録簿の日付と Dev Container の両方に設定する

## 1. 概要

既定が UTC のため、日本の朝 9 時前に起票・完了すると一覧の日付が前の日になる。init がホストの時間帯を読み、登録簿の日付の設定と Dev Container の時刻の両方に使う。

## 2. 入力

- 決定は PJR-86F4 の案 C（indie、2026-12-29）。init の質問は増やさない。
- 登録簿の設定は `run.register_date_timezone`（IANA の名前。既定は UTC）。対話の init は project を後で作るため、config init --project で project を足すときも同じ扱いにする。
- 時間帯は、設定で変えられる。読み取れないときや IANA の名前でないときは、設定を書かず今までの既定のままにする。
- Dev Container の中で init を流すと、コンテナの時間帯が UTC のことがある。UTC と読めたときに利用者の時間帯と取り違えない扱いを決め、画面に示す。
- すでに導入した利用者の設定は変えない。足し方を案内する。日時の記録そのもの（Z の付いた UTC）は変えない。

## 3. 完了条件

- 新しい導入で、project の設定の `run.register_date_timezone` と、配布する Dev Container の時刻が、同じ時間帯になる。使った値と変え方が画面に出る
- 既にある設定の値は上書きしない。読み取れないときは設定を書かず、止まらない
- テストは実行する環境の時間帯に左右されない
- 導入済みの利用者への案内が、ガイドと設定リファレンスに日英である。変更履歴に書く文案が対応結果にある
- 検査とテストは親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------------------------------------------------------- | ---- | ---- | ---- |
| 1   | `cli:src/init/` と `cli:src/devcontainer/`、`cli:templates/devcontainer/` で時間帯を設定する | DEV  | open | -    |
| 2   | `cli:docs/ja/specdojo/guides/register-operation-guide.md` と設定リファレンス、英語版を直す   | DEV  | open | -    |
| 3   | 使い捨てのリポジトリで導入を試す                                                             | PM   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
