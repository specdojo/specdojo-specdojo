---
specdojo:
  id: prj-0001:pjr-y7b8-orchestrator-handoff-20261230-0332
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: handoff
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2026-12-30T03:32:14Z"
  due_on: null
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

_TODO_: 会話の中で気づいたことを記載する。決まりになるものは playbook へ移す。ない場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
