---
specdojo:
  id: prj-0001:pjr-d209-worktree-inherit-npm-link
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-08T22:40:28Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-08T23:41:40Z"
  conclusion: worktree で link の依存を公開ファイルの写しで引き継ぎ、agent へ渡す規約のパスから絶対パスを無くした。JSEY の smoke とパスの直し方の呼び出しで確かめ、specdojo-cli の develop へ取り込んだ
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

| No  | 作業                                                                                                 | 担当                  | 状態 | メモ                                                                                                                                                                               |
| --- | ---------------------------------------------------------------------------------------------------- | --------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | worktree の依存の導入（`installWorktreeDependencies` と `task-repos.ts`）に、link の依存の写しを足す | executor              | done | `cli:src/exec/worktree-linked-deps.ts` を新設し、`installWorktreeDependencies` の `npm ci` の後に呼ぶ。`ensureExecWorktree`・`task-repos.ts`・再開時の導入から主の作業ツリーを渡す |
| 2   | 依存の突き合わせ、copy-on-write の複写、ログを足す                                                   | executor              | done | 写す前に全 link の `dependencies` を突き合わせて止める。`COPYFILE_FICLONE_FORCE` を試し、失敗後は普通の複写。`Inherited linked dependency: ...` をログに出す                       |
| 3   | 引き継ぎの設定のキーを足し、設定リファレンスに書く                                                   | executor              | done | `run.inherit_linked_dependencies`（既定 `true`）。型・schema・設定リファレンスに足した                                                                                             |
| 4   | `openableSpecdojoPackagePath` の絶対パスへの後戻りをやめ、中身の比較と本文の埋め込みに替える         | executor              | done | 中身が同じなら `node_modules/specdojo/<path>`、違う・無いときは本文を文面の末尾に載せる                                                                                            |
| 5   | 単体テストとガイドを直す                                                                             | executor              | done | `worktree-linked-deps.test.ts` を新設し、`package-paths.test.ts`・`plan-conventions.test.ts` を直した。exec worktree 運用ガイド・plan・result ライフサイクルガイドを直した         |
| 6   | 統合の後に worktree の run を 1 件流して実地で確かめる                                               | specdojo-orchestrator | open | 統合の後の dist の作り直しと実地の run はオーケストレーターの担当で、executor からは実行できない                                                                                   |

## 5. 対応結果

### 5.1. 実施内容

- link の引き継ぎ: `installWorktreeDependencies` は、主の作業ツリー（`git worktree list` の先頭）を受け取ると、各 `package-lock.json` の `npm ci` の後に、主の作業ツリーで symlink・junction になっている `node_modules/<name>`（scope 付きを含む）を探す。`npm ci` 自身が link を作った依存（npm workspaces）と壊れた link は対象外とする。
- 写す範囲は link 先で `npm pack --dry-run --json --ignore-scripts` が返すファイル一覧である。worktree の `node_modules/<name>` を消してから実体のディレクトリとして写す。`npm ci` が入れた入れ子の `node_modules` は退避して戻す。パッケージの外を指す一覧は拒む。
- 突き合わせ: 写す前に、すべての link 先の `package.json` の `dependencies`（`bundleDependencies` を除く）が、worktree の `node_modules/<dep>` または入れ子の `node_modules/<dep>` にあるかを確かめる。足りなければ、依存の名前と直し方（lock の更新・依存の追加・設定で切る）を示すエラーで止め、worktree の依存は変えない。
- 複写: 1 件目を `COPYFILE_FICLONE_FORCE` で試し、失敗した後は普通の複写にする。ログに依存の名前・ファイル数・方式（`clone` または `copy`）・時間・link 先を出す。link が無ければログも変更も無い。
- `package-lock.json` と `package.json` には触れない。
- パスの直し方: `openableSpecdojoPackagePath` は、作業ディレクトリの `node_modules/specdojo/<path>` の中身が実行中の CLI のファイルと同じなら `node_modules/specdojo/<path>` を、パッケージがリポジトリの中にあれば（SpecDojo 自身のリポジトリ）リポジトリからの相対パスを返し、それ以外は返さない。`renderSpecdojoPackageRefs` は返らない参照を `specdojo:<path>` のまま残し、文面の末尾の「参照先の本文」にファイルの本文を 1 回ずつ載せる。絶対パスは出さない。
- 規約の写し（`execution/conventions/`）は従来どおり `specdojo:<path>` で保存するため、ハッシュは変わらず、既存の写しも読める（既存の `cli:<path>`・`docs/<path>` の写しのテストはそのまま通る）。

### 5.2. 設定のキー

- キーは project の `run.inherit_linked_dependencies`、既定値は `true` とした。
- `run` に置いた理由: worktree の準備は project 単位の `run.worktree_base` と同じく run の振る舞いであり、project の worktree と `repos` の worktree をまとめて切り替えられるため。run は project 修飾の task ID（`<project>:<task>`、job では `<project>-<run>`）から project を決める。
- 既定を `true` にした理由: 利用者の方針が「本体で link になっている依存を worktree でも引き継ぐ」であり、写しは link を張らず worktree の中で完結するため、隔離は `npm ci` だけのときと同じく保たれる。link が無ければ動きは今までと変わらない。

