---
specdojo:
  id: prj-0001:pjr-tcdm-guard-worktree-env-and-git-config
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
  registered_at: "2026-12-27T18:10:15Z"
  due_on: null
  completed_at: "2026-12-27T19:45:06Z"
  conclusion: 環境変数のファイルから、Git・Node・npm・シェルなどが起動する物を選ぶ名前を取り込まないようにし、SpecDojo が流す Git で core.fsmonitor を切った
  derived_from:
    - PJR-4XW9
  depends_on:
    - PJR-A4ZY
  commit_type: fix
  commit_scope: exec
---

# PJR-TCDM 作業ツリーの環境変数のファイルと共有の Git の設定から、runner の git が外部のコマンドを起動しないようにする

## 1. 概要

agent が書いた環境変数や Git の設定が、止まる前の runner の git に効く見込みがある。再現を試し、効くなら塞ぐ。

## 2. 入力

- 由来: PJR-4XW9 の対応結果（2026-12-28）の「作業ツリーの環境変数のファイル」と残課題、監査 PJR-W3MW の S-09
- どちらもコードを読んで見つけたもので、実行では確かめられていない。先に再現を試す
- PJR-A4ZY が Git の状態の比較を変えるため、その後に進める
- 入れる版: 0.23.0

## 3. 完了条件

- runner が task の作業ツリーで流す `specdojo` と git に、作業ツリーの環境変数のファイルに agent が書いた `GIT_` で始まる名前や `NODE_OPTIONS` などが効かない。守り方の案（取り込む名前を絞る、作業ツリーのものを読まない、起動前後で比べる）を比べ、利用者が今そのファイルに置いている値への影響と、選んだ理由を対応結果に書く。
- agent が共有の Git の設定に `core.fsmonitor` を書き、同時に保護された設定も変えた場合に、記録のための git がそのスクリプトを起動しない。
- 上の 2 つを、一時の場所での実際の git で確かめるテストがある。
- 環境変数のファイルの中身を、記録・ログに出さない。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。保護された設定と配布する許可の設定の変更が要るときは、差分の案を対応結果と報告の `handoff` に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 実物の環境変数のファイルは読まない。確かめは、テストが一時の場所に作ったもので行う。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                          |
| --- | -------------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | 足したテストを直す前に流し、2 件とも再現した（「再現」の小節）                                |
| 2   | 直してテストを足す                     | DEV  | done | 足したテスト 5 件と、直した既存のテストのファイルだけを流して通した。全件は親の検証で確かめる |
| 3   | 対応結果にまとめる                     | DEV  | done | exec 設定ガイドの日英にも書いた                                                               |

## 5. 対応結果

### 5.1. 再現

足したテスト（`cli:tests/src/exec/agent-env-and-shared-config.integration.test.ts`）を、直す前のコードで流した。一時の場所に作ったリポジトリと作業ツリーだけを使い、実物の `.env` は読んでいない。

| 対象                          | 直す前の結果                                                                                                                                                                                                                                                |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 作業ツリーの `.env`           | 再現した。`loadEnv` の後、`.env` に書いた `GIT_CONFIG_COUNT` がプロセスの環境変数に入った。これらの名前が環境変数にあると、`git status` が `core.fsmonitor` のスクリプトを、Node の子プロセスが `NODE_OPTIONS` のモジュールを起動する（テストの最後で確認） |
| 共有の設定の `core.fsmonitor` | 再現した。共有の設定に `core.fsmonitor` を書き、同時に `package.json` を変えると、runner の順（保護対象の比較と記録 → Git の状態の比較と記録 → `git status`）の途中でスクリプトが起動した。どの git で起動したかは切り分けていない                          |

- `.env` の再現は、名前が環境変数に入るところまでを直す前に見た。直す前のコードで、その先のスクリプトの起動までは流していない（テストが先の確かめで止まるため）。
- PJR-W3MW で `register build` では再現しなかったのは、その操作が Node の子プロセスも、index を読み直す git も起動しないためと考える（推測）。

### 5.2. 直した内容

