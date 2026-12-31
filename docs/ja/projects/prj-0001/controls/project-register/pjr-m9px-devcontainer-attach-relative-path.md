---
specdojo:
  id: prj-0001:pjr-m9px-devcontainer-attach-relative-path
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-31T00:19:05Z"
  completed_at: "2026-12-31T05:02:24Z"
  conclusion: devcontainer.json の 3 つのコマンドが containerEnv の SPECDOJO_DEVCONTAINER_DIR でスクリプトを指定するようにし、どのフォルダから実行されても動くようにした。0.23.3 に入れる
---

# PJR-M9PX 実行中のコンテナにアタッチすると、devcontainer のコマンドがスクリプトを見つけられず失敗する

## 1. 概要

devcontainer の雛形は postStartCommand などを相対パスで指定するため、VS Code で実行中のコンテナにアタッチすると別のフォルダから実行され、終了コード 127 で失敗する。どのフォルダから実行されても動くように直す

## 2. 入力

- 2026-12-31 に 利用リポジトリの 1 つ（SpecDojo 0.23.2 で生成）で確認した。アタッチすると postAttachCommand の `bash .devcontainer/kill-stale-vscode.sh` が No such file or directory、終了コード 127 で失敗した
- VS Code の接続そのものは成功しており、失敗の表示が出るだけである
- 0.23.2 の配布の雛形も、同じ相対パスの書き方である
- `kill-stale-vscode.sh` の自動実行は PJR-1Y0G と PJR-12WY で入れた
- 2026-12-31 に indie が、0.23.3 に入れることと、直し方の候補の C（`containerEnv` で場所を渡す）を承認した。`post-create.sh` も `git rev-parse` と `pwd` で場所を決めているため、一緒に直す

## 3. 完了条件

- `devcontainer scaffold` と `init --devcontainer` が作る `devcontainer.json` の `postCreateCommand`・`postStartCommand`・`postAttachCommand` が、どのフォルダから実行されてもスクリプトを見つけられる。
- `post-create.sh` が、実行されたフォルダではなく自分の置き場からリポジトリを決める。別のリポジトリや空のフォルダから実行しても、`node_modules` の用意・`safe.directory`・`gc.worktreePruneExpire` の設定の対象が、スクリプトのあるリポジトリになる。
- 作業フォルダの名前や、`/workspaces` の下の親フォルダの名前が違っても動く。名前に空白があっても動く。
- 生成した `devcontainer.json` の 3 つのコマンドを、変数を置き換えて別のフォルダから実際に起動し、スクリプトが見つかることを確かめるテストがある。
- `update` が配布の写しとの違いを調べる処理（`src/update/generated-drift.ts`）と、lock を合わせる処理（`src/init/lockfile-sync.ts`）が、新旧どちらの書き方の `devcontainer.json` でもこれまでどおり働く。
- 生成済みの環境での直し方（直す行と、反映にはコンテナのリビルドが要ること）が、日英のガイドに書いてある。
- `typecheck`・lint・関係するテストが通る。全件のテストは親の検証で確かめる。
- Mac の VS Code で、「Attach to Running Container」でつないだときに終了コード 127 の表示が出ず、フォルダを開いてつなぐ方法でも 3 つのコマンドが動く。この 1 点は、実装の後に indie が確かめる。executor は確かめず、報告にその旨を書く。

## 4. 作業内容

| No  | 作業                                                            | 担当 | 状態 | メモ                                                               |
| --- | --------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------ |
| 1   | 雛形の 3 つのコマンドを、実行するフォルダに依らない書き方に直す | -    | done | 案 C で直した。`post-create.sh` も置き場からリポジトリを決める     |
| 2   | 生成結果のテストを足す                                          | -    | done | テストは親の検証で実行する                                         |
| 3   | 実機で、アタッチとフォルダを開く方法の両方を確かめる            | -    | done | 2026-12-31 に indie が Mac の VS Code で確かめ、エラーが出なかった |
| 4   | 生成済みの環境での直し方を書く                                  | -    | done | 日英の常時稼働ホスト運用ガイドに足した                             |

直し方の候補（2026-12-31 に利用者と検討）:

