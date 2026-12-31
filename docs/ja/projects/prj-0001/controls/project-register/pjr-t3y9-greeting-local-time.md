---
specdojo:
  id: prj-0001:pjr-t3y9-greeting-local-time
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-31T11:29:52Z"
---

# PJR-T3Y9 起動時の挨拶を、起動した時刻に合わせる

## 1. 概要

npm run orch:opus で起動すると、時刻によらず「おはようございます」で始まる。合図に現地の時刻を入れ、時刻に合う挨拶にする

## 2. 入力

- indie の依頼（2026-12-31）
- 変える場所は cli の src/orchestrator/greeting.ts・launch.ts と src/shared/messages の orchestrator.greetingInstruction。今の合図の文に時刻は入っていない
- 0.24.0 に入れる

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
