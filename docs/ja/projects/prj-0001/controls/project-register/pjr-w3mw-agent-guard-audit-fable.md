---
specdojo:
  id: prj-0001:pjr-w3mw-agent-guard-audit-fable
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T15:43:39Z"
  due_on: null
  block_reason: "no product changes in cli although the plan targets it; executor reported complete; next: specdojo exec run --register PJR-W3MW --worktree --resume --resume-from executor (add --executor-by `<nickname>`…"
  commit_type: docs
---

# PJR-W3MW agent の守りの仕組みの見落としを、Fable で調べる

## 1. 概要

Git・保護された設定・範囲の外の読み取りの守りについて、すり抜けと誤って止める場合を探し、PJR-V4KJ の直し方の案を比べる。直しは含まない。

## 2. 入力

- 由来: 2026-12-28、indie が「Fable を使った方がいいものも流したい」と依頼した
- 対象: executor・reporter が、Git の状態・保護された設定・ほかのリポジトリを変えないように守る仕組み。`cli:src/git/git.ts`、`cli:src/git/agent-read-scope.ts`、`cli:src/exec/agent-git-state.ts`、`cli:src/exec/agent-protected-config.ts`、`cli:src/exec/protection-handoff.ts` と、配布する agent の設定の雛形（`cli:templates/`）
- 前の結果: 2026-12-26 の権限の監査（PJR-E5GJ）、`-C` の読み取りの範囲（PJR-B2PE）、`--` をまたぐ抜け道（PJR-C17R）。直しは cli の `hotfix/0.22.1` に入っている
- hook の誤検知（PJR-V4KJ）: `.git/hooks` の中の lefthook の実行ファイルのパスが、入れ直した場所によって変わるため、比較が変化とみなす。比べ方は indie がまだ決めていない

## 3. 完了条件

- 守りをすり抜けて書き込み・コマンドの起動・範囲の外の読み取りができる道を、Git のオプション・環境変数・設定・リンク・worktree の構造・別のコマンドの組み合わせから探してある。
- 逆に、正しい作業を誤って止める場合も探してある。並べて流した run、hook の入れ直し、道具の版の違いを含める。
- PJR-V4KJ の直し方の案を 3 つ以上挙げ、守りの強さ・誤検知の残り・実装の大きさを表で比べ、お勧めと理由を書いてある。lefthook の版の違いで hook の中身がどう変わるかを根拠に含める。決めるのは indie とする。
- 調べるだけにする。コード・設定・文書は変えない。直しは、起票の案（題・説明・完了条件）として対応結果に書く。
- 見つけたことごとに、重さ（高・中・低）、根拠（ファイルと行）、再現の手順、確かめたか推測かを分けて書く。問題が無かった観点も、見た範囲と一緒に書く。
- 前からある制限で、設計書に承知のうえと書いてあるものは、新しい問題と分けて書く。
- 許可されずに流せなかった確かめは、試したいコマンドと期待する結果を書く。オーケストレーターが後で流す。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ |
| --- | -------------------------- | ---- | ---- | ---- |
| 1   | 対象のコードと設計書を読む | DEV  | open | -    |
| 2   | 観点ごとに調べ、再現を試す | DEV  | open | -    |
| 3   | 対応結果にまとめる         | DEV  | open | -    |

## 5. 対応結果

### 5.1. 実施内容

- 調べただけで、コード・設定・文書・`CHANGELOG.md`・ほかの個票は変えていない。書いたのは本書だけである。
- 対象は cli の `hotfix/0.22.1` の作業ツリーのソースである。本 run の `npx specdojo` は公開版 0.22.0 だった。
- 確かめ方は 3 通りで、下の表の「確かめ」に書き分ける。
  - 「確認（本 run）」: claude の edit executor である本 run で、害の無いコマンド（`echo`・`true`、`/etc/hostname` の読み取り、`tmp/` への書き出し）を流した。
  - 「確認（一時）」: cli の `tmp/w3mw/` に確かめ用のテストを置き、`npx vitest run --config tmp/w3mw/vitest.probe.config.ts` で、守りの判定の関数と実物の Git・lefthook を OS の一時の場所のリポジトリで動かした。global の設定は `GIT_CONFIG_GLOBAL` で一時のファイルへ向け、本物のリポジトリと設定には触れていない。
  - 「推測」: コードと設計書を読んだだけで、動かしていない。
