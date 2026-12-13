---
specdojo:
  id: prj-0001:pjr-1sk1-routine-local-reports
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-13T00:08:43Z"
---

# PJR-1SK1 手元の状態の報告を公開から外す案内と除外の雛形をそろえる

## 1. 概要

routine 運用ガイド・コマンドリファレンス・設定リファレンスに、手元の状態の報告は除外して公開せず routine publish は共有の状態の報告に限る扱いを書き、config init の除外に見張り・night-orchestrator・trace stale の報告を足す（0.17.0 に含める）

## 2. 入力

- indie の判断（2026-12-13）: develop は PC ごとに手元で進むため、夜の統合テスト・trace stale は lease なしで各 PC で流し、手元の状態の報告は共有のブランチへ公開しない。案内は 0.17.0 に含める
- prj-0001 では .gitignore で 4 種類の報告を外し、rtn-reports-publish を止めた（f4e89b26）。過去の報告を index から外す commit は register-branch-guard で止まったため、追跡を続けている
- cli の ci.yml は develop・main への push のたびに test:integration を流す

## 3. 完了条件

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
