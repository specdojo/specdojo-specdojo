---
specdojo:
  id: prj-0001:pjr-8wgr-init-devcontainer-worktree-base-mismatch
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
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
- 仕分け（2026-12-27、specdojo-orchestrator）: 理由: 0.22.0 の公開前に直す。原因を確かめ、範囲を対応方針に書いた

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

### 4.1. 着手の前の確認と、足した完了条件（2026-12-27）

オーケストレーターが cli の `a028466` のソースを読み、報告の原因を確かめた。`src/devcontainer/scaffold.ts` は、設定に project が無いときも `worktree_base` の無い project と同じ `../worktrees` に落ちる。`init` と `config init --project` は、新しい project に `defaultWorktreeBase` の値を書く。

- 次の 2 つを分けて扱う。project が 1 つも無いときは、後で作る project と同じ値（`defaultWorktreeBase`）を使う。project があって `worktree_base` が無いときは、`exec run` の既定が `../worktrees` なので、今の値のままにする。
- `devcontainer scaffold` の単独の実行と、`update --files-only`・`doctor`・`orchestrator brief` が比べる元（`src/update/generated-drift.ts`）も、同じ決め方にする。決め方は 1 か所にまとめる。
- 0.21.0 以前に作り、まだ project の無いリポジトリで、どの注意が出てどうすればよいかも確かめて書く。
- 実行時の `worktree_base` の解決（`src/shared/worktree-base.ts` の既定値）と、作成済みの project の設定は変えない。
- 文書に置き場の決まり方の説明があれば、日英を同じ内容に直し、翻訳元のハッシュを更新する。`index stale-translations --strict` で古い翻訳が 0 件であることを確かめる。
- 保護された設定・`templates/`・`CHANGELOG.md` は変えない。確かめは一時のリポジトリだけで行う。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