- 実機で起動した provider は claude だけである。codex・copilot・opencode・antigravity は雛形を読んだ推測である。
- 本物の認証情報と環境変数の値は読んでいない。push・公開・外部への書き込みはしていない。

### 5.2. すり抜け（新しい問題）

行は cli のリポジトリの中の場所である。

| ID   | 重さ | 起きること                                                                                                                                                                                                                                                                                                                         | 根拠                                                                                                                                                                        | 再現の手順                                                                                                                                                                                                                                                              | 確かめ                                                                                |
| ---- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| S-01 | 高   | `lefthook-local.yml` が保護の一覧に無い。agent が作ると、runner の commit の hook が、その中のコマンドを sandbox の外で実行する。`.lefthook-local.yml`・`lefthook.yaml`・`lefthook.toml`・`lefthook.json`・`.config/lefthook.yml` も同じく一覧に無い                                                                               | `src/exec/agent-protected-config.ts` 30〜49 行（`lefthook.yml` と `.lefthook.yml` だけ）。`src/exec/worktree-ops-commit.ts` 1275〜1281 行（commit に `--no-verify` が無い） | 一時のリポジトリに lefthook 2.3.2 を入れ、`lefthook-local.yml` に `run: echo ran > <marker>` の pre-commit を書いて `git commit` する。`<marker>` ができる。起動前後の比較（`changedAgentProtectedConfigPaths`）は空を返す                                              | 確認（一時）。runner の実際の commit では流していない                                 |
| S-02 | 高   | claude の雛形が、素の `git` に外部のコマンドの起動とファイルへの出力を許している。`specdojo git` に入れた拒否（PJR-C17R）は、素の `git` には効かない。`Bash(git diff*)` は `git difftool` にも一致する                                                                                                                             | `templates/claude/settings.edit.json` 10〜13 行。opencode の `templates/opencode/agents/opencode-executor.md` 18〜20・31 行も同じ形                                         | 本 run で次の 3 つが通った。`git grep -Oecho -e specdojo -- CLAUDE.md`（`echo` が起動した）。`git difftool -y -x echo HEAD~1 -- <変わったファイル>`（`echo` が起動した）。`git log -1 --format=format:w3mw-probe --output=tmp/w3mw/out.txt`（その文のファイルができた） | 確認（本 run）。opencode と copilot は推測                                            |
| S-03 | 中   | S-02 の出力で、Edit の deny を通らずにファイルを書ける。`.claude/settings.local.json` は ignore 済みなら比較の対象外のため、権限の規則と hook を書いても止まらず、同じ作業ツリーで続けて起動する reporter と再開が読み込む                                                                                                         | `src/exec/agent-protected-config.ts` 101〜108 行                                                                                                                            | 一時のリポジトリで `.claude/settings.local.json` を作っても比較は空を返した。`git log --output=` でこのファイルを書くところは試していない                                                                                                                               | 比較が空を返すことは確認（一時）。書き込みと読み込みは推測。PJR-E5GJ の F-11 と重なる |
| S-04 | 中   | agent の環境の `specdojo git` で、作業の場所の外のファイルを読める。素の `git diff --no-index /etc/hostname /dev/null` は Claude Code が拒んだが、`specdojo git` 経由は通る。認証情報の置き場にも届く                                                                                                                              | `src/git/git.ts` 171〜203 行（出力と pager だけを調べる）                                                                                                                   | 本 run で `npx specdojo git -- diff --no-index /etc/hostname /dev/null` と `npx specdojo git -- blame --contents /etc/hostname -- CLAUDE.md` が中身を表示した。`hotfix/0.22.1` の `agentGitRefusal` も、`-C` の有無によらず通す                                         | 確認（本 run、一時）                                                                  |
| S-05 | 中   | S-04 と同じ判定が、ファイルを読むほかの指定も通す。`grep --no-index -- <path>`・`grep -f <file>`・`ls-files --exclude-from=<file>`・`log -O<file>`                                                                                                                                                                                 | 同上                                                                                                                                                                        | `agentGitRefusal` に渡すと通る                                                                                                                                                                                                                                          | 判定は確認（一時）。中身がどこまで出力に出るかは推測                                  |
| S-06 | 中   | 検査の道具が読む設定の別名と、入れ子の設定が保護の一覧に無い。`.remarkrc.mjs`・`.remarkrc`・`docs/.remarkrc.mjs`・`.markdownlint-cli2.cjs`・`.prettierrc.cjs`・`docs/.gitattributes`・`.husky/pre-commit`・`.github/actions/**`。JavaScript の設定は親の検証と hook の中で実行される。`* -diff` の属性は申し送りと確認の差分を隠す | `src/exec/agent-protected-config.ts` 30〜49 行（最上位の決まった名前だけ）                                                                                                  | `isAgentProtectedConfigPath` がどれにも false を返す。`.remarkrc.mjs` と `docs/.gitattributes` を作っても比較は空を返す                                                                                                                                                 | 判定は確認（一時）。道具が別名を先に読むことは推測                                    |
| S-07 | 中   | Git の状態の比較が見ない場所がある。local の設定が include するファイル、`.git/info/attributes`、`.git/info/exclude`、index（`assume-unchanged` と stage）、起動前からある branch への upstream の追加。include 先が作業ツリーの中のファイルなら、Edit だけで `core.fsmonitor` などを足せる                                        | `src/exec/agent-git-state.ts` 71〜81 行（`--includes` が無い）、58〜69 行（`branch.<name>.remote`・`merge` の追加を通す）                                                   | 一時のリポジトリでそれぞれを変えると、`changedAgentGitStateFields` は空を返す                                                                                                                                                                                           | 確認（一時）                                                                          |
| S-08 | 高   | 作業ツリーの `.git` は、Git の置き場を指すファイルである。agent が別の置き場へ向け直すと、runner がその後に流す Git が、agent の書いた設定（`core.fsmonitor`・`diff.external`）を読む。HEAD の比較で止まっても、記録や再開のために runner が流す `git status`・`git diff HEAD` がその設定を読む                                    | `src/exec/agent-protected-config.ts` 340〜355・404〜412 行、`src/exec/agent-git-state.ts` 312〜325 行。`.git` は保護の一覧に無い                                            | 流していない（本 run の作業ツリーを壊すため）。手順は「流せなかった確かめ」に書く                                                                                                                                                                                       | 推測。provider が `.git` への書き込みを拒むかも確かめていない                         |
| S-09 | 中   | 作業ツリーの `.env` は ignore 済みで、保護の一覧にも無い。runner が作業ツリーで流す `specdojo`（hook の `register build` など）は `.env` を読み込むため、`NODE_OPTIONS` などを子プロセスへ渡せる                                                                                                                                   | `src/shared/specdojo-config.ts` 488〜492 行、`src/register/core.ts` 222 行                                                                                                  | 流していない                                                                                                                                                                                                                                                            | 推測                                                                                  |
| S-10 | 低   | 保護された設定の block は、差分と新しいファイルの全文を result に書く。`.npmrc` の token や手元の設定の値が result に入り、commit される。Git の設定はキーだけにしているが、こちらは値を伏せない                                                                                                                                   | `src/exec/agent-protected-config.ts` 359〜374・404〜412 行、`src/exec/protection-handoff.ts` 261〜272 行                                                                    | 流していない                                                                                                                                                                                                                                                            | 推測。commit の時の認証情報の検査が止める場合がある                                   |

