---
specdojo:
  id: prj-0001:pjr-d209-worktree-inherit-npm-link
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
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

- 本体の作業ツリーで `node_modules/<name>` が symlink または junction（npm link など）になっている依存は、task worktree と `repos` の worktree で `npm ci` を流した後に、link 先の公開されるファイル一式（npm の pack と同じ規則で `package.json` の `files` などから決まる範囲）を worktree の `node_modules/<name>` へ実体のディレクトリとして写す。worktree に link を張らない。
- 写すときは copy-on-write の複写（Node の `COPYFILE_FICLONE`）を使い、使えない環境では普通の複写に戻る。
- 写した依存・ファイル数・かかった時間を run のログに出す。引き継ぎの対象が無いときは何も変えない（今の `npm ci` の動きのまま）。
- link 先の `package.json` の `dependencies` と worktree に入った依存を突き合わせ、足りない依存があれば、依存の名前と直し方を示すエラーで worktree の準備を止める。
- 引き継ぎは設定で切り替えられる。設定のキーの名前と既定値は executor が決め、理由を個票の対応結果に書く。設定リファレンスにキーを足す。
- `package-lock.json` と `package.json` を書き換えない。
- 同じ task で依存のリポジトリにも worktree を作った場合に、その worktree の途中の変更を反映することは扱わない。この制約をガイドに書き、個票の対応結果の残課題に書く。
- `specdojo:<path>` を agent・reporter へ渡す文面に直すとき、絶対パスを出さない。リポジトリ（worktree を含む）の `node_modules/specdojo/<path>` の中身が実行中の CLI の同じファイルと同じなら `node_modules/specdojo/<path>` とし、違うとき・無いとき（npx・global を含む）は、パスを渡さずに参照先のテンプレートの本文を文面に埋め込む。
- commit される規約の写し（`execution/conventions/`）は今までどおり `specdojo:<path>` で保存し、ハッシュを変えない。既存の写しも今までどおり読める。
- 単体テストで、写しの引き継ぎ（写す・写さない・設定で切る・依存が足りずに止まる・copy-on-write が使えず普通の複写に戻る）と、パスの直し方（中身が同じ・違う・無い）を確かめる。
- plan・result ライフサイクルガイドの `specdojo:<path>` の説明と、worktree の依存の説明（exec 運用ガイドなど）を新しい振る舞いに合わせる。
- 型検査・lint・単体テストを作業の中で流し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作って区分と行の文案を書く（prj-0001 の運用メモの決まり）。
- 統合の後、オーケストレーターが dist を作り直し、specdojo-specdojo から `--worktree` の run を 1 件流して、worktree の `node_modules/specdojo` が specdojo-cli の写し（実体のディレクトリ）であることと、agent への文面のテンプレートのパスが `node_modules/specdojo/...` であることを確かめる。

## 4. 作業内容

| No  | 作業                                                                                                 | 担当                  | 状態 | メモ |
| --- | ---------------------------------------------------------------------------------------------------- | --------------------- | ---- | ---- |
| 1   | worktree の依存の導入（`installWorktreeDependencies` と `task-repos.ts`）に、link の依存の写しを足す | executor              | open | -    |
| 2   | 依存の突き合わせ、copy-on-write の複写、ログを足す                                                   | executor              | open | -    |
| 3   | 引き継ぎの設定のキーを足し、設定リファレンスに書く                                                   | executor              | open | -    |
| 4   | `openableSpecdojoPackagePath` の絶対パスへの後戻りをやめ、中身の比較と本文の埋め込みに替える         | executor              | open | -    |
| 5   | 単体テストとガイドを直す                                                                             | executor              | open | -    |
| 6   | 統合の後に worktree の run を 1 件流して実地で確かめる                                               | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
