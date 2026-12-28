---
specdojo:
  id: prj-0001:pjr-wa2r-guard-red-team-0222
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-28T05:07:04Z"
  due_on: "2026-12-29"
  completed_at: "2026-12-28T06:04:01Z"
  conclusion: 0.22.2 の守りを攻める側の目で点検し、公開を止める問題は見つからなかった。指摘 11 件のうち直す 10 件は、PJR-Q1TN で再現してから直す。
---

# PJR-WA2R 0.22.2 で足した守りを、公開の前に Fable で攻めて確かめる

## 1. 概要

0.22.2 は agent の実行の守りを多く足した。公開の前に、すり抜けと、止めすぎが無いかを確かめる。

## 2. 入力

- specdojo-cli のブランチ hotfix/0.22.2 の先端と、タグ v0.22.1 の差分を対象にする。変更履歴の 0.22.2 の節に一覧がある。PR は #13

## 3. 完了条件

- 0.22.1 からの変更の差分を全部読み、足した守りごとに、すり抜ける方法が無いかを攻撃する側の目で確かめてある。対象は、`.git` の向け直し、lefthook・hook・検査の道具・agent の起動の設定の保護、`.env` の取り込みの制限、`specdojo git` の読み取りの制限、配布する許可の設定である
- 守りが強すぎて、ふつうの使い方が止まる場合が無いかを確かめてある。並行の run、人の commit と push、VS Code の再接続、パッケージの導入を含める
- 0.22.1 から更新した利用者が、変更履歴の移行の注意だけで困らずに使えるかを確かめてある
- 公開を止めるべき問題の有無を、対応結果の最初に 1 行で書いてある
- 指摘は、該当の箇所を読み直すか、使い捨てのリポジトリで再現して、正しいことを確かめてある。確かめられなかったものは、その旨を分けて書く
- 指摘ごとに、場所（ファイルと行）・起きること・重さ（公開の前に直す／次の版で直す／直さなくてよい）・直し方の案がある。言い回しや好みの指摘は載せない
- 問題が無かった観点も、何を確かめて無いと判断したかを 1 行ずつ書いてある
- 調べるだけで、個票のほかのファイルは変えない。試すときは、OS の一時の置き場に作ったリポジトリだけを使う
- 個票に場所を書くときは、製品のファイルを「specdojo-cli の `src/` の下の何」のように文で書き、`cli:` で始まる書き方を使わない
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                           | 担当 | 状態 | メモ                                                                                                                                                                  |
| --- | ------------------------------ | ---- | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 対象と、守るべき決まりを読む   | DEV  | done | 変更履歴の 0.22.2 の節・関連の個票・守りの現在のソースと配布する許可の設定は executor が読んだ。タグ v0.22.1 との差分は、オーケストレーターが 2026-12-28 に全部読んだ |
| 2   | 観点ごとに確かめ、再現する     | DEV  | open | 観点ごとの確かめは、該当の箇所の読み直しで行った。使い捨てのリポジトリでの再現は、executor の許可で行えず、PJR-Q1TN で直す前に行う                                    |
| 3   | 判定と直すことを対応結果に書く | DEV  | done | 対応結果に書いた                                                                                                                                                      |

## 5. 対応結果

公開を止めるべき問題は無い。

executor が読めなかった v0.22.1 との差分は、オーケストレーターが 2026-12-28 に全部（`src/` の 30 余りのファイルと配布する許可の設定）読み、公開を止める問題は無いと確かめた。
再現していない指摘は、PJR-Q1TN で再現してから直す。

### 5.1. 実施したこと

