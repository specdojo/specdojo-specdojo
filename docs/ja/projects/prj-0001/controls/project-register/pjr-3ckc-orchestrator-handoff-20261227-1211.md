---
specdojo:
  id: prj-0001:pjr-3ckc-orchestrator-handoff-20261227-1211
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: handoff
  item_status: open
  priority: medium
  registered_at: "2026-12-27T12:11:34Z"
  due_on: null
---

# PJR-3CKC オーケストレーターの引き継ぎ（2026-12-27 12:11 UTC）

## 1. 引き継ぎ元と先

2026-12-27 21 時台まで動いていた claude（opus）のオーケストレーターから、0.22.0 で起動し直した後のオーケストレーターへ引き継ぐ。

## 2. 有効な承認の範囲

_TODO_: 夜の間に close してよい条件、使わない agent など、引き継ぎ先が従う承認の範囲を記載する。長く効くものは playbook や個票の入力へ移す。ない場合は `-` とする。

## 3. 進行中

- 流している列（`exec queue`）:
  - それより前に止まった列: 2 件（`exec queue status` で見る）
- review の項目:
  - [[prj-0001:pjr-6xyd-oss-outreach-plan|PJR-6XYD]] v0.10.0 の後の普及の計画を作る
  - [[prj-0001:pjr-a7jr-attach-idle-background-footer|PJR-A7JR]] 裏の処理が動いている間、orchestrator attach が待ち受けを見分けられず通知が入らない
- waiting の項目:
  - [[prj-0001:pjr-b2pe-agent-product-worktree-git-read|PJR-B2PE]] プロダクトの作業ツリーで、agent の読み取りの Git を通す

## 4. 判断待ち

- waiting の項目:
  - [[prj-0001:pjr-b2pe-agent-product-worktree-git-read|PJR-B2PE]] プロダクトの作業ツリーで、agent の読み取りの Git を通す

## 5. 注意点

_TODO_: 会話の中で気づいたことを記載する。決まりになるものは playbook へ移す。ない場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
