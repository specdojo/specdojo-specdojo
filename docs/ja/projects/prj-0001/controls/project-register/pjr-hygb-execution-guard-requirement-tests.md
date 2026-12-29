---
specdojo:
  id: prj-0001:pjr-hygb-execution-guard-requirement-tests
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  owner: QE
  registered_at: "2026-12-29T02:52:20Z"
  block_reason: "parent validation failed: cli:test-unit"
  derived_from:
    - PJR-7QG0
---

# PJR-HYGB 守りを外せないこと、記録を書き換えないこと、配布の設定が要件に合うことのテストを足す

## 1. 概要

要件 nfr-sec-007・008・015 に当たるテストが無いため、合否を判定できるようにする。0.23.0 に入れる

## 2. 入力

- 要件は `nfr-security-safety`、対応表は設計 `sysd-execution-security`
- 統合先は 0.23.0 のブランチ。実装と文書は変えない

## 3. 完了条件

- `nfr-sec-007`: member の設定・実行の既定値・起動の引数・環境変数に、守りを外すつもりの指定を与えても、保護対象と止まる条件が変わらないことを確かめるテストがある
- `nfr-sec-008`: 配布する設定と既定の起動コマンドが、要件の求める指定を満たすことを、provider ごとに数えるテストがある
- `nfr-sec-015`: 状態を変えるコマンドの前後で、既存の event の内容と順が変わらないことを確かめるテストがある
- テストの名前か説明に要件 ID がある。要件を満たさない実装が見つかったら、直さず、テストを通すために要件を弱めず、対応結果に挙げる
- テストは実際の利用者の設定と Git の設定に触れない。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                   | 担当 | 状態 | メモ |
| --- | ---------------------- | ---- | ---- | ---- |
| 1   | 要件ごとにテストを足す | QE   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