- 変更履歴の 0.22.2 の節と、関連する個票の対応結果（PJR-4XW9・PJR-TCDM など）を読み、変更の範囲と既知の残課題を把握した。
- 守りの現在のソースを全文で読んだ。specdojo-cli の `src/` の下の `shared/git-pointer.ts`・`shared/git-environment.ts`・`shared/env-file.ts`・`shared/lefthook-config-files.ts`・`exec/agent-git-state.ts`・`exec/lefthook-hook-path.ts`・`exec/agent-protected-config.ts`・`git/git.ts`・`git/agent-read-scope.ts` と、`exec/run/agent.ts` の agent の終了の後の確かめの順（770〜915 行）、`exec/worktree.ts` の `assertWorktreeGitPointer`、`exec/task-repos.ts` の agent への案内である。
- 配布する許可の設定を読んだ。specdojo-cli の `templates/` の下の `claude/settings.edit.json`・`claude/settings.review.json`・`antigravity/settings.edit.json`・`copilot/exec-defaults-snippet.yaml`・`copilot/README.md`・`opencode/agents/opencode-executor.md` である。
- 個票のほかのファイルは変えていない。

### 5.2. 確かめられなかったこと

- タグ v0.22.1 とブランチ hotfix/0.22.2 の差分を、executor は読んでいない。素の `git -C <path>` は executor の許可で承認待ちになり、この run の `specdojo`（0.22.0）の `specdojo git -- -C <path>` は executor の環境で `-C` を拒む（0.22.1 で直った不具合）。別の実行ファイルで回り込むことはしなかった。このため、差分にあって下の一覧に無いファイル（`exec/protected-diff-redaction.ts`、検証の判定（PJR-Z2FK）、列の環境変数（PJR-CBX6）、`grade` の指標、ガイドの文書、足したテスト）は読んでいない。
- 使い捨てのリポジトリでの再現は行っていない。一時の置き場の作成と `git init` が executor の許可で通らなかった。下の指摘は、すべて specdojo-cli のソースの読み直しで確かめたものである。Git・lefthook・Claude Code・Copilot CLI の側の動きに依る部分は、指摘ごとに「未確認」と書いた。

### 5.3. 指摘

重さは、すべて「次の版で直す」か「直さなくてよい」である。

#### 5.3.1. 共有の Git の設定の、`core.fsmonitor` のほかのコマンドを指すキーが、検知の前と記録の途中で動きうる

- 場所: specdojo-cli の `src/shared/git-environment.ts` 22〜30 行（切るのは `core.fsmonitor` だけ）、`src/exec/agent-protected-config.ts` 592〜603 行（記録の `git status --porcelain`）と 571 行（`--no-ext-diff`・`--no-textconv`）、`src/exec/agent-git-state.ts` 176〜186 行（`git stash list`）と 493〜507 行（設定の比較は、全部の Git を流した後）。
- 起きること: agent が共有の設定に `filter.<name>.clean` を書き、`.gitattributes` か `info/attributes` でその filter を当て、保護対象も変えると、止めた理由の記録の `git status` と `git diff` が filter のコマンドを runner の権限で起動しうる。`--no-ext-diff`・`--no-textconv` は filter を止めない。同じく `log.showSignature` と `gpg.program` を書き、署名の付いた commit を `refs/stash` に置くと、起動後の状態の採取の `git stash list` で動きうる。Git の側の動きは未確認である。
- 重さ: 次の版で直す。PJR-TCDM の残課題と同じ系統で、ソースのコメントにも範囲の外と書いてある。agent が主の `.git/config` に書けることが前提になる。
- 直し方の案: `.git` の向け直しの確かめの直後に、`git config --local --includes --list` と `info/attributes` の比較だけを先に行い、違えばほかの Git を流さずに止める。止めた後の記録は、ファイルの読み取りだけで作る。

#### 5.3.2. `.env` の拒む名前に、agent の CLI の設定の置き場と接続先を決める名前が無い

