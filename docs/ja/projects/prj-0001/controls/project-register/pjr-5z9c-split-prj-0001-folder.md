---
specdojo:
  id: prj-0001:pjr-5z9c-split-prj-0001-folder
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2026-12-29T11:48:06Z"
  depends_on:
    - PJR-HGS7
---

# PJR-5Z9C prj-0001 を specdojo-prj-0001 のフォルダに分け、specdojo-specdojo を統括（prj-0000）用にする

## 1. 概要

同じ GitHub のリポジトリのまま、作業ツリーを project ごとに分ける。prj-0002 と同じ形にし、specdojo-specdojo では統括オーケストレーターを動かす。手順は個票の「作業内容」にまとめた。

## 2. 入力

- indie の依頼（2026-12-29）。急がない。後ですぐに着手できるよう、手順もまとめておく。
- specdojo-prj-0002 は別のリポジトリではなく、specdojo-specdojo の linked worktree である（`.git` は `../specdojo-specdojo/.git/worktrees/specdojo-prj-0002` を指す）。prj-0001 も同じ形にする。GitHub のリポジトリごと分ける案は、約 3 万 3 千ファイルの履歴の切り出しと公開の設定のやり直しが要り、今は利点が小さいため採らない。
- prj-0000 は PJR-T9N4 で用意済み（`project/prj-0000/develop`、名簿・epic・計画と付与の routine）。設定と文書は 2026-12-19 のままで古い。routine は 2 つとも無効である。
- 2026-12-29 の時点で、prj-0001 の統合ブランチを prj-0000 の統合ブランチへ取り込んでも衝突しないことを `git merge-tree` で確かめた（書き込みなし）。
- 着手は、0.23.0 の公開と、このリポジトリを 0.23.0 に上げた後にする。
- 設定（`.specdojo/`・`.devcontainer/`・`package.json` など）の変更は保護された設定のため、差分を indie に示し、承認を得てから反映する。Dev Container の作り直しはホストでの操作のため indie が行う。

## 3. 完了条件

- `specdojo-specdojo` が `project/prj-0000/develop`、`specdojo-prj-0001` が `project/prj-0001/develop` を開き、`specdojo-prj-0002` は変わっていない
- `specdojo-prj-0001` で、`register add --commit`・専用ブランチとの同期・`exec run --register --worktree`・`exec status` が動く
- `specdojo-specdojo` で、統括の `coordinator collect` が prj-0001 と prj-0002 の両方の open の項目を読める
- prj-0001・prj-0002・prj-0000 の間の起票が、`--dry-run` で相手を見つけられる
- 定期実行が `specdojo-prj-0001` で動き、`specdojo-specdojo` では prj-0001 の routine が動かない
- Dev Container を作り直した後も、`specdojo-prj-0001` の `node_modules` が volume にあり、上の確かめが通る
- `projects.specdojo.org` の公開と、`docs.specdojo.org` から個票へのリンクが今までどおり動く
- 切り替えの前から残っていた run と、git 管理外のファイルに、失ったものが無い

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                     |
| --- | -------------------------------------- | ---- | ---- | ------------------------ |
| 1   | 写しの上で手順を試し、設定の差分を作る | PM   | open | 手順は「準備」           |
| 2   | 設定の差分と、本番の日の承認を得る     | PO   | open | 保護された設定を含む     |
| 3   | フォルダを入れ替える                   | PM   | open | 手順は「入れ替え」       |
| 4   | Dev Container を作り直す               | PO   | open | ホストでの操作           |
| 5   | 動きを確かめ、運用の文書を直す         | PM   | open | 手順は「確かめと片付け」 |

書き込みを伴う git は `npx specdojo git --project prj-0001 -- ...` で流す。下のコマンドは読みやすさのため `git` と書く。パスは `/workspaces/specdojo-workspace/` から見た場所で示す。

### 4.1. 準備

本番の前に済ませる。ここまでは今の運用を止めない。

1. scratchpad に `specdojo-specdojo` の clone を作り、remote を外して、下の「入れ替え」を通しで試す。
2. ブランチごとの設定の差分を、feature ブランチに用意する。取り込みは入れ替えのときに行う。

   | 場所                                         | 変えること                                                                                                                                                                                                                              |
   | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | prj-0001 の `.specdojo/specdojo.config.json` | `projects` から `prj-0000` を外す。`external_projects` に、別名 `prj-0000`（`path` は `../specdojo-specdojo`、`project_id` は `prj-0000`）を足す。別名を今の `coordinated_by.project` と同じ名前にするため、`coordinated_by` は変えない |
   | prj-0000 の `.specdojo/specdojo.config.json` | `current_project` を `prj-0000` にする。`projects` から `prj-0001` を外し、`external_projects` に別名 `prj-0001`（`path` は `../specdojo-prj-0001`）を足す。`coordinator.manages` は変えない                                            |
   | prj-0002 の `.specdojo/specdojo.config.json` | `external_projects` の `prj-0001` の `path` を `../specdojo-prj-0001` に変える。`coordinator`（prj-0000）は変えない。prj-0002 の作業のため、prj-0002 の側で起票して行う                                                                 |
   | `cli:.specdojo/specdojo.config.json`         | `external_projects` の `prj-0001` の `path` を `../specdojo-prj-0001` に変える。`source_url` はブランチを指すため変えない                                                                                                               |
   | `.devcontainer/devcontainer.json`            | `specdojo-prj-0001` の `node_modules` と `.opencode/node_modules` の volume を足す。Dev Container を開くフォルダは `specdojo-specdojo` のままにする                                                                                     |
   | `.devcontainer/prepare-workspace-volumes.sh` | `PACKAGE_DIRS` に `specdojo-prj-0001` とその `.opencode` を足す                                                                                                                                                                         |
   | `.devcontainer/specdojo-routine.cron`        | 毎時の `routine run --due` の `cd` の先を `specdojo-prj-0001` にし、ログもそこへ書く。生存時刻のログは、読む側（監視・ダッシュボード）の置き場に合わせる                                                                                |
   | `CLAUDE.md`・`AGENTS.md`・`package.json`     | prj-0000 のブランチでは、読む運用メモと `--project` の例を prj-0000 に合わせる。リリースの skill は prj-0001 の側だけに残す                                                                                                             |

