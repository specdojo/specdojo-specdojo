---
specdojo:
  id: prj-0001:pjr-8wgr-init-devcontainer-worktree-base-mismatch
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T08:28:56Z"
  due_on: "2026-12-30"
  commit_type: fix
  commit_scope: init
---

# PJR-8WGR project を作る前に init --devcontainer を流すと、作業ツリーの置き場が project の設定と食い違う

## 1. 課題内容

LP と README の Dev Container の手順どおりに進めると、devcontainer の volume は ../worktrees、project の worktree_base は ../`<repo>-worktrees` になり、導入直後から配布ファイル 2 つに差分があると注意が出る

## 2. 入力

- 由来: prj-0002:PJR-8JET で LP の手順を使い捨てのリポジトリで通したときに見つけた（2026-12-27）。利用者（indie）が 0.22.0 の公開前に直す前提での起票を承認した
- 再現（0.21.0 の公開版と、0.22.0 の準備中の cli の develop を npm pack した版の両方）: git init -b main、npm install --save-dev specdojo、対話の npx specdojo init --devcontainer（claude）、commit、git switch -c project/prj-0001/develop main、npx specdojo init --exec --provider claude --project prj-0001。続けて orchestrator brief を流すと distributed-files の注意が出る。project を config init --project で作っても同じ
- 差分は .devcontainer/devcontainer.json の worktrees の volume の target と、.devcontainer/post-create.sh の `WORKTREE_DIR` の 2 か所。どちらも ../worktrees から ../`<repo>-worktrees` に変わる
- 見込みの原因: init は project があるときだけ `worktree_base` を devcontainer の生成へ渡す（cli の src/init/init.ts の 1322 行付近）。無いときは ../worktrees になる。後で作る project の `worktree_base` は defaultWorktreeBase で ../`<repo>-worktrees` になる
- コンテナの作成と exec run は試していない。volume から外れて速度が落ちることは、設定の差からの見込み

## 3. 影響範囲

| 観点         | 影響                                                                                                      |
| ------------ | --------------------------------------------------------------------------------------------------------- |
| スコープ     | project を作る前に `init --devcontainer` を流した導入。LP と README が案内する順番にあたる                |
| スケジュール | 0.22.0 の公開と、prj-0002 が公開後に行う WSL での確かめ（prj-0002 の PJR-TNN6）                           |
| コスト       | 注意に従って差分を取り込むと、コンテナの作り直しが要る                                                    |
| 品質         | 導入直後から差分の注意が出る。exec の作業ツリーが volume から外れ、共有フォルダに置かれる見込み（未確認） |
| 関係者       | Dev Container で始める人                                                                                  |

## 4. 対応方針

| 項目     | 内容                                                                                                                              |
| -------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | project が無いとき、`init` は `worktree_base` を devcontainer の生成へ渡せず、後で作る project の既定と違う `../worktrees` を使う |
| 対応策   | 生成の時点と project の作成の時点で、同じ置き場になるようにする。方法は executor が選ぶ                                           |
| 依存事項 | なし                                                                                                                              |
| 完了条件 | 下の一覧のとおり                                                                                                                  |

- project が無い状態で `init --devcontainer` を流し、その後に `config init --project` または `init --exec --project` で project を作っても、`devcontainer.json` の volume の置き場と `post-create.sh` の `WORKTREE_DIR` が、project の `worktree_base` と一致する。
- その直後の `orchestrator brief` と `update --files-only` に、`.devcontainer/` の差分の注意が出ない。
- project を先に作る順、`init --yes --devcontainer` の一括、`worktree_base` を自分で変えた設定では、今の動きが変わらない。
- 0.21.0 以前にこの手順で作ったリポジトリの扱い（差分の取り込みとコンテナの作り直しが要るか）を決め、対応結果に書く。
- 上の順番を通すテストを足す。全件のテストと lint は親の検証で確かめる。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