コンテナ内のパスは `/workspaces/<親フォルダの名前>/<リポジトリのフォルダ名>/.devcontainer/` で、2 か所が環境ごとに変わる。固定の絶対パスは使えない。

| 案  | 直し方                                                        | 利点                                         | 心配な点                                   |
| --- | ------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------ |
| A   | パスを固定で書く                                              | 単純                                         | フォルダ名が違うと動かない                 |
| B   | コマンドに `${containerWorkspaceFolder}` を使う               | 標準の変数で、短く書ける                     | アタッチのときに置き換わるか確かめていない |
| C   | `containerEnv` に場所を入れ、コマンドはその環境変数を参照する | 値が作成時に決まり、アタッチでも読める見込み | 環境変数が 1 つ増える                      |

推奨は C とする。親フォルダの名前は雛形の生成時に埋まり、フォルダ名には `workspaceFolder` と同じ `${localWorkspaceFolderBasename}` を使える。B と C は実機で試していないため、No. 3 の確認で動くことを確かめてから決める。

C の例:

```json
"containerEnv": {
  "SPECDOJO_DEVCONTAINER_DIR": "/workspaces/<親フォルダの名前>/${localWorkspaceFolderBasename}/.devcontainer"
},
"postStartCommand": "bash \"$SPECDOJO_DEVCONTAINER_DIR/post-start.sh\""
```

## 5. 対応結果

案 C で実装した。アタッチで実際に動くかは未確認（作業内容の No. 3）。

実施内容（`cli` リポジトリ）:

- `templates/devcontainer/devcontainer.json` と `src/devcontainer/scaffold.ts`: `containerEnv` に `SPECDOJO_DEVCONTAINER_DIR` を足し、3 つのコマンドがこの変数でスクリプトを指定する。
- `templates/devcontainer/post-create.sh`: リポジトリを `.devcontainer/` の親に決める。Emacs・Vim の設定のコピー元もスクリプトの置き場にした。
- テスト: 生成したコマンドを別のフォルダから起動する確認、`post-create.sh` を別のリポジトリと空のフォルダから実行する確認、旧書式の `devcontainer.json` を `update` で更新する確認を足した。
- ガイド: 日英の [[specdojo:remote-host-development-guide|常時稼働ホスト運用ガイド]] に、生成済みの環境での直し方とリビルドが要ることを書いた。

確認した範囲:

- `src/init/lockfile-sync.ts` は `devcontainer.json` を読まないため、変更していない。
- `src/update/generated-drift.ts` が読む項目は、新旧の書き方で変わらないため、変更していない。

残課題:

- Mac の VS Code で、「Attach to Running Container」とフォルダを開く方法の両方を indie が確かめる。
- このリポジトリ自身の `.devcontainer/` は相対パスのままである。保護された設定で、今回の対象（配布の雛形）の外のため変更していない。

オーケストレーターの確かめ（2026-12-31）: 1 回目の実行は、足したテストの git の起動に `gitEnvironment()` が無く、親の検証の単体テスト 1 件で止まった。直して再開し、すべて通った。`hotfix/0.23.3` に取り込んだ。Mac の VS Code での確かめだけが残るため、`review` のままとする。

実機の確かめ（2026-12-31）: 試すためのフォルダに `hotfix/0.23.3` の雛形で Dev Container を作り、indie が Mac の VS Code で接続を確かめた。「エラーは出ませんでした」と報告を受けた。コンテナの作成時のコマンドが動いた跡（`gc.worktreePruneExpire = never` と `node_modules` の用意）も、フォルダに残っていた。

close の前の確かめ: Dev Container と `update` の関係のテスト 9 ファイル・228 件が通った。空白を含む名前は、リポジトリのフォルダではそのまま動く。親フォルダの名前に空白があるときは、これまでどおり生成が止まり、`--workspace-name` の指定が要る。

このリポジトリ自身の `.devcontainer/` は、0.23.3 への更新と一緒に `main` の Pull Request で直す。

## 6. 関連ドキュメント

- [[specdojo:remote-host-development-guide|常時稼働ホスト運用ガイド]]