3. `.devcontainer/` は、開くフォルダ（prj-0000 のブランチ）の写しが使われる。3 つのブランチで食い違わないよう、共通の設定は prj-0001 で直し、prj-0000 と prj-0002 へ取り込む向きに決め、運用メモに書く。`specdojo.config.json` だけは、ブランチごとに違うものとして取り込みのときに残す。
4. 統括の側の運用メモを `npx specdojo playbook scaffold` で作る。

### 4.2. 入れ替え

run が無い時間に、続けて行う。

1. 動いている run と予約が無いことを `exec status` で確かめる。`waiting` の run は、先に再開するか片付ける。記録に作業ツリーの絶対パスを持つものがあり、移した後は再開できないおそれがある。
2. 定期実行を止める（`sudo service cron stop`）。
3. `register branch-merge --project prj-0001` で専用ブランチを取り込み、`develop` を GitHub へ送る（送信は承認を得る）。両方の先端の SHA をこの個票に控える。
4. `orchestrator handoff` で引き継ぎを起票する。Claude Code の会話はフォルダごとのため、`specdojo-prj-0001` へは続かない。
5. git 管理外で残すものを控える: `.specdojo/specdojo.local.config.json`、`logs/`、`tmp/orchestrator/`、`docs/ja/projects/prj-0001/execution/` の未追跡のファイル（予約と run の状態）。
6. `prj-0001` の設定の差分を取り込み、commit する。未追跡のファイルは、一時の場所へ移しておく。
7. フォルダを入れ替える。

   ```bash
   cd specdojo-specdojo
   git worktree remove ../worktrees/prj-0000-develop
   git switch project/prj-0000/develop
   git worktree add --relative-paths ../specdojo-prj-0001 project/prj-0001/develop
   git merge --no-ff project/prj-0001/develop
   ```

8. 取り込みの後、prj-0000 の設定の差分を入れて commit する。取り込みで prj-0001 の側の `specdojo.config.json` が入るため、必ずこの順に行う。
9. 控えたものを `specdojo-prj-0001` へ移す。`specdojo.local.config.json` は両方に置く（ニックネームのため）。`specdojo-specdojo` に残った `docs/ja/projects/prj-0001/` の生成物は、中身を見てから消す。
10. `specdojo-prj-0001` で `npm ci` を流す。Dev Container を作り直すまでの間に使う。フォルダを先に作ると `git worktree add` が失敗するため、volume を足した Dev Container の作り直しは、必ずこの後に行う。
11. `cli` と prj-0002 の参照先を直す。

### 4.3. 確かめと片付け

1. `specdojo-prj-0001` と `specdojo-specdojo` のそれぞれで、`git worktree list`・`npx specdojo config show`・`npx specdojo doctor`・`npx specdojo orchestrator brief` を流す。
2. 完了条件を 1 つずつ確かめる。`exec run` は、読むだけの小さな項目で試す。
3. Dev Container を作り直し、`mount` で `specdojo-prj-0001/node_modules` が volume にあることと、cron が `specdojo-prj-0001` で動くことを確かめる。
4. 運用メモ、README、`CLAUDE.md` のフォルダの名前を直す。`cli` の git-branching-standard は「その端末で主に扱う project を本体に置く」としており、統括を本体に置く形はそのままで合う。
5. 起動の仕方を indie に伝える。prj-0001 は `specdojo-prj-0001`、統括は `specdojo-specdojo` で `npm run orch:opus` を流す。
6. 統括は、最初は `coordinator collect` と計画の下書きだけに使う。付与の routine を有効にするかは、別に決める。

### 4.4. 戻し方

`specdojo-prj-0001` を `git worktree remove` で外し、`specdojo-specdojo` を `project/prj-0001/develop` に切り替え、設定の commit を `git revert` で戻す。ブランチと履歴は動かさないため、記録は失われない。外す前に、`specdojo-prj-0001` に未 commit の変更と git 管理外のファイルが無いことを確かめる。

### 4.5. 着手のときに決めること

- prj-0000 のブランチに残る prj-0001 の文書（約 3 万ファイル）の扱い。残すと検索や agent の読み取りに古い写しが混ざる。消すと、共通の設定を取り込むたびに衝突する。最初は残し、困ったら sparse-checkout で見えなくする案を試す。
- prj-0000 でも専用ブランチの同期（`sync`）を有効にするか。

### 4.6. 共通の main ができた後の変更（2026-12-30、PJR-CT5Q）

- 「着手のときに決めること」の、prj-0000 に残る prj-0001 の文書は外す。共通の設定は `main` から取り込むため、外しても取り込みで衝突しない。
- 「入れ替え」の手順 7 の最後の `git merge --no-ff project/prj-0001/develop` は行わず、代わりに `main` を取り込む（最初の 1 回は `--allow-unrelated-histories`）。その後に `docs/ja/projects/prj-0001` を外す。
- 「準備」の `.devcontainer/` などの共通の設定は、prj-0001 ではなく `main` で直して、各 project へ取り込む。

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
