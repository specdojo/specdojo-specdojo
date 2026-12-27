---
specdojo:
  id: prj-0001:pjr-3ckc-orchestrator-handoff-20261227-1211
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: handoff
  item_status: done
  priority: medium
  registered_at: "2026-12-27T12:11:34Z"
  due_on: null
  completed_at: "2026-12-27T13:46:47Z"
  conclusion: 0.22.0 で起動し直したセッションのオーケストレーターが受け取った。通知の確認（PJR-A7JR・PJR-D8Y0）から続ける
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

- 最初にすること: 登録簿の変化の通知が届くかを確かめる。届けば PJR-A7JR に結果を書いて close し、PJR-D8Y0 の作業 3 を done にして close する。届かなければ、`.git/specdojo/orchestrator-attach/prj-0001.json` の `last_injected_at` と状態を PJR-A7JR に書く。
- 起票しただけで始めていないもの: PJR-C1GB（再採番の途中の失敗）と PJR-RA2X（skill のガイドの会話の例）。着手は indie に確かめる。
- PJR-6XYD は indie の一読待ち。計画の「v0.20.0 の公開日は未定」が古く、2026-12-24 に直す必要がある。
- GitHub の cli `develop`（`9d3f6bb5`）の `ci` は、引き継ぎの時点で実行中。`Onboarding` は合格した。
- 共有フォルダで `find` や広い検索を裏に残すと、`git status` が 1 分以上になり、全件のテストが時間切れで落ちる。2026-12-27 に起きた。遅いと感じたら、まず自分の裏の処理を確かめる。
- 急がない候補は `tmp/orchestrator/batch1254/triage.md` にある。

## 6. 関連ドキュメント

- [[prj-0001:pjr-d8y0-bump-specdojo-0220]]
- [[prj-0001:pjr-a7jr-attach-idle-background-footer]]
- [[prj-0001:pjr-d0kx-release-0-22-0]]