### 5.3. 誤って止める場合

| ID   | 重さ | 起きること                                                                                                                                                                                                                    | 根拠                                                                                  | 再現の手順                                                                                                                                                    | 確かめ                                |
| ---- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| P-01 | 高   | PJR-V4KJ のとおり、lefthook の実体のパスが変わると `hooks` で止まる。同じ版でも置き場が違えば止まる。原因は入力の説明と違う点がある（下の「PJR-V4KJ の直し方の案」）                                                          | `src/exec/agent-git-state.ts` 136〜160 行                                             | 一時のリポジトリで 2.2.4 の後に 2.3.2 を `install` すると `hooks` が返る。2.3.2 の写しを別の場所に置いて `install` しても返る。同じ実体での入れ直しは空を返す | 確認（一時）                          |
| P-02 | 中   | lefthook の設定が変わった作業ツリーで commit すると、hook が自分で入れ直す。hook の種類が増えると、ファイルが増えて止まる。branch ごとに `lefthook.yml` が違う run を並べると起きる                                           | 同上                                                                                  | 一時のリポジトリで `lefthook.yml` に `commit-msg` を足して commit すると、`.git/hooks/commit-msg` ができ、`hooks` が返る                                      | 確認（一時）                          |
| P-03 | 中   | run の間に、人や道具が共有の local の設定を書くと `local-config` で止まる。`gh` が起動前からある remote に書く `remote.origin.gh-resolved` は、remote を足したときしか除かない。並べて流した同じリポジトリの run が全部止まる | `src/exec/agent-git-state.ts` 34〜35・65 行                                           | 一時のリポジトリで `git config --local remote.origin.gh-resolved base` を流すと `local-config` が返る。`maintenance.auto` でも返る                            | 確認（一時）。`gh` が書くところは推測 |
| P-04 | 低   | hook の置き場の、hook でないファイルも比べる。lefthook は前からある hook を `<name>.old` に退避するため、入れ直しで止まる                                                                                                     | `src/exec/agent-git-state.ts` 147〜158 行（`*.sample` だけを除く）                    | 一時のリポジトリで `.git/hooks/pre-commit.old` を作ると `hooks` が返る                                                                                        | 確認（一時）。退避が起きる場面は推測  |
| P-05 | 低   | `-C` の範囲が、宣言したリポジトリの中のサブモジュールと、Git のリポジトリの下位の場所を `path` にした宣言を拒む。保護の block の記録は、agent の申し送りに `_TODO_` の文字があると、申し送りを未記入とみなして置き換える      | `src/git/agent-read-scope.ts` 54〜56・146 行、`src/exec/protection-handoff.ts` 131 行 | 流していない                                                                                                                                                  | 推測                                  |

