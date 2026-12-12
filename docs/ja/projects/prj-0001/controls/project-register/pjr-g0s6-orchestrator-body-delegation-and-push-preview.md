---
specdojo:
  id: prj-0001:pjr-g0s6-orchestrator-body-delegation-and-push-preview
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-12T00:26:36Z"
  due_on: "2026-12-12"
  derived_from:
    - PJR-YGER
---

# PJR-G0S6 オーケストレーターの本文に、push の範囲の示し方と、任された範囲で聞かずに進めることを書く

## 1. 概要

配布する設定の雛形は guarded-push を必ず聞く（ask）ため、本文の「先に --dry-run」と記帳を同じコマンドに混ぜると確認で止まる。また任されても毎回承認を求めて止まる。push の範囲の示し方と、任された範囲・引き続き聞く操作・担当と期限の決め方を本文に書く

## 2. 入力

- 利用者の指摘（2026-12-12）: register close で許可の依頼が来た。これからの対応は skill か specdojo-orchestrator.md に書いたほうがよいのでは。
- 調べた事実: cli:templates/claude/settings.orchestrator.json の ask に specdojo guarded-push が入り、--dry-run にも当たる。本文は push の前に同じ引数で --dry-run を流すよう指示している。prj-0001 の運用メモの「任せる範囲と聞く操作」（PJR-YGER）に、任された範囲の運び方を書いた。
- 決めたこと: specdojo 0.16.0 のリリースの前に入れる（リリースの準備の流れに合わせた）。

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
