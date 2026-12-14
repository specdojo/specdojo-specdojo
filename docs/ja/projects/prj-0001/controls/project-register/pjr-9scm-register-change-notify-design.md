---
specdojo:
  id: prj-0001:pjr-9scm-register-change-notify-design
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-14T13:39:42Z"
  derived_from:
    - PJR-S7N9
---

# PJR-9SCM register の変化を PTY 経由でオーケストレーターの TUI へ伝える仕組みを設計する

## 1. 概要

PJR-S7N9 の決定（PTY のラッパー＋specdojo の監視）に沿い、コマンドの形・検知・通知の文面・待ち受けの見分け方・node-pty の扱い・実装の分け方を統括のガイドに設計する

## 2. 入力

- PJR-S7N9（2026-12-14、indie 承認）: PTY のラッパー＋specdojo の監視。注入は決まった短い通知だけ・待ち受けのときだけ・読み取りのきっかけに限り、区切りでの doctor の確認も残す
- PTY は node-pty を使う（2026-12-14、indie が案 A を承認。案 B は OS の script コマンドなどで依存を足さない案）
- cli の作業は長く使うブランチ feature/coordinator で進める（統括の作業と同じ）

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