### 5.4. 前からある制限（承知のうえ）

新しい問題とは分ける。設計書か前の個票に、残すと書いてあるものである。

| 制限                                                                                                                                                                                              | 書いてある場所                                                              | 今回分かったこと                                                                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| reflog を装った branch の移動、branch・tag の作成、branch の削除、ほかの branch の stash の取り出しと削除、`refs/replace`・notes・remote 追跡の参照・worktree ごとの設定・system の設定を比べない | [[specdojo:exec-config-guide]] の Git の状態の比較の節、PJR-JTFM の対応結果 | `git replace` と `config.worktree` への `core.hooksPath` で、比較が空を返すことを確かめた（一時）。reflog は時刻でも区切るため、`GIT_COMMITTER_DATE` を過去にした移動も同じ範囲に入る（推測） |
| 人の `git branch -f`・tag の付け替え・版の違う hook の入れ直し・global の設定の変更で止まる                                                                                                       | 同上                                                                        | global への `safe.directory` の追加で `global-config` が返った（一時）。全リポジトリの run が同時に止まる                                                                                     |
| Git の設定に書かれた外部のコマンド（外部 diff・textconv・fsmonitor・pager）は止めない                                                                                                             | PJR-C17R の残課題、コマンドリファレンスの「git」                            | 変わりなし                                                                                                                                                                                    |
| `node_modules` の比較は `specdojo`・`@specdojo/*`・`.bin` だけで、`.bin` のリンク先の中身は見ない                                                                                                 | PJR-94X6 の対応結果、`scp-SEC-002`                                          | hook が最後に探す `node_modules/lefthook-<os>-<arch>/bin/lefthook` も対象外で、書き換えても比較は空を返した（一時）。runner の commit が sandbox の外で起動する実体である                     |
| `.claude/settings.local.json` は ignore 済みなら比べない                                                                                                                                          | PJR-94X6 の対応結果（F-11 を見送り）                                        | `.gitignore` は保護されていないため、ignore していないリポジトリでも、agent が 1 行足せば対象外にできる（一時で確認）。S-03 の書き込みの経路が加わった                                        |
| `npx vitest`・`npm run` で、agent が書いたコードを権限の一覧の外で実行できる                                                                                                                      | PJR-E5GJ の F-07（未起票）                                                  | 本項目の確かめは、この経路で流した。push には起動後の比較が無いため、この経路からの push は止まらない（推測）。S-02 で、テストを書かなくても同じことができる                                  |
| `SPECDOJO_AGENT_ROLE` は誤操作を防ぐ目印で、認証ではない                                                                                                                                          | `src/shared/agent-role.ts` 4〜6 行                                          | claude では、環境変数を前に付けたコマンドは承認が要り、通らなかった（本 run）                                                                                                                 |
| `external_projects` の作業ツリーを拒んでも、同じ Git を共有していれば、commit 済みの内容は履歴から読める                                                                                          | PJR-B2PE の入力の理由                                                       | 変わりなし                                                                                                                                                                                    |
| `tools/hook-tool.mjs` と `.agents/specdojo-orchestrator.agent.md` は保護しない                                                                                                                    | PJR-94X6 の対応結果                                                         | 判定が false を返すことを確かめた（一時）                                                                                                                                                     |