| 対象                  | 動き                                                                                                                                                                                                                                                                      | 場所                                                                      |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `.env` の読み込み     | Git・Node・npm・シェル・lefthook が起動するプログラムや読む設定ファイルを決める名前を、`.env` から取り込まない。ほかの名前は従来どおり取り込み、既にある環境変数は上書きしない。取り込まなかった件数だけを、ファイルごとに 1 回、標準エラーへ警告する。名前も値も出さない | `cli:src/shared/env-file.ts`（新規）、`cli:src/shared/specdojo-config.ts` |
| runner が起動する git | `gitEnvironment()` が、環境変数からの設定（`GIT_CONFIG_COUNT` の並び）の末尾に `core.fsmonitor=false` を足す。設定ファイルより優先されるので、共有の設定に書かれた `core.fsmonitor` は起動しない。既にある並びは残す。`specdojo` が入れ子で起動しても、同じ行を重ねない   | `cli:src/shared/git-environment.ts`                                       |

- 取り込まない名前: `GIT_`・`npm_config_`・`LD_`・`DYLD_`・`BASH_FUNC_`・`LEFTHOOK` で始まる名前と、`NODE_OPTIONS`・`NODE_PATH`・`PATH`・`PATHEXT`・`HOME`・`USERPROFILE`・`XDG_CONFIG_HOME`・`BASH_ENV`・`ENV`・`SHELL`・`COMSPEC`・`SHELLOPTS`・`BASHOPTS`・`PS4`・`IFS`・`EDITOR`・`VISUAL`・`PAGER`・`SSH_ASKPASS`・`npm_execpath`・`npm_node_execpath`。大文字と小文字は区別しない。
- git の起動はすべて `gitEnvironment()` を通る（既存のテスト `git-environment-isolation.test.ts` が、通らない起動を検出する）。このため、`gitResult` などの共通の入口だけでなく、保護対象の検査の `git check-ignore`、証跡、移行の道具の直接の起動にも効く。確かめの順は変えていない。
- 人の環境の `specdojo git` も `gitEnvironment()` を通るため、利用者が自分で設定した `core.fsmonitor` も切れる。`specdojo` を通さない素の `git` には効かない。`agent-read-scope.integration.test.ts` の人の環境のテストで、`specdojo git -C <path> status` が成功し、スクリプトは起動しないことを確かめる。
- 既存のテストの直し: `agent-read-scope.integration.test.ts` と `agent-git-pointer.integration.test.ts` は、守りの外の git ならスクリプトが動くことを、`gitEnvironment()` の git で確かめていた。上書きの分だけを外す補助 `withoutGitConfigOverrides()`（`cli:tests/helpers/git-environment.ts`）を足し、それを使う git で確かめる形にした。
- テスト: 5 件。一時の場所の実際の git で、`.env` に `GIT_CONFIG_COUNT`・`NODE_OPTIONS`・`npm_config_script_shell`・`XDG_CONFIG_HOME` を書いても、`loadEnv` の後の git と Node の子プロセスがスクリプトを起動しないこと、共有の設定に `core.fsmonitor` を書いて保護対象も変えても、比較・記録・`git status`・`git diff` がスクリプトを起動しないことを確かめる。どちらも最後に、守りの外から同じコマンドを流すとスクリプトが起動することを確かめる。警告に `.env` の名前も値も出ないこと、既にある環境変数を上書きしないこと、既にある `GIT_CONFIG_COUNT` の並びの後ろに足すことも含む。スクリプトを起動する 2 件は Windows では skip する。
- 文書: [[specdojo:exec-config-guide|exec 設定ガイド]] の日英に、2 つの守りと、取り込まない名前を書いた。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えていない。保護された設定と配布する許可の設定の変更は要らない。

### 5.3. `.env` の守り方の比較と選んだ理由

| 案                         | 効く範囲                                                                                       | 利用者が置いている値への影響                                                                    | 判断                                                                                                                                                                                                            |
| -------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 取り込む名前を絞る         | `.env` を読むすべての `specdojo`（runner、hook、親の検証、後の再開）。前の状態の記録に頼らない | 上の名前を `.env` に置いている場合だけ、効かなくなる。認証情報や `SPECDOJO_` の設定は変わらない | 採用                                                                                                                                                                                                            |
| 作業ツリーのものを読まない | task の作業ツリーで起動した `specdojo` だけ                                                    | 利用者が自分で作った作業ツリーに置いた `.env` と見分けられず、そちらも読まなくなるおそれがある  | 不採用。task の作業ツリーかどうかを、agent が書けないもので判定する手段が要る。in-place の実行には効かない                                                                                                      |
| 起動前後で比べる           | その run の agent の終了の直後だけ                                                             | なし                                                                                            | 不採用。止めた後も `.env` は作業ツリーに残り、再開の起動前の記録に入るため、次の run の hook が読む。保護の一覧と provider の `deny` に足すには、保護された設定の変更も要る。中身の差分を記録に出せない点も重い |

