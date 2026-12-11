---
specdojo:
  id: prj-0001:pjr-m53w-release-prep-register-update-docs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-11T13:36:08Z"
  due_on: "2026-12-12"
  derived_from:
    - PJR-5P8Q
  commit_type: docs
---

# PJR-M53W リリースの前に register update の新しいオプションを skill・オーケストレーターの本文・CHANGELOG・update に反映する

## 1. 概要

PJR-5P8Q の --work-row・--work-add・--append-file を配る skill とオーケストレーターの本文に書き、CHANGELOG の Unreleased の不足を足し、update が新しい設定のキーの行を設定の手直しとして示すようにする

## 2. 入力

- 利用者の判断（2026-12-11）: 次の版（specdojo 0.16.0・@specdojo/docs-site 0.11.0）を出す前に行う。update の判定は案 B（CHANGELOG に書くことに加え、判定の語に設定のキーの書き方を足してテストする）
- cli の .agents/skills/・.claude/・.codex/・.opencode/・.github/agents/ は executor が変えられない保護された設定。lefthook の orchestrator-sync が SSOT（.agents/specdojo-orchestrator.agent.md）と templates/agent-skills/ の変更からこれらの写しを生成するため、本文と skill の変更は案を個票に書き、反映はオーケストレーターが行う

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