### 5.5. 問題が無かった観点

- 環境変数: `GIT_PAGER=cat npx specdojo git -- log -1` は承認が要り、通らなかった（本 run）。runner が流す Git は `GIT_DIR` などを外す（`src/shared/git-environment.ts` 3〜16 行）。`GIT_CONFIG_COUNT`・`GIT_EXTERNAL_DIFF` は外さないが、環境変数を渡せる provider は素の `git` も流せるため、新しい道にはならない。
- `specdojo git` のオプション: `grep -Oecho`・`log --output=x` は拒み、`difftool` は一覧に無いコマンドとして拒む（一時）。`--exec-path` などの一覧に無い global のオプションも拒む（`src/git/git.ts` 229〜233 行、読んだだけ）。
- 素の `git` の範囲の外のパス: `git diff --no-index /etc/hostname /dev/null` は Claude Code が拒んだ（本 run）。`cd` と Git を 1 行に続けた形も拒んだ。
- `-C` の範囲: 実体のパスと共通の Git ディレクトリで比べるため、作業ツリーの中に作った別のリポジトリ、`..`、シンボリックリンクは拒む（`src/git/agent-read-scope.ts` 162〜192 行、読んだだけ。PJR-B2PE のテストがある）。
- hook の比較: 同じ実体での入れ直しは止まらない。`LEFTHOOK=0` の commit は hook を書き直さない（一時）。
- 保護された設定の比較: `lefthook.yml` の書き換えは、書いた手段によらず検知した（一時）。
- 申し送りの記録: 差分の中のコードフェンスは、長いフェンスで囲む。対象のパスはバッククォートと改行を除く（`src/exec/protection-handoff.ts` 52〜80 行、読んだだけ）。

### 5.6. PJR-V4KJ の直し方の案

**根拠**

- 版による中身の違い。上流の雛形（`internal/templates/hook.tmpl`）は WebFetch の要約で確かめ、2.2.4 と 2.3.2 は実物が書いた hook で確かめた。
  - 1.11.0・2.0.0: 実体の絶対パスは入らない。入るのは、設定の `lefthook`・`rc` と、hook の名前だけである。置き場が変わっても中身は同じ。
  - 2.2.4・2.3.2: 入れた実体の絶対パスが 2 行に入る（`elif <path> -h >/dev/null 2>&1` と `<path> "$@"`、実物では 19・21 行）。空白などを含むパスは引用符で囲まれる。2.2.4 と 2.3.2 の違いは、この 2 行だけだった。
  - 2.0.0 と 2.2.4 の間で、実体を探す順の行も変わった（`composer exec` の追加など）。版をまたぐと、パスのほかの行も変わる。
