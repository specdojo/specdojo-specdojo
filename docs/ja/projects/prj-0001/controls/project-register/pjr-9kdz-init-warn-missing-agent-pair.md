---
specdojo:
  id: prj-0001:pjr-9kdz-init-warn-missing-agent-pair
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
  registered_at: "2027-01-01T13:13:00Z"
  block_reason: "parent validation failed: cli:test-integration"
  derived_from:
    - PJR-AE64
---

# PJR-9KDZ init で provider の agent の定義が足りないことを画面に出す

## 1. 概要

選んだ provider の原本に通常の executor か reporter の定義がないとき、今は何も知らせずに難易度ごとの割り当てから外す。続けたまま、足りないことを示す

## 2. 入力

- PJR-AE64 の No.2。入れる版は 0.24.0
- 場所は cli:src/init/exec-settings.ts の newExecDefaults と、既にある設定へ足す処理
- 最初に選んだ provider がこれに当たると、実行の案内も出ない（bps-init-optional の U-01）。案内が出ない理由も同じ表示で分かるようにする

## 3. 完了条件

- 選んだ provider の原本に通常の executor か reporter の定義がないとき、`init` は止まらず、足りない provider と、難易度ごとの割り当てから外したことを画面に出す。
- 直し方（名簿に定義を足すか、別の provider を選ぶ）が表示から分かる。
- 定義がそろっているときの出力と、書き出すファイルの中身は変わらない。
- `output_locale` が `en` のときは英語で出る（既存の出力がそうなっている場合）。
- 変えた動きのテストがある。全体のテストは親の検証で確かめる。
- 利用者への影響を `CHANGELOG.md` の `[Unreleased]` に書いてある。

## 4. 作業内容

| No  | 作業               | 担当 | 状態 | メモ |
| --- | ------------------ | ---- | ---- | ---- |
| 1   | 表示とテストを足す | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
