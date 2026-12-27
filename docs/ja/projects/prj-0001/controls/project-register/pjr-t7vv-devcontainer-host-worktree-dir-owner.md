---
specdojo:
  id: prj-0001:pjr-t7vv-devcontainer-host-worktree-dir-owner
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T14:02:20Z"
  block_reason: "agent exited with non-zero code: agent-git-state-write: Git state changes detected; fields=cli:hooks; agent must leave commits and repository configuration changes to the parent runner"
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

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
