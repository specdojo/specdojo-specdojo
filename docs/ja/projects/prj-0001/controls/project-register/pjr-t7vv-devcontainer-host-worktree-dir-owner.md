---
specdojo:
  id: prj-0001:pjr-t7vv-devcontainer-host-worktree-dir-owner
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: review
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T14:02:20Z"
  commit_type: fix
  commit_scope: devcontainer
---

# PJR-T7VV Dev Container を使った後に WSL から直接 exec run すると、worktree の置き場が root のもので止まる

## 1. 課題内容

Dev Container を作るとホスト側に root の所有の空の worktree の置き場ができ、その後にコンテナを使わず exec run すると、EACCES で agent の起動の前に止まる

## 2. 入力

- 由来: prj-0002:PJR-TNN6 の Windows（WSL 2 と Docker Desktop）での確かめで見つけた（2026-12-27、specdojo 0.22.0）。利用者（indie）が起票を承認した
- 起きたこと: Dev Container で作業した後にコンテナを止め、同じディレクトリを WSL から直接使った。exec run --register --worktree が、../`<repo>-worktrees` の下にフォルダを作れず EACCES: permission denied で止まり、項目は waiting になった。フォルダは空で、持ち主は root だった
- 利用者がフォルダを sudo chown で自分のものに直すと、同じ条件で最後まで通った
- 原因の見込み（未確認）: 親ディレクトリの bind mount の中に worktree の volume を重ねるため、重ねる場所のフォルダを Docker が root でホスト側に作る
- 同じ作りの `node_modules` は、ホストで先に npm install した後にコンテナを作るため、今回は問題が出なかった
- macOS と Linux のホストで同じことが起きるかは試していない
- 仕分け（2026-12-27、specdojo-orchestrator）: 優先度の案は high（今は high）。理由: 0.22.1 に入れる。実行が始まる前に止まるため、先に直す。実機の確認は indie に頼む

## 3. 影響範囲

| 観点         | 影響                                                                           |
| ------------ | ------------------------------------------------------------------------------ |
| スコープ     | Dev Container と、コンテナを使わない実行を、同じディレクトリで切り替える使い方 |
| スケジュール | 期限なし                                                                       |
| コスト       | 利用者が sudo で持ち主を直す必要がある                                         |
| 品質         | exec run と、登録簿の同期の専用 worktree が作れない見込み（同期は未確認）      |
| 関係者       | WSL の利用者。Linux のホストの利用者も含む見込み                               |

## 4. 対応方針

| 項目     | 内容                                                                           |
| -------- | ------------------------------------------------------------------------------ |
| 原因     | ホスト側の worktree の置き場が、コンテナを作るときに root で作られる（見込み） |
| 対応策   | コンテナを作る前に、置き場を利用者の権限で作っておく。方法は executor が選ぶ   |
| 依存事項 | 実機での確かめは、ホストでの操作が要る                                         |
| 完了条件 | 下の一覧のとおり                                                               |

- Dev Container を初めて作った後、ホスト側の `../<repo>-worktrees` の持ち主が、コンテナを作った利用者になる。`devcontainer-tmux.sh` から作る場合と、VS Code から作る場合の両方を扱う。
- すでに root で作られたフォルダがあるときに、`exec run` か `doctor` が原因と直し方（`chown` のコマンド）を示す。
- `worktree_base` を自分で変えた設定と、親ディレクトリの外を指す設定で、今の動きが変わらない。
- 実機での確かめができないときは、試していないことと、確かめる手順を対応結果に書く。
- 上の動きを確かめるテストを足す。全件のテストと lint は親の検証で確かめる。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。

## 5. 対応結果

### 5.1. 変えたこと

- `devcontainer scaffold` と `init` が作る `devcontainer.json` に `initializeCommand` を足した。コンテナを作る前に、ホスト側で利用者の権限で動き、`worktree_base` のディレクトリを作る。`devcontainer-tmux.sh` が呼ぶ `devcontainer up` と VS Code は、どちらもこの項目を実行する仕様のため、入口ごとの処理は足していない。
- コマンドは `sh` と `cmd.exe` の両方で通る書き方にした（`mkdir -p` と出力の切り替えを使わない）。失敗しても、コンテナの作成は止めない。
- worktree の置き場に書き込めないとき、`exec run --register --worktree` は項目を着手にする前に止まり、原因と直すコマンドを示す。項目は `waiting` にならない。schedule の実行・trial などの worktree の作成と、登録簿の同期の専用 worktree の作成でも、同じ案内を出す。
- `doctor` に `worktree base` の行を足した。worktree を使わない実行は動くため、警告にとどめた。
- 直すコマンドは、持ち主が別の利用者なら `sudo chown`、自分なら `chmod` にした。置き場より上のディレクトリの持ち主を変える案内は出さない。
- 親ディレクトリの外を指す `worktree_base` では、`initializeCommand` を足さない。親ディレクトリの中で変えた `worktree_base` では、今までと同じ場所に volume を重ね、そのディレクトリだけを先に作る。
- 常時稼働ホスト運用ガイドと、CLI コマンドリファレンス（導入と設定）の `doctor` の表を、日本語と英語で直した。

