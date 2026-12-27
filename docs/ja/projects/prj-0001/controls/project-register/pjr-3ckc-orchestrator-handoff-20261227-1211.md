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

- 承認済み（終わった）: 0.22.0 の公開、cli とこのリポジトリの送信、PJR-D8Y0 の手元の `develop` への取り込み。
- 承認の無いもの: このリポジトリの `develop` の、送信の後に足した commit（PJR-D8Y0 の取り込みと記帳）。送信は、範囲を示して改めて承認を得る。
- リリース・保護された設定の新しい変更・decision の代行・prj-0002 の作業は、承認を得るまで行わない。
- 方針: v1 まで、マイナーはまとめて出し、不具合の修正はパッチで出す。次の版の準備は `release/<版>` で行う（PJR-VKDS）。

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