- 名前の絞り方は、許す名前の一覧（`SPECDOJO_` だけ）ではなく、拒む名前の一覧にした。`.env` の主な用途は認証情報で、名前は provider ごとに違うため、許す一覧では利用者の値の多くが効かなくなる。
- _ASSUMPTION_: 利用者が `.env` に `GIT_` で始まる名前や `PATH`・`HOME` などを置いていることは少ないとみなした。実物の `.env` は読んでいないので、確かめていない。置いている場合は警告が出るので、`specdojo` を起動する側の環境変数へ移す。`NODE_ENV` と `NPM_TOKEN` は拒まない。
- `core.fsmonitor` は、確かめの順を入れ替える案（local config の比較を保護対象の記録より先にする）ではなく、環境変数からの設定で切る案にした。順を入れ替えても、止めた後の証跡や主の作業ツリーでの記帳の git は同じ設定を読むためである。失うのは、`specdojo` が起動する git での file system monitor による高速化だけである。

### 5.4. CHANGELOG に書く事項

- 区分: Security（無ければ Fixed）
- 文案 1: `.env` から、Git・Node・npm・シェル・lefthook が起動するプログラムや読む設定ファイルを決める名前（`GIT_`・`npm_config_`・`LD_`・`DYLD_`・`LEFTHOOK` で始まる名前、`NODE_OPTIONS`・`NODE_PATH`・`PATH`・`HOME`・`XDG_CONFIG_HOME` など）を取り込まないようにした。agent が task の作業ツリーに `.env` を書くと、その後に runner や hook が起動する `specdojo` の git と Node が、agent の指したコマンドを実行する問題を直した。該当する行があると、取り込まなかった件数を警告する。これらの値は、`specdojo` を起動する側の環境変数に設定する。
- 文案 2: SpecDojo が起動する Git で `core.fsmonitor` を無効にした。agent が共有の Git の設定に `core.fsmonitor` を書くと、止めた理由を記録するための `git status` や `git diff` がそのコマンドを実行する問題を直した。人が使う `specdojo git` も含め、SpecDojo が起動する Git では、file system monitor による高速化が効かなくなる。
- 区分 Changed にも、`.env` の一部の名前が取り込まれなくなったこと（文案 1 の後半）を書くことを勧める。利用者の設定に影響しうるためである。

### 5.5. 残課題

- 拒む名前の一覧は、すべてを尽くしてはいない。Python・Ruby などほかの実行環境の起動時の変数、provider の接続先を変える変数（`ANTHROPIC_BASE_URL` など）、`SPECDOJO_` で始まる変数のうちコマンドを指すものの有無は調べていない。
- 共有の設定に書かれた、コマンドを指すほかのキー（`diff.external`、`filter.<name>.clean`、`core.hooksPath`、`core.sshCommand` など）は切っていない。`local-config` の比較で止まるが、PJR-4XW9 の残課題と同じく、保護対象も同時に変えた場合は、その比較より先に記録の `git diff HEAD` が流れる。記録の diff に `--no-ext-diff`・`--no-textconv` を付ける、local config の比較を先にする、の検討を別の項目で勧める。
- `gitEnvironment()` は agent の起動の環境変数の元にもなるため、agent が流す git でも `core.fsmonitor` が切れる。害は無いとみなした。
- 英語版の exec 設定ガイドの `translated_from.source_hash` は直していない。本項目の編集の前から、日本語版の現在のハッシュと合っていなかった。ほかの差分が訳されているかを確かめられないため、新しいハッシュを書くと古さを隠すことになる。翻訳の確かめの時に合わせる。
- 全件のテストと lint、型の検査は流していない。親の検証で確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-4xw9-guard-worktree-git-pointer|PJR-4XW9]]: 由来（`.env` の調査と直し方の案、残課題の `core.fsmonitor`）
- [[prj-0001:pjr-w3mw-agent-guard-audit-fable|PJR-W3MW]]: 監査の S-09
- [[prj-0001:pjr-a4zy-agent-git-state-coverage|PJR-A4ZY]]: 先に進めた Git の状態の比較の変更
- [[specdojo:exec-config-guide|exec 設定ガイド]]: 2 つの守りと、`.env` から取り込まない名前