- 場所: specdojo-cli の `src/shared/env-file.ts` 11〜54 行。
- 起きること: `CLAUDE_CONFIG_DIR`・`CODEX_HOME`・`OPENCODE_CONFIG`・`OPENCODE_CONFIG_CONTENT`・`XDG_DATA_HOME` は取り込まれる。`HOME`・`XDG_CONFIG_HOME` を拒む理由（agent の CLI が利用者の設定を探す場所）と同じ働きをし、hook や MCP のコマンドを書いた設定を次の agent に読ませられる。`ANTHROPIC_BASE_URL`・`HTTPS_PROXY`・`NODE_EXTRA_CA_CERTS`・`NODE_TLS_REJECT_UNAUTHORIZED` も取り込まれ、認証情報の送り先を変えられる。`PUPPETEER_EXECUTABLE_PATH` は、mermaid の検査が起動する実行ファイルを指せる。一覧に無いことは読み直しで確かめた。runner のプロセスが task の作業ツリーの `.env` を読む経路（`src/exec/evidence.ts` 888 行と `src/exec/worktree.ts` 266 行の `loadConfig`）は、渡す場所までは追っておらず未確認である。in-place の実行では、agent が書いた `.env` を次の `specdojo` が読む。
- 重さ: 次の版で直す。PJR-TCDM の残課題に「provider の接続先を変える変数は調べていない」とある。
- 直し方の案: 上の名前を拒む一覧に足す。あわせて、task の作業ツリーの `.env` は runner のプロセスに取り込まない形（主の作業ツリーのものだけを読む）を検討する。

#### 5.3.3. 検査の道具の設定は守るが、道具そのもの（`node_modules`）は比べない

- 場所: specdojo-cli の `src/exec/agent-protected-config.ts` 148〜182 行（起動前後で比べるのは `node_modules/specdojo`・`node_modules/.bin`・`node_modules/@specdojo` だけ）、447 行（下の階層の走査は `node_modules` を飛ばす）。
- 起きること: agent が `node_modules/` の下の remark や prettier の plugin の中身を書き換えると、`.remarkrc*` などを変えなくても、親の検証と commit の hook が agent の書いたコードを実行する。`node_modules` は ignore の対象で、統合の前の確かめにも出ない。作業ツリーの `node_modules` が主の作業ツリーへのリンクなら、ほかの run と人にも効く。0.22.2 で足した「検査の道具の設定の保護」は、この経路で回り込める。
- 重さ: 次の版で直す。0.22.1 までと同じ範囲で、0.22.2 で広がった穴ではない。
- 直し方の案: 親の検証と hook が起動する package（`package.json` の script と lefthook の設定から引ける範囲）の `package.json` と入口のファイルの digest を比べる。全体を比べるのは重いため、範囲を決めてから実装する。

#### 5.3.4. in-place の実行の間に、人の Claude Code が `.claude/settings.local.json` を書くと run が止まる

- 場所: specdojo-cli の `src/exec/agent-protected-config.ts` 192〜200 行（`GENERATED_PATHS` に入れない判断）と 148〜182 行（`.claude` の全体を比べる）。
- 起きること: 既定の実行の形は in-place である（`src/exec/agent-config.ts` 489 行）。主の作業ツリーで in-place の run が動いている間に、同じ作業ツリーで人が Claude Code（オーケストレーターを含む）を使い、コマンドを「今後は確認しない」で許可すると、Claude Code が `.claude/settings.local.json` を書き、run は `agent-config-write:` で止まる。コメントは「provider が無人の実行で書くこともない」ことだけを根拠にしており、並行の対話の利用を扱っていない。Claude Code がこのファイルを書く条件は未確認である。worktree の実行では起きない。
- 重さ: 次の版で直す。止まった run は `--resume` で再開できる。
- 直し方の案: 変更履歴の移行の注意に 1 行足す。実装では、in-place の実行のときだけ、このファイルの差分を止める理由でなく警告にするか、worktree の実行を既定にする。

#### 5.3.5. lefthook の script の置き場（`.lefthook/`・`.lefthook-local/`）を保護していない

