---
specdojo:
  id: prj-0001:pjr-zacp-win-grant-test
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-15T13:09:02Z"
  due_on: "2026-12-15"
  derived_from:
    - PJR-B4BP
---

# PJR-ZACP coordinator grant のテストを Windows の起動の包み直しでも通るように直す

## 1. 概要

0.18.0 の公開の CI（Windows）で grant.test.ts の 2 件が落ちた。cmd.exe に包み直された引数を偽の実行役が読めず版が分からないとして止まるため、テストを直す

## 2. 入力

- 2026-12-15、publish.mjs の PR #5 の必須チェック Onboarding / windows-git-bash が失敗。indie が案 A（todo を起票して exec run で直す）を選んだ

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
