---
specdojo:
  id: prj-0001:pjr-y7b8-orchestrator-handoff-20261230-0332
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: handoff
  item_status: done
  priority: medium
  owner: PM
  registered_at: "2026-12-30T03:32:14Z"
  due_on: null
  completed_at: "2026-12-30T06:22:43Z"
  conclusion: 再起動の後のセッションのオーケストレーターが受け取った。文書サイトの公開が通ったことを確かめ、indie の返事待ちの事項から続ける
---

# PJR-Y7B8 オーケストレーターの引き継ぎ（2026-12-30 03:32 UTC）

## 1. 引き継ぎ元と先

再起動の前の引き継ぎ。待っている返事と、次に行うことをまとめた

## 2. 有効な承認の範囲

- 続けて有効: 起票と記帳、完了条件を実物で確かめた項目の close、手元の develop への `--no-ff` の取り込み、見つけた不具合の起票と直し。
- 都度承認を得る: GitHub への送信、リリース、保護された設定の変更、decision の代行、prj-0002 の作業（起票だけは行ってよい）、記録を作業ツリーから実際に外すこと。
- `main` は indie が送る。
- agent の配分は claude 4：codex 1：agy 1。

## 3. 進行中

- review の項目:
  - [[prj-0001:pjr-22j4-orchestrator-opening-message|PJR-22J4]] オーケストレーターの起動時に、状況に応じた一言を出す
  - [[prj-0001:pjr-mtkx-isolated-test-execution-design|PJR-MTKX]] 無人で動かすときの推奨環境を用意し、agent の書いたコードの隔離の案をまとめる
  - [[prj-0001:pjr-t7vv-devcontainer-host-worktree-dir-owner|PJR-T7VV]] Dev Container を使った後に WSL から直接 exec run すると、worktree の置き場が root のもので止まる
- waiting の項目:
  - [[prj-0001:pjr-4c0z-ci-minimum-node-2217|PJR-4C0Z]] 対応する最小の Node.js（22.17）で、導入と基本の操作を CI で確かめる

## 4. 判断待ち

- 開いている question:
  - [[prj-0001:pjr-2ba6-shared-or-personal-project-repository|PJR-2BA6]] 複数人で SpecDojo を使うとき、管理用リポジトリを組織で共有するか、個人ごとに持つか
- waiting の項目:
  - [[prj-0001:pjr-4c0z-ci-minimum-node-2217|PJR-4C0Z]] 対応する最小の Node.js（22.17）で、導入と基本の操作を CI で確かめる

## 5. 注意点

### 次に行うこと

1. prj-0001:PJR-CT5Q の残り。文書のサイト（projects.specdojo.org）の公開が通ったこと（GitHub の run 52670956707）を確かめ、作業 4 を済みにする。prj-0000 への適用は indie の返事を待つ。
2. indie の返事を待っていること:
   - `specdojo-presentations` の紹介資料とシナリオの確認（prj-0003:PJR-PHYD・PJR-EMTT）。良ければ develop の 9 件（先端 `0d11fd3`）を送る。
   - 軽量化を進めてよいか（PJR-WTPW と PJR-VFGP、終わった記録を外すコマンド）。勧めはどちらも「はい」。
   - 0.23.1 の範囲。`hotfix/0.23.1` に不具合と安全の直し 6 件（PJR-TP6W・PJR-A8ZF・PJR-CRHE・PJR-AA2K・PJR-D0AA・PJR-M35W）がそろい、未送信である。先に 6 件だけで公開することを勧めている。
   - `specdojo-bench`（非公開）と `specdojo-research`（公開）の GitHub のリポジトリの作成（PJR-F2Y6・PJR-6E75）。
   - prj-0000 から prj-0001 の文書を外すか。
   - PJR-WQ29 の Muse の役、PJR-MTKX の案、PJR-22J4 と PJR-T7VV の実機の確かめ、PJR-4C0Z の CI の段（保護された設定）、prj-0003:PJR-P2GW の公開の方法。
3. 画像の権利の確かめは prj-0002:PJR-ZMW0、prj-0002 の最新化は prj-0002:PJR-P0ZF に起票した。どちらも prj-0002 の側で進める。

### 気を付けること

- 動いている run と予約は無い。`feature/lighten-run-records`（cli、`6e55737b`）には PJR-A13V と 0.23.1 の直しが入っていて、軽量化の続きで使う。
- 未追跡の 3 ファイル（`queues/night-grade-1220.json`・`queues/regrade-kata-1220.json`・PJR-33R7 の run の `pipeline-state.json`）は前からあるもので、触っていない。
- この登録簿は公開で、`--commit` の記帳は同期のブランチへ自動で送られる。公開しないリポジトリの名前と内容を書かない。
- 共通の設定は `main` で直す。使い方は運用メモの「共通の設定を置く main」にある。
- 定期実行は 3 本に絞った（PJR-MMAP）。
- Claude のログインは 2027-01-04〜07 ごろに切れる見込みである。
- コンテナを作り直すと `/tmp` は消える。要るものは `tmp/orchestrator/` に置いてある。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