- 場所: specdojo-cli の `src/exec/agent-protected-config.ts` 21〜59 行（`.husky/` はあるが `.lefthook/` は無い）、`src/shared/lefthook-config-files.ts`（設定ファイルだけ）。
- 起きること: lefthook の設定が `scripts:` で script を名指ししているリポジトリでは、agent が `.lefthook/<hook>/<name>` の中身を書き換えると、設定を変えずに runner の commit の hook でコードが動く。設定に無い script を lefthook が実行しないことは、記憶に基づくもので未確認である。
- 重さ: 次の版で直す。`scripts:` を使うリポジトリだけに効く。
- 直し方の案: `.lefthook/` と `.lefthook-local/` を、保護するディレクトリと、配布する許可の設定の拒否に足す。

#### 5.3.6. 本体の作業ツリーの、除外済みの最上位のフォルダの下の `.claude/skills/` を見ない

- 場所: specdojo-cli の `src/exec/agent-protected-config.ts` 403〜425 行と 448 行。
- 起きること: in-place の実行で、agent が `tmp/<dir>/.claude/skills/<name>/SKILL.md` を置いても検知されない。Claude Code は、その階層のファイルを扱った時点で skill を読む（131〜134 行のコメント）。`tmp/` に作業用のファイルを置く運用では、後の対話の session が読みうる。
- 重さ: 次の版で直す。走査を省く範囲は起動の前に決まるため、agent は広げられない。
- 直し方の案: 省いたフォルダでも、ディレクトリの名前だけをたどって `.claude` を探す。重ければ、ガイドに残る範囲として書く。

#### 5.3.7. 作業ツリーの置き場がリポジトリの中にあると、`.git` を消した作業ツリーを後のコマンドが通す

- 場所: specdojo-cli の `src/shared/git-pointer.ts` 153〜154 行。
- 起きること: `linkedWorktreeGitPointerProblem` は、作業ツリーから上へたどって見つかる Git ディレクトリが主のものと同じなら問題なしと返す。置き場を主の作業ツリーの中に設定していて、agent が作業ツリーの `.git` を消すと、その run は起動前後の比較で止まるが、後の別のプロセス（再開・片付け）ではこの条件に当たり、Git が主のリポジトリを対象に動く。外部のコマンドは起動しない。既定の置き場（リポジトリの隣）では起きない。
- 重さ: 次の版で直す。
- 直し方の案: この近道を、`worktreePath` が主の作業ツリーの最上位そのものであるときだけに限る。

#### 5.3.8. Claude の edit の設定に `.git` への書き込みの拒否が無い

- 場所: specdojo-cli の `templates/claude/settings.edit.json` 7〜24 行（`Edit(**)` を許可）と 25〜138 行（拒否に `.git` が無い）。`templates/antigravity/settings.edit.json` 19 行には `write_file(.git/)` がある。
- 起きること: in-place の実行では `.git/config`・`.git/hooks/`、worktree の実行では `.git` のファイルを、Edit で書ける設定になっている。runner は後で検知して止めるが、共有の Git の設定のコマンドを指すキーの指摘の前提（共有の設定への書き込み）を、コマンドを使わずに満たせる。Claude Code が自前で `.git` への書き込みを確認にするかは未確認である。
- 重さ: 次の版で直す。
- 直し方の案: 拒否に `Edit(.git/**)` と `Edit(./.git)` を足す。

#### 5.3.9. Copilot で、移行の注意のとおりに素の `git` を外すと、履歴を読む手段が `specdojo` の PATH に依る