### 5.2. 確かめたこと

- 生成した `initializeCommand` を `sh` で動かし、置き場が利用者の持ち主で作られること、多段の `worktree_base` でも作れること、2 回目は何も出さずに中身を残すことをテストで確かめた。
- 書き込めない置き場で `exec run --register --worktree` が止まり、項目が `open` のままになることを、テストで確かめた。
- root が持ち主のときの案内は、持ち主を差し替えたテストで確かめた。実際に root のディレクトリでは試していない。
- 全件のテストと lint は、親の検証で確かめる。

### 5.3. 試していないことと、確かめる手順

Docker と VS Code を使えない環境で作業したため、実機では試していない。原因（Docker が置き場を root で作る）も、実機では確かめていない。`cmd.exe` での `initializeCommand` の動きと、macOS のホストも未確認である。

WSL 2 での手順は次のとおり。VS Code と `devcontainer-tmux.sh` で、別々の新しいリポジトリを使って 1 回ずつ行う。

1. この変更を含む版の specdojo を入れた新しいリポジトリで、`npx specdojo init --devcontainer` を実行する。`../<repo>-worktrees` が無いことを確かめる。
2. VS Code の「Reopen in Container」か、`.specdojo/host/devcontainer-tmux.sh <リポジトリのパス>` でコンテナを作る。
3. ホストの端末で `ls -ld ../<repo>-worktrees` を実行し、持ち主が自分であることを確かめる。
4. コンテナを止め、WSL から `npx specdojo exec run --register <ID> --worktree` を実行し、agent の起動まで進むことを確かめる。
5. `sudo chown root:root ../<repo>-worktrees` で以前の状態を作り、`npx specdojo doctor` と手順 4 の `exec run` が、原因と `chown` のコマンドを示すことを確かめる。示されたコマンドで直ることも確かめる。

### 5.4. 残ること

- 既存の Dev Container の設定には自動で入らない。`npx specdojo update --files-only` で `devcontainer.json` を取り込む。
- `node_modules` も同じ形で volume を重ねるため、ホストで `npm install` をする前にコンテナを作ると、同じことが起きる見込みがある。この項目の範囲の外のため、直していない。別の項目にするかは、人かオーケストレーターが決める。
- 1 回目の実行は、`cli` の共有の git hook が実行中に変わったと検知されて止まった（`fields=cli:hooks`）。原因は分かっていない。hook の置き場は executor が読める範囲の外にある。記録に残る 1 回目の検査のコマンドに、hook を入れるものは無く、`npm install` の後に動く `tools/install-lefthook.mjs` も task の worktree では何もしない。`cli` の hook の中身が正しいかと、同じ時間帯に別の作業が `lefthook install` などを動かしていないかは、人かオーケストレーターが確かめる。

### 5.5. CHANGELOG に書く事項

- 区分: 修正
  - 文案: Dev Container を作った後にホスト（WSL など）から直接 `exec run --worktree` を動かすと、worktree の置き場が root のもので止まることがある問題に対処しました。生成する `devcontainer.json` の `initializeCommand` が、コンテナを作る前に置き場を利用者の権限で作ります。置き場に書き込めないときは、`exec run` が項目を着手にする前に止まり、`doctor` とともに原因と直すコマンドを示します（PJR-T7VV）。
- 区分: 移行の注意（Dev Container を使う場合）
  - 文案: `npx specdojo update --files-only` で `.devcontainer/devcontainer.json` に差分が出ます。取り込むと、次にコンテナを作るときから効きます。すでに root で作られた置き場は変わらないため、`npx specdojo doctor` が示すコマンドで直してください（PJR-T7VV）。

## 6. 関連ドキュメント

- [[specdojo:remote-host-development-guide|常時稼働ホスト運用ガイド]]
- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
- [[prj-0001:pjr-37yq-devcontainer-speed-sync-worktree-base|worktree の置き場を volume に置いた項目（PJR-37YQ）]]
