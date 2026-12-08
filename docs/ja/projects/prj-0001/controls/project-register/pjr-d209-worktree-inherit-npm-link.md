---
specdojo:
  id: prj-0001:pjr-d209-worktree-inherit-npm-link
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-08T22:40:28Z"
  due_on: "2026-12-17"
---

# PJR-D209 worktree で npm link の依存を引き継ぐ

## 1. 概要

runner は task worktree と `repos` の worktree で `npm ci` を流し、lock に書かれた公開版を入れ直す。このため、本体の作業ツリーで npm link した開発中の依存（specdojo-cli など）が worktree で見えず、runner 本体と worktree の中の `specdojo build`・`exec validate` の版が混ざる。本体で link になっている依存は、`npm ci` の後に公開されるファイル一式を worktree へ写して引き継ぐ。link を張らないのは、Windows で worktree を消し損ねた後に junction をたどって link 先の作業ツリーを消す恐れを無くすためである。あわせて、規約の写しの `specdojo:<path>` を agent へ渡すときに絶対パスへ直す後戻り（PJR-C9ST）をやめ、PC やフォルダ名に依存するパスを agent への文面に出さない。

## 2. 入力

- runner は project の task worktree（worktree.ts）と repos の worktree（task-repos.ts）で、git 管理の package-lock.json ごとに npm ci を流す。npm link は lock に残らないため worktree では公開版になる
- specdojo-cli では runner 本体は link 先の最新、worktree 内の build・exec validate・agent の npx specdojo は公開版となり、1 回の run で版が混ざる
- specdojo-cli に限らず、npm link で別リポジトリの開発中ライブラリを使う場合すべてに当てはまる。npm workspaces の monorepo は lock に link があるため影響しない。file:../B の相対依存は worktree の置き場で壊れやすい
- 利用者の方針: 本体の作業ツリーで link になっている依存を worktree でも張り直す。同じ task で別リポジトリの worktree を作ったならその worktree を指す。隔離が弱まるため設定で切り替えられるようにする案をオーケストレーターが示した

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