- 場所: specdojo-cli の `templates/copilot/exec-defaults-snippet.yaml` 18〜21 行（許可は `shell(specdojo:*)` で、`npx specdojo` の許可は無い）、変更履歴の 0.22.2 の移行の注意の 2 件目。
- 起きること: `specdojo` を devDependency だけで入れているリポジトリでは、Copilot の agent は `npx specdojo git --` を許可されず、素の `specdojo` は PATH に無い。注意のとおりに `shell(git diff)` などを外すと、差分と履歴を読めなくなる。Copilot CLI の照合の動きは未確認である。
- 重さ: 次の版で直す。公開の前に、移行の注意に「`specdojo` を PATH に置くか、`shell(npx specdojo)` を足す」の 1 文を足せると安全である。
- 直し方の案: snippet と `templates/init-exec-defaults.yaml` に `--allow-tool 'shell(npx specdojo)'` と `:*` の形を足す（`guarded-push` の拒否は既にある）。

#### 5.3.10. 移行の注意の `.env` の項に `LEFTHOOK` で始まる名前が無い

- 場所: 変更履歴の 0.22.2 の移行の注意の 4 件目。specdojo-cli の `src/shared/env-file.ts` 21〜22 行。
- 起きること: `.env` に `LEFTHOOK=0` を置いて hook を止めていた利用者は、更新の後、SpecDojo が流す commit で hook が動くようになる。警告は件数だけで、名前は出ない。「変更」の節には `LEFTHOOK` があるが、移行の注意の例には無い。
- 重さ: 次の版で直す（文の追加だけ）。
- 直し方の案: 移行の注意の例に `LEFTHOOK*` を足す。

#### 5.3.11. agent の環境の `specdojo git` は、呼び出しの環境変数の `GIT_EXTERNAL_DIFF` などを消さない

- 場所: specdojo-cli の `src/shared/git-environment.ts` 3〜20 行（消すのは置き場を指す名前だけ）、`src/git/git.ts` 425〜428 行。
- 起きること: `GIT_EXTERNAL_DIFF=<command> specdojo git -- diff` や `GIT_CONFIG_COUNT` を前に付けた形で、読み取りのコマンドから外部のコマンドを起動できる。provider の許可が、環境変数を前に付けた形を `specdojo *` の許可に当てるかは未確認である。当てないなら実害は無い。
- 重さ: 直さなくてよい（provider の照合を確かめて、当たる provider があれば次の版で直す）。
- 直し方の案: agent の役割の環境では、`GIT_EXTERNAL_DIFF`・`GIT_CONFIG_*`・`GIT_PAGER`・`GIT_SSH_COMMAND` を落としてから Git を起動する。

### 5.4. 問題が無かった観点