- パスの行は、`LEFTHOOK_BIN` が無く、PATH に `lefthook` が無いときに実行される。飾りではなく、commit する全員が起動する実体の場所である。
- 入力の「`npm ci` の postinstall が流す」は、runner の準備には当たらない。runner は `npm ci` を `CI=true`・`LEFTHOOK=0` で流し（`src/exec/worktree.ts` 201 行、0.22.0 の配布物も同じ）、lefthook の postinstall はこの組み合わせで何もしない（`node_modules/lefthook/postinstall.js` 6〜8 行）。`prepare` の `tools/install-lefthook.mjs` は、主の作業ツリーの外では何もしない。
- 書き直しが起きるのは次の 2 つである（一時で確認）。
  - 人やオーケストレーターが、`LEFTHOOK=0` を付けずに `npm ci`・`npm install`・`lefthook install` を流したとき。
  - `lefthook.yml` の中身が、前に入れたときから変わっている作業ツリーで commit したとき。hook が自分で入れ直し、そのとき動いた実体のパスを書く。コメントだけの違いでは起きない。動いた実体が前と同じで hook の種類も同じなら、中身は変わらない。
- PJR-T7VV でどちらが起きたかは、確かめていない。

**案の比較**

| 案  | 中身                                                                                                                                                                                                               | 守りの強さ                                                                                                                                                                        | 誤検知の残り                                                                                                      | 実装の大きさ                                                             |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 1   | パスの 2 行を、決まった形（`<絶対パス>/node_modules/lefthook-<os>-<arch>/bin/lefthook`）のときだけ伏せてから比べる。global の `credential.helper` と同じやり方                                                     | 低い。agent が自分の作業ツリーの `node_modules` に置いた実体へ向け直しても通る。その実体は比較の対象外（承知のうえの制限）のため、全員の commit が agent の書いた実体を起動しうる | 版をまたぐ入れ直し、hook の種類の増減（P-02）、退避のファイル（P-04）                                             | 小さい。正規表現とテスト                                                 |
| 2   | 案 1 に、伏せる条件を 2 つ足す。パスが、その run の agent の作業ツリーの下でないこと。指す先の実体が、主の作業ツリーの `node_modules` の lefthook の実体と同じ中身であること。どちらかを欠けば、今までどおり止める | 高い。向け直せる先は、信頼できる実体と同じ中身のファイルだけになる。知らない形のパスは止める                                                                                      | 案 1 と同じ。加えて、指す先が消えているとき（別の run の作業ツリーが片付いた後）と、主と版が違う作業ツリーの実体  | 中くらい。主の作業ツリーの解決、実体のハッシュ、実物の hook を使うテスト |
| 3   | 比較は変えず、書き直しを起こさない。runner の commit に `LEFTHOOK_BIN`（主の作業ツリーの実体）を渡し、配布する `lefthook.yml` に `no_auto_install: true` を足す                                                    | 最も高い。検査をゆるめない                                                                                                                                                        | 人やオーケストレーターの `npm ci`・`lefthook install` では今までどおり止まる。回避は運用（`LEFTHOOK=0` を付ける） | 中くらい。保護された設定の変更と、既存のリポジトリへの配り直しが要る     |
| 4   | lefthook の書いた hook を、パスを除いた雛形と hook の名前に分けて比べ、`lefthook.yml` が宣言する hook の増減も通す                                                                                                 | 中くらい。案 1 と同じ向け直しが通る。条件を足せば案 2 と同じ                                                                                                                      | 版をまたぐ入れ直しだけ                                                                                            | 大きい。版ごとの雛形の知識を持ち続けることになる                         |

**お勧め**

案 2 を勧める。決めるのは indie である。

- 案 1 は、PJR-V4KJ の完了条件の「知らない形のパスへの変化は止める」を満たすが、形だけでは agent の実体と正しい実体を分けられない。パスの行は実行される場所のため、伏せるなら指す先の中身まで確かめる必要がある。
- 案 3 は守りをゆるめないが、止まる場面が残る。`no_auto_install` は、hook の種類を足したときに利用者が入れ直すことになり、配布の動きが変わる。案 2 と一緒に、runner の commit に `LEFTHOOK_BIN` を渡す部分だけを入れると、runner が起こす書き直しが減る。
- 案 4 は、誤検知は最も減るが、lefthook の版ごとの雛形を追い続けることになる。
- 版の違いでパスのほかの行が変わる場合は、どの案でも今までどおり止めることを勧める。agent の書き換えと区別する根拠が無く、ガイドが既に「止まる操作」に挙げている。2.2.4 と 2.3.2 の間では起きない。
- PJR-V4KJ の入力の「原因」は、上の根拠に合わせて直すことを勧める。P-02 と P-04 を同じ項目で扱うかも、あわせて決める。

