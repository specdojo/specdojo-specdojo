---
specdojo:
  id: prj-0001:pjr-d639-attach-idle-agent-label
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-15T23:20:39Z"
  derived_from:
    - PJR-DAD0
  commit_type: fix
  commit_scope: orchestrator
---

# PJR-D639 orchestrator attach が --agent つきの claude で待ち受けを見分けられず、通知が入らない不具合を直す

## 1. 概要

claude を --agent つきで起動すると入力欄の上の罫線に名前が付き、attach が待ち受けと見分けられない。端末の自動応答も打った文字に数えるため、通知が入らない。0.18.0 の orch:opus:attach で再現した

## 2. 入力

- 2026-12-16 に prj-0002 で orch:opus:attach（claude 2.1.348、tmux の中、156 桁 48 行）を起動し、別の project から PJR-QHCK を起票して試した。変化は数えられたが、画面の判定が unknown で通知が入らなかった
- 上の罫線の右端に名前を許す型にすると、2.1.341 の録り 7 つの判定は変わらず、2.1.348 の画面は待ち受けになることを、オーケストレーターが確かめた
- 入力の追跡（InputTracker）に OSC 11 の応答を渡すと 21 文字、XTVERSION の応答を渡すと 11 文字と数えた。claude 2.1.348 は起動時に両方の問い合わせを送る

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