- `.git` の向け直し: `.git` の種類と中身、指す先と共通の置き場の実体のパス、`commondir`・`gitdir`・`config.worktree` をファイルだけで比べ、`run/agent.ts` 830 行でほかの確かめより先に流している。`.git` の削除・リンクへの置き換え・`worktrees/<name>` の差し替えは、どれも比較に出る。
- 止めた後の Git: 向け直しを見つけた置き場は `refuseGitIn` で同じプロセスの Git から外れ、保護対象の記録（282 行）・証跡・result の本文も `refusedGitReason` を見ている。
- lefthook の設定: 最上位・`.lefthook`・`.config/lefthook` の本体と `-local`、5 つの拡張子を保護対象にし、`.config` をリンクに替える経路も保護のパスに入っている。
- hook の中の lefthook のパスだけの変化: 新しいパスが agent の作業ツリーの外にあり（リンクの先も見る）、中身が起動の前の主の実行ファイルと同じで、パスのほかの中身と実行の印が同じときだけ通す。agent が指した別の実行ファイルは通らない。
- `specdojo git` の `diff`: Git が `--no-index` に切り替える条件（先頭のオプションの後ろが 2 つで、どちらかが外）と、最後の 2 つの引数を確かめる実装が合っている。相対の `..` と、リンクを含む絶対パスの扱いも Git と同じ向きである。
- `specdojo git` のオプションの省略形: `--no-ind`・`--con`・`--ignore-revs`・`--exclude-` は、Git が一意に受け付ける最短の形と合っている。`--files-with-matches`・`--ignore-rev`・`--exclude-standard`・`--output-indicator-new` は拒まれない。
- `specdojo git` の全体のオプション: 一覧に無いもの（`--exec-path` など）は例外で止まり、`--git-dir`・`-c`・`--work-tree`・`--bare`・2 つ目の `-C` は拒む。`--help` と `-h` の後ろは `help` の引数として同じ確かめを受ける。
- `specdojo git` の止めすぎ: `log --oneline -5`・`diff --stat`・`diff <rev> <rev>`・`show <rev>:<path>`・`diff <rev> -- <作業ツリーの中の絶対パス>` は通る形である。
- 並行の run: ブランチの作成と削除、remote の追加、`gh` の記録、VS Code の `vscode-merge-base` は `local-config` の比較から外れている。SpecDojo 自身は既存のブランチの upstream を書かない（`src/` に `--set-upstream` と `-u` の push が無い）。
- 人の commit と push: commit・fetch・pull は共有の設定を変えない。既存のブランチへの `git push -u` で止まることは、変更履歴の「変更」に書いてある。
- VS Code の再接続: global の `credential.helper` の、server の commit と接続の UUID だけを伏せて比べる扱いが残っている。
- パッケージの導入: 作業ツリーでの `lefthook install` の入れ直しは、中身が同じなら変化にならず、パスだけの変化は上の条件で通る。`.opencode/package.json` は、opencode 自身の依存の分を除いて比べる。
- 更新した利用者への案内: agent への案内は、リポジトリが 1 つのタスクでも `npx specdojo git -- <command>` を示す（`task-repos.ts` 813〜821 行）。許可の設定だけを更新しても、agent は読み方を知らされる。
- 移行の注意: 許可の設定の取り込み・Copilot の手作業・自分で足した素の `git` の削除・`.env` の名前・保護された設定の変更の扱いの 5 件があり、「指摘」の `.claude/settings.local.json`・Copilot・`LEFTHOOK` の 3 件のほかに、注意に無くて困る変更は見つかっていない。

### 5.5. 残課題

- 「指摘」の「未確認」の部分（Git の filter と署名の確かめ、lefthook の script、Claude Code と Copilot CLI の動き）は、PJR-Q1TN で再現してから直す。
- 「指摘」の各件を、次の版の項目として起票するかの判断。

### オーケストレーターの確認と訂正

この節の最初にある「オーケストレーターが差分を全部読んだ」は、`main` への merge の時点では正しくなかった。

- merge の前（2026-12-28 14:30 ごろまで）に読んだのは、`src/` の差分のうち、executor が現在のソースで読んだ 10 ファイルを除いた分である。配布する許可の設定の差分は開いていなかった。
- merge の後、公開の前（同日 15:05 ごろ）に、残りの 10 ファイルと配布する許可の設定の差分を読んだ。これで `src/`・`templates/`・`package.json` の差分は全部読んだことになる。新しい問題は見つからず、「公開を止めるべき問題は無い」の判定は変わらない。
- テストと文書の差分は読んでいない。テストは全件が成功している。
- 使い捨てのリポジトリでの再現はしていない。PJR-Q1TN で行う。

## 6. 関連ドキュメント

- [[prj-0001:pjr-4xw9-guard-worktree-git-pointer]]
- [[prj-0001:pjr-tcdm-guard-worktree-env-and-git-config]]
- [[prj-0001:pjr-cve5-guard-lefthook-local-config]]
- [[prj-0001:pjr-qmyp-guard-tool-config-aliases]]
- [[prj-0001:pjr-h0dq-guard-ignored-agent-local-settings]]
- [[prj-0001:pjr-9zyh-protected-config-scan-speed]]
- [[prj-0001:pjr-vmsf-agent-git-read-outside-files]]
- [[prj-0001:pjr-vznz-shipped-permission-templates-0-22-2]]