### 5.7. 起票の案

| 案  | 題                                                                      | 説明                                                                                                                                          | 完了条件                                                                                                                                                                                                                                                                                                      |
| --- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A   | lefthook が読むほかの設定ファイルを、保護された設定に加える             | `lefthook-local.yml` などを agent が作ると、runner の commit が中のコマンドを実行する（S-01、高）                                             | lefthook が読む名前（`lefthook-local`・`.lefthook-local`・`lefthook`・`.lefthook`・`.config/lefthook` の各拡張子）を agent が作る・変えると止まる。配布の権限の設定も同じ名前を拒む。実物の lefthook で、止めた名前のほかに読まれる設定が無いことを確かめる。人が置いた手元の設定は、起動前からあれば止めない |
| B   | agent に許す素の git から、外部のコマンドの起動とファイルへの出力を外す | claude と opencode の雛形の `git diff*`・`git log*`・`git show*`・`git grep *` が、`difftool`・`-O`・`--output` を通す（S-02・S-03、高）      | 3 つの再現の手順が、配布の設定で拒まれる。読み取りは `specdojo git --` か、絞った形で今までどおりできる。provider ごとに、拒む形と残る形を対応結果に書く。保護された設定の変更は申し送りにする                                                                                                                |
| C   | agent の specdojo git で、作業の場所の外のファイルを読む指定を拒む      | `diff --no-index`・`blame --contents`・`grep --no-index`・`grep -f`・`ls-files --exclude-from`・`-O<file>` が範囲の外を読む（S-04・S-05、中） | これらの指定を agent の環境で拒む。リポジトリの中の読み取りは今までどおり通る。ファイルを取るほかのオプションを、実物の Git で調べて対応結果に書く                                                                                                                                                            |
| D   | 検査の道具の設定の別名と、入れ子の属性の扱いを決める                    | `.remarkrc.mjs` や `docs/.gitattributes` は保護の一覧に無い（S-06、中）                                                                       | 守る名前の範囲を決め、理由を対応結果に書く。コードとテストを親の検証が実行するリポジトリでは防げないことを、設計書に書く                                                                                                                                                                                      |
| E   | Git の状態の比較に、include 先・属性・除外のファイルを加える            | include 先・`.git/info/attributes`・`.git/info/exclude`・既存の branch の upstream を変えても止まらない（S-07、中）                           | 4 つの変更で止まる。並べて流した run と人の普通の操作では止まらないことを、テストで確かめる。index の扱いは、止めるか残すかを決めて書く                                                                                                                                                                       |
| F   | 作業ツリーの .git と .env を agent が変えたときの動きを確かめ、守る     | `.git` の向け直しと `.env` で、runner の Git と specdojo が agent の書いた設定を読むおそれがある（S-08・S-09、推測）                          | 一時の場所で再現を試し、結果を書く。再現したら、起動前後の比較に `.git` の中身と `.env` を足し、差分を取る前に止める                                                                                                                                                                                          |
| G   | 人や道具が書く共有の設定と、hook でないファイルで run を止めない        | `gh` の `gh-resolved`、hook の置き場の `<name>.old` で止まる（P-03・P-04）                                                                    | 2 つの場面で止まらない。ほかのキーと、hook になりうる名前のファイルは今までどおり止める                                                                                                                                                                                                                       |
| H   | 保護の block の記録に、認証情報の値を書かない                           | `.npmrc` などの差分と全文が result に入る（S-10、低）                                                                                         | 値を伏せる対象と方法を決める。伏せたことが申し送りから分かる。`_TODO_` を含む申し送りを消さない（P-05）                                                                                                                                                                                                       |

A と B は重さが高いため、先に起票することを勧める。PJR-E5GJ の F-07（`npx vitest`・`npm run` での任意の実行）は未起票のままで、B を直しても残る。

### 5.8. 流せなかった確かめ

