---
specdojo:
  id: prj-0001:pjr-xszy-human-run-dir-path-budget
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-13T01:23:27Z"
---

# PJR-XSZY 人の確定の run のフォルダーがタスクの ID を繰り返し、長い ID で path の上限を超える

## 1. 課題内容

execution: human のタスクを claim すると result が runs/schedule/`<task>`/`<task>`/result.md に作られ、T-KATA-WAVE-3-trc-requirements-to-tests-sample-140 で 161 文字になって push の前の検査（path-too-long、上限 160）で止まった。exec shorten-run-dirs もこの形を短くしない

## 2. 入力

- 2026-12-13 の観測: v0.17.0 の準備で project develop の guarded-push が path-too-long で止まった。オーケストレーターが result を runs/schedule/`<task>`/20261212T162108Z-human/ へ移して通した（1344cff0）。CLI は item のフォルダーの下の result を `task_id` で探すため読み取りは変わらない
- exec shorten-run-dirs --dry-run は 0 件移動（人の固定名の run を対象にしない）

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