### 5.3. 成果物

- `cli:src/exec/worktree-linked-deps.ts`（新設）
- `cli:src/exec/worktree.ts`
- `cli:src/exec/task-repos.ts`
- `cli:src/exec/worktree-ops-lifecycle.ts`
- `cli:src/shared/package-paths.ts`
- `cli:src/shared/plan-conventions.ts`（注釈）
- `cli:src/shared/plan-templates.ts`（注釈）
- `cli:src/shared/specdojo-config.ts`
- `cli:docs/specdojo/schemas/v1/specdojo-config.schema.yaml`
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`
- `cli:docs/ja/specdojo/guides/exec-worktree-guide.md`
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`
- `cli:tests/src/exec/worktree-linked-deps.test.ts`（新設）
- `cli:tests/src/shared/package-paths.test.ts`
- `cli:tests/src/exec/plan-conventions.test.ts`

### 5.4. 検証

- 関係する単体テスト（`worktree-linked-deps`・`package-paths`・`plan-conventions`・`worktree-async`・`task-repos`・`worktree-ops`・`edit-outcome-targets`・`specdojo-config`）を executor の中で流し、13 ファイル・251 件が通った。
- 変更した TypeScript に eslint と `tsc --noEmit`、変更した Markdown に markdownlint を流し、指摘は無かった。型検査・lint・単体テスト・結合テストの全件は親の検証で確かめる。

### 5.5. 残課題

- 同じタスクで依存のリポジトリ（例: `cli`）にも worktree を作った場合でも、写すのは主の作業ツリーの link 先の今の中身であり、その worktree の途中の変更は反映しない。この制約は exec worktree運用ガイドに書いた。
- `npm pack --dry-run --json --ignore-scripts` の実際の出力は executor の sandbox では流せず、単体テストは一覧を差し替えて確かめた。作業内容の 6 の実地の run で、worktree の `node_modules/specdojo` が実体のディレクトリであること、`Inherited linked dependency: specdojo` のログ、agent への文面のテンプレートのパスが `node_modules/specdojo/...` であることを確かめる。
- link 先の dist は写す前に作り直されていることが前提である（`--ignore-scripts` のため `prepack` の build は流さない）。

### 5.6. CHANGELOG に書く事項

- 区分: Added
  - 行の文案: `exec` の worktree の準備で、主の作業ツリーで npm link などの symlink・junction になっている依存を、`npm ci` の後に link 先の公開されるファイル一式の写し（copy-on-write、使えなければ普通の複写）で引き継ぐようにした。依存が足りなければ準備を止める。`run.inherit_linked_dependencies`（既定 `true`）で切り替えられる（PJR-D209）。
- 区分: Changed
  - 行の文案: 規約の写しの `specdojo:<path>` を agent・reporter へ渡すとき、絶対パスへ直すのをやめた。作業ディレクトリの `node_modules/specdojo` に同じ中身のファイルがあればそのパス、無ければ本文を文面に載せる（PJR-D209）。

### 5.7. 統合の後の確かめ（オーケストレーター、2026-12-09）

- 統合先は `specdojo-cli` の `feature/worktree-inherit-npm-link`（`8ef9acc`・`850eb66`）。`develop` は変わらなかった。
- feature を別の worktree で `npm ci`・`npm run build` し、specdojo-specdojo の `node_modules/specdojo` を一時的にそこへ link して `exec smoke --register PJR-JSEY --targets PJR-D209` を流した。task worktree の準備で `Inherited linked dependency: specdojo in . (999 files, copy, 1226 ms, from ...)` と出て、写しが実体のディレクトリとして入った。この環境（devcontainer の overlay）では copy-on-write は使えず普通の複写に戻った。JSEY は start → review まで通った。
- パスの直し方は、build した `renderSpecdojoPackageRefs` を、同じ中身の `node_modules/specdojo` を持つ置き場と持たない置き場で呼んで確かめた。前者は `node_modules/specdojo/docs/ja/specdojo/exec-templates/xp-common-conventions-template.md`、後者は `specdojo:` のまま本文を「参照先の本文」に載せ、どちらも絶対パスを含まなかった。
- `package.json`・`package-lock.json` は差分に無い。
- 確かめた後に feature を `develop` へ `--no-ff` で取り込み（`039b9aa`）、本体の dist を作り直し、link を `specdojo-cli` に戻した。push はしていない。
- 気づいた点: 写しのログ（`from <link 先の絶対パス>`）は run の標準出力にあり、実行記録へ入る場合は PJR-J6YD の置き換えの対象になる。

## 6. 関連ドキュメント

- [[specdojo:exec-worktree-guide|exec worktree運用ガイド]]
- [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]]
- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]