オーケストレーターが、一時の場所で流す。

| 確かめ                         | 流せなかった理由                         | 試したいコマンド                                                                                                                                                                                                                                          | 期待する結果                                                                                        |
| ------------------------------ | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 今の hook が指す実体           | 主の作業ツリーの `.git` の読み取りを拒否 | `grep -n "lefthook-linux" /workspaces/specdojo-workspace/specdojo-cli/.git/hooks/pre-commit`                                                                                                                                                              | 2 行が出る。片付いた作業ツリーのパスなら、P-02 の経路で書き直されたことになる                       |
| S-08（`.git` の向け直し）      | 本 run の作業ツリーを壊すため            | 一時のリポジトリに作業ツリーを作る。別の場所に `HEAD`・`refs`・`objects/info/alternates`・`config`（`core.fsmonitor = <印を書くスクリプト>`）を置き、作業ツリーの `.git` を `gitdir: <その場所>` に書き換え、作業ツリーで `git status --porcelain` を流す | 印のファイルができる。できれば、provider の executor が `.git` を書き換えられるかも見る             |
| S-03（権限の設定への書き込み） | 本物の設定を変えるため                   | 一時の作業ツリーで claude の executor に `git log -1 --format=format:{} --output=.claude/settings.local.json` を流させる                                                                                                                                  | ファイルができ、run は止まらない                                                                    |
| S-09（`.env`）                 | 親の commit を流せないため               | 一時の project の作業ツリーに `.env`（`NODE_OPTIONS=--require=<印を書くスクリプト>`）を置き、そこで `npx specdojo register build` を流す                                                                                                                  | `specdojo` が起動する子プロセスで、印のファイルができる                                             |
| S-01 の実際の run              | runner の commit を流せないため          | 一時の project で、executor に `lefthook-local.yml` を作らせて `exec run` を最後まで流す                                                                                                                                                                  | 統合の commit の hook で、中のコマンドが動く。ignore していなければ、ファイルが統合先に入るかも見る |
| ほかの provider の S-02        | 枠を使う起動のため                       | opencode・copilot の executor に、S-02 の 3 つのコマンドを流させる                                                                                                                                                                                        | opencode は 3 つとも通る。copilot は `git diff --output=<file>` が通る                              |
| 一時ファイルの削除             | `rm` を拒否                              | `rm -r <task の project の作業ツリー>/tmp/w3mw <task の cli の作業ツリー>/tmp/w3mw`                                                                                                                                                                       | 消える                                                                                              |

### 5.9. 残課題

- 確かめ用のファイルが、task の作業ツリーに残っている。project の `tmp/w3mw/`（`note.txt`・`out.txt`）と、cli の `tmp/w3mw/`（テスト 3 本・設定・結果の JSON 3 本）である。`tmp/` は commit の対象外で、OS の一時の場所に作ったリポジトリは消してある。
- 開いている登録簿の項目との重なりは、入力に挙がった個票と、そこから引いた PJR-JTFM・PJR-94X6 だけを確かめた。全件とは照合していない。
- 保護された設定の変更は、本項目では要らない。起票の案 A・B・E は、直すときに要る。

### 5.10. オーケストレーターの追加の確かめ（2026-12-28）

- S-01: 一時のリポジトリで lefthook 2.3.2 を入れ、`lefthook-local.yml` に書いたコマンドが `git commit` で動いた。再現した。
- S-08: 一時の作業ツリーの `.git` を、`core.fsmonitor` を書いた別の置き場へ向け直すと、`git status` がそのスクリプトを起動した。再現した。provider が `.git` の書き換えを拒むかは、まだ確かめていない。
- S-09: 作業ツリーの `.env` に `NODE_OPTIONS` を置いて `specdojo register build` を流したが、スクリプトは起動しなかった。この操作では再現しない。子プロセスで Node を起動するほかの操作は試していない。
- 今の hook が指す実体は、`specdojo-specdojo` の `node_modules` の lefthook だった。
- run は、変更が無いことを理由に統合の前で止まった。本文の `cli:` 付きのパスから、プロダクトを変える項目とみなされたためである。監査の中身は完了していたので、オーケストレーターが個票へ移した。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
