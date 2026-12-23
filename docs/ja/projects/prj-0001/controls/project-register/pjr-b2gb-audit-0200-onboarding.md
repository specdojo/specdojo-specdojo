---
specdojo:
  id: prj-0001:pjr-b2gb-audit-0200-onboarding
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
  registered_at: "2026-12-23T13:08:42Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-23T17:38:53Z"
  conclusion: 初めて使う人の道のりを監査し、20 件（高 2・中 4・低 14）を挙げた。直す範囲は 3 つの監査をまとめて indie に確かめる
---

# PJR-B2GB 0.20.0 の前の監査 2: 導入から最初の利用まで

## 1. 概要

init・config・update・doctor・登録簿・配布ファイルを、初めての利用者の立場で読み、つまずく点と壊れる点を洗い出す

## 2. 入力

- 2026-12-23 に indie が、年末年始に Claude の利用枠が増える間にまとめて進める作業として起票と実行を承認した。期限は 1/5。見つかった不具合の修正は、内容を indie に見せてから進める

## 3. 完了条件

cli の develop の今の版を対象にする。読むだけで、コード・テスト・文書は変えない。

- 書き換えるのは、この項目の個票 `docs/ja/projects/prj-0001/controls/project-register/pjr-b2gb-audit-0200-onboarding.md` だけである。
- 対象の範囲: init・config・update・doctor・devcontainer・orchestrator の起動・register・配布の雛形・README と Quick Start（cli の src の init・config・update・doctor・register・orchestrator と、packages の update）。
- 次の観点で、対象のコードを実際に読んで問題を探してある。
  - 初めての利用者が、文書の手順どおりに進めて止まる・迷う・誤解する場合（英語の利用者を含む）
  - 既存のリポジトリに入れたときに、利用者のファイルや設定を壊す・上書きする場合
  - エラーの文から、次に何をすればよいかが分からない場合
  - 更新・再実行・途中での中断で、設定や記録が食い違う場合
  - Windows・macOS・権限の無い環境・git の設定が無い環境で壊れる場合
- 見つけた問題を対応結果の表に書く。1 件ごとに、場所（ファイルと行）・起きること・起きる条件・影響を受ける人・重大度（高・中・低）・直し方の案・確かめた方法（コードを読んだ、テストや小さな再現で動かした）を書く。動かして確かめていないものは、そう書く。
- 重大度が高いものと中のものは、呼び出し元と既存のテストまで読み、すでに防いでいないかを確かめてから載せる。思い込みの指摘を外した件数と主な理由も書く。
- 読んだファイルと読まなかったファイルの範囲が分かる。
- 直す項目を起票するときのまとまり（一緒に直すと良い組と、0.20.0 の前に直すべきか）の案がある。登録簿への起票はしない。
- 利用者の秘密や認証情報が漏れうる問題は、再現の手順を詳しく書かず、場所と直し方だけを書く。
- 認証情報・秘密鍵・環境変数のファイル・秘密の置き場は読まない。外部への送信、公開、push はしない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。
- コードを変えないので、全件のテストは流さない。流せない確認は申し送りに書き、報告の validations には載せない。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                             |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------ |
| 1   | 手順と対象のコードを読み、問題の候補を集める | DEV  | done | README・Quick Start（日英）と init・config・update・doctor・起動・雛形を読み、候補を 29 件集めた |
| 2   | 呼び出し元とテストで裏を取り、表にまとめる   | DEV  | done | 20 件を表に載せ、9 件を外した。再現は実行できず、すべてコードとテストを読んで確かめた            |

## 5. 対応結果

### 5.1. 実施内容

cli の develop の今の版（task worktree の `cli`）を、初めての利用者の立場で読んだ。コード・テスト・文書は変えていない。書き換えたのはこの個票だけである。

- 見つけた問題は 20 件（高 2・中 4・低 14）。
- 小さな再現は流せなかった。executor の sandbox で `node` の実行が承認待ちになったためで、表の「確かめた方法」はすべて「コードを読んだ」である。高の 2 件は、0.20.0 の前に実機で 1 回ずつ再現を確かめるとよい。
- 場所は `cli:<path>:<行>` で書く。行は読んだ時点のものである。
- 利用者の秘密や認証情報が漏れうる問題は見つからなかった。

### 5.2. 見つけた問題

| No  | 重大度 | 場所                                                                                                                                                                         | 起きること                                                                                                                                                                                                                                                                        | 起きる条件                                                                                                                           | 影響を受ける人                                                    | 直し方の案                                                                                                                                                        | 確かめた方法                                                                                                                                                                                                                            |
| --- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F01 | 高     | `cli:src/orchestrator/launch.ts:48-67,174`、`cli:src/init/init.ts:854-856,980-984`                                                                                           | 対話の `init` が勧める `npm run orch:<name>` が `No project specified. Use --project <id>, SPECDOJO_PROJECT, current_project, or define a project.` で終わり、オーケストレーターが起動しない。段階 0 から会話で設定する手順に入れない                                             | 対話の `init`（2 問）の直後で、設定の `projects` が空のとき。`orchestrator attach` も同じ解決を通る                                  | 日本語の Quick Start と `init` の次の手順に従うすべての新規利用者 | `projects` が空の設定では project を解決せず、repos なしで起動する。空の `projects` で起動するテストを足す                                                        | コードを読んだ。`cli:tests/src/orchestrator/launch.test.ts` と `cli:tests/src/init/init-onboarding.integration.test.ts` に、空の `projects` で起動するテストは無い（後者は `orchestrator brief` だけを確かめる）。動かしていない        |
| F02 | 高     | `cli:README.md:40-60`、`cli:README.ja.md:44`、`cli:src/init/init.ts:859-887,897-907`、`cli:src/register/core.ts:210-213`、`cli:src/shared/specdojo-config.ts:1000-1004`      | README の手順 2 の 2 行目（`init --exec --provider claude --project prj-0001`）が設定を `Skipped (already exists)` で書き換えず、`projects` が空のまま名簿と登録簿だけを作る。手順 4 の `register add --project prj-0001` が `Unknown project: prj-0001` で止まる                 | README の手順どおり、対話の `init` の後に `init --project` を流したとき                                                              | README（日英）の手順を手で進める新規利用者                        | `init --project` は、既存の設定の `projects` が空なら `config init --project` と同じ経路（保存済みのニックネームを使う）で設定を仕上げる。README の手順も合わせる | コードを読んだ。統合テストは、空のディレクトリへの `init --project` と、対話の後の `config init --project` だけを確かめる。動かしていない                                                                                               |
| F03 | 中     | `cli:docs/en/specdojo/guides/quick-start-guide.md:125-140,158-172,189-205`                                                                                                   | 英語の Quick Start が、対話の `init` を 12 問の質問として示し、登録簿と名簿ができると書く。実際は 2 問で、project・登録簿・名簿は作らない（`cli:src/init/init.ts:250-279`）。日本語版は直っている                                                                                 | 英語の Quick Start を読んで `npx specdojo init` を流したとき                                                                         | 英語の利用者                                                      | 英語版を日本語版（`cli:docs/ja/specdojo/guides/quick-start-guide.md:121-140`）に合わせる                                                                          | 日英の文書とコードを読み比べた                                                                                                                                                                                                          |
| F04 | 中     | `cli:src/shared/specdojo-gitattributes.ts:41-56`                                                                                                                             | 既存の `.gitattributes` の末尾に `* text=auto eol=lf` を足す。Git は後の行を優先するため、前にある個別の指定（例: `*.sln text eol=crlf`、`*.csv -text`）の改行の扱いが LF に上書きされる。案内どおり `git add --renormalize .` を流すと、それらのファイルの改行が変わる           | `*` の行が無く、拡張子ごとの `text`・`eol` の指定がある `.gitattributes` を持つリポジトリで `init` か `config init` を流したとき     | 既存のリポジトリに入れる利用者（Windows 向けのファイルを持つ人）  | `*` の行は既存の行より前（ファイルの先頭）に足す。個別の `text`・`eol` の指定があるときは、足さずに案内だけを出す案もある                                         | コードを読んだ。`cli:tests/src/shared/specdojo-gitattributes.test.ts` は末尾への追記を確かめるだけで、個別の指定との順序は確かめていない。Git の仕様（後の行が属性ごとに優先）による。動かしていない                                    |
| F05 | 中     | `cli:src/orchestrator/launch.ts:210-215`、`cli:src/shared/provider-scaffold.ts:24-33`                                                                                        | Windows で `orchestrator launch` が agent の CLI を `spawn` に直接渡し、npm で入れた shim（`claude.cmd`・`codex.cmd` など）を起動できない。`orch:sol`・`orch:luna`・`orch:agy` は `"$(cat ...)"` を使い、npm が `cmd.exe` で流すため本文が展開されない                            | Windows と Git Bash で、Quick Start の表どおり `npm install -g` で CLI を入れて `npm run orch:<name>` を流したとき                   | Windows の利用者                                                  | 起動を `platformSpawn` に通す。本文はファイルのパスで渡す形にするか、Windows で使えない script を Quick Start の「Windows と Git Bash で使う」に書く              | コードを読んだ。`cli:src/orchestrator` で `platformSpawn` を使うのは `nightly-integration-tests.ts` だけで、launch のテストに `win32` の場合は無い。Quick Start に `orch:` の script の制約は書かれていない。Windows では動かしていない |
| F06 | 中     | `cli:src/init/init.ts:854-887,897-907,952-961`                                                                                                                               | 既に設定があるリポジトリで `init --yes` などを流すと、設定は書き換えないが、引数から組み立てた別の設定（既定は `prj-0001`、`docs/ja/projects/<id>`）で名簿・登録簿の表示・`lefthook.yml` を作る。設定に無い project のファイルが増え、`lefthook.yml` の検査が実際の設定と食い違う | project の ID か `base_path` が既定と違う設定で `init` を流し直したとき（Quick Start の「`init` を後から流し直す」に従う場合を含む） | 既に使っている利用者                                              | 既存の設定を読み、その project と配置で雛形を作る。引数の project が設定に無ければ、書く前に止める                                                                | コードを読んだ。`cli:tests/src/init/init.test.ts` の流し直しのテストは、同じ project の場合だけを確かめる。動かしていない                                                                                                               |
| F07 | 低     | `cli:src/init/environment.ts:59-77`、`cli:src/devcontainer/host-script.ts:31-38`                                                                                             | `init` を流し直すと `.specdojo/host/local-tmux.sh` と `.specdojo/host/devcontainer-tmux.sh` を確かめずに上書きする。`--dry-run` も `would write` とだけ出す。Quick Start は「既にあるファイルは書き換えない」と書く                                                               | tmux を選んだ `init` を、スクリプトを手で直した後に流し直したとき                                                                    | tmux を使う利用者                                                 | 他の雛形と同じく、あれば `Skipped (already exists)` にする                                                                                                        | コードを読んだ。動かしていない                                                                                                                                                                                                          |
| F08 | 低     | `cli:src/shared/specdojo-config-commands.ts:133-189`、`cli:src/specdojo.ts:33`、`cli:src/shared/specdojo-config.ts:906-907`                                                  | `config init` の処理に誤りの受け口が無く、`config init --project requires an unconfigured repository` などが stack trace つきで出る。設定の JSON が壊れているときは、ファイル名の無い `JSON.parse` の文だけが出る                                                                 | 既に project がある設定で `config init --project` を流したとき、設定の JSON が壊れているとき                                         | 設定でつまずいた利用者                                            | 他のコマンドと同じく誤りを 1 行で出して終了コード 1 にする。JSON の誤りにはファイルのパスを添える                                                                 | コードを読んだ。動かしていない                                                                                                                                                                                                          |
| F09 | 低     | `cli:src/init/init.ts:859-879`                                                                                                                                               | `config init --project` は設定を先に書く。その後の名簿・登録簿の書き出しで止まると、流し直しが `projects must be empty` で拒まれ、設定を手で戻すしかない                                                                                                                          | 設定を書いた後に、権限の無いディレクトリや中断で止まったとき                                                                         | 権限の無い環境の利用者、途中で止めた利用者                        | 設定は他のファイルを書いた後に書く。または、同じ project の作りかけなら流し直しを通す                                                                             | コードを読んだ。動かしていない                                                                                                                                                                                                          |
| F10 | 低     | `cli:src/shared/provider-scaffold.ts:102-110,137-143`、`cli:src/update/scaffold-drift.ts:43-60`、`cli:src/update/run.ts:133-137`                                             | `templates/` の provider でないディレクトリ（`coordinator`・`devcontainer`・`host`・`lefthook`・`notices`・`routines`）も provider として扱う。誤った provider 名の誤りの文に並び、`update --files-only` は `config scaffold --provider host --force` を勧める                    | provider 名を誤ったとき。`.specdojo/host/local-tmux.sh` があるリポジトリで `update --files-only` を流したとき                        | provider を足す利用者、更新する利用者                             | provider の一覧を固定の名前で持つ。`local-tmux.sh` と `devcontainer-tmux.sh` は、設定から作る配布物として比べる（後者は今は比べていない）                         | コードを読んだ。`cli:tests/src/shared/provider-scaffold.test.ts` は `agent-skills` の除外だけを確かめる。動かしていない                                                                                                                 |
| F11 | 低     | `cli:src/init/init.ts:997`、`cli:src/init/environment.ts:88`、`cli:src/shared/markdownlint-scaffold.ts:50`、`cli:src/shared/slidev-scaffold.ts:126`                          | 次の手順の文が `docs/ja/specdojo/guides/quick-start-guide.md` などを指すが、利用者のリポジトリには無い（実体は `node_modules/specdojo/docs/ja/` の下）。日本語の文書だけを指す                                                                                                    | `init`・`config scaffold` の出力を読んで文書を開こうとしたとき                                                                       | すべての新規利用者、とくに英語の利用者                            | `config init` と同じく文書サイトの URL を示す。`kata_locale` が `en` なら英語版を指す                                                                             | コードと `cli:package.json` の `files` を読んだ                                                                                                                                                                                         |
| F12 | 低     | `cli:src/init/init.ts:130,436,495,793-797`、`cli:src/shared/specdojo-gitignore.ts:27`、`cli:src/shared/specdojo-gitattributes.ts:8`、`cli:templates/host/local-tmux.sh:5-18` | 英語で進めても日本語が混じる。yes/no の誤りの文、名簿とカタログの題、`.gitignore`・`.gitattributes` に足す見出しの注釈、`local-tmux.sh` の文が日本語である。`--kata-locale en` でも配置は `docs/ja/projects/<id>` に固定される                                                    | 英語の利用者が `init` を流したとき                                                                                                   | 英語の利用者                                                      | 出力と注釈を英語にするか `kata_locale` で切り替える。`docs/ja` の固定は意図した仕様なら Quick Start に理由を書く                                                  | コードと雛形を読んだ。README は `docs/ja/projects/prj-0001/` を明記しており、配置の固定は意図した仕様の可能性がある                                                                                                                     |
| F13 | 低     | `cli:src/doctor/doctor.ts:96-103,153-163`、`cli:src/orchestrator/launch.ts:243-245,267-269`、`cli:src/shared/platform-spawn.ts:33-45`                                        | `doctor` は agent の CLI がどれか 1 つあれば合格にする。選んだ provider の CLI が無くても通り、起動は `spawn claude ENOENT` とだけ出す。入れ方の案内は macOS 以外すべて `sudo apt install` になる。`agy` は Windows の shim の一覧に無い                                          | 選んだ provider と違う CLI だけを入れているとき。Windows や apt の無い Linux で `git`・`tmux` が無いとき                             | 新規利用者、Windows の利用者                                      | 起動スクリプトのある provider の CLI を個別に確かめる。`ENOENT` には入れ方と `doctor` を添える。OS ごとに案内を分ける                                             | コードを読んだ。動かしていない                                                                                                                                                                                                          |
| F14 | 低     | `cli:src/shared/markdownlint-config.ts:34-48`、`cli:src/shared/markdownlint-scaffold.ts:45-63`                                                                               | lefthook なしの `init` が `.markdownlint.yaml` を作る。後から `config scaffold --lefthook` を流すと、それを「既存の古い設定」とみなして手での移行を求め、`.markdownlintrc` と `.markdownlint-cli2.yaml` を作らない                                                                | Quick Start の勧めどおり、lefthook を後から足したとき                                                                                | 既定の手順で始めた利用者                                          | SpecDojo が作った中身のままの `.markdownlint.yaml` は、自動で新しい形へ移す                                                                                       | コードを読んだ。後から lefthook を足す場合のテストは見つけていない。動かしていない                                                                                                                                                      |
| F15 | 低     | `cli:src/shared/specdojo-gitignore.ts:37-38,167-189`                                                                                                                         | `docs/**/generated/*` を除外に足し、追跡済みの生成物を外すコマンドを案内する。利用者が自分で管理する `docs/` 配下の `generated/` のファイルも、案内どおりに流すと追跡から外れる                                                                                                   | `docs/` の下に `generated/` を持つ既存のリポジトリで `init` を流し、案内のコマンドを流したとき                                       | 既存のリポジトリに入れる利用者                                    | 案内の前に、外れるファイルの一覧を確かめるコマンド（`git ls-files -ci --exclude-standard`）を先に示す                                                             | コードを読んだ。動かしていない                                                                                                                                                                                                          |
| F16 | 低     | `cli:packages/update/src/system.js:14-16,28-35,139-143`                                                                                                                      | Windows で `npm`・`pnpm`・`yarn` を `shell: true` で起動し、引数を逃がさない。`specdojo@^<版>` の `^` を `cmd.exe` が消し、版の指定の形が変わりうる。`--to` の値もそのまま shell に渡る                                                                                           | Windows で `npx @specdojo/update` を流したとき                                                                                       | Windows の利用者                                                  | 本体の `platformSpawn` と同じ逃がし方を使う                                                                                                                       | コードを読んだ。Windows では動かしていない                                                                                                                                                                                              |
| F17 | 低     | `cli:templates/host/local-tmux.sh:26-33`                                                                                                                                     | `tmux has-session -t <名前>` は名前の前方一致でも成功する。似た名前の別の workspace のセッションがあると、新しく作らずにそこへ入る                                                                                                                                                | ディレクトリ名が前方一致する 2 つの workspace（例: `app-specdojo` と `app-specdojo2`）で tmux を使うとき                             | tmux を使う利用者                                                 | `-t "=<名前>"` で完全一致にする                                                                                                                                   | 雛形を読んだ。tmux の仕様（名前の前方一致）による。動かしていない                                                                                                                                                                       |
| F18 | 低     | `cli:src/devcontainer/scaffold.ts:160-171`                                                                                                                                   | 注釈つきの `.vscode/extensions.json` を `JSON.parse` で読み、ファイル名の無い誤りで `init` が途中で止まる。設定や provider のファイルは書いた後である                                                                                                                             | 注釈や末尾のカンマがある `.vscode/extensions.json` を持つリポジトリで、recommended か full の Dev Container を作るとき               | 既存のリポジトリに入れる利用者                                    | `jsonc-parser`（`generated-drift.ts` で使用）で読む。読めないときは書かずに、足す拡張の一覧だけを出す                                                             | コードを読んだ。動かしていない                                                                                                                                                                                                          |
| F19 | 低     | `cli:packages/update/src/cli.js:39-60`、`cli:src/update/run.ts:310-324`                                                                                                      | `@specdojo/update` は `specdojo` を依存に書いた `package.json` を上へ探し、`update --files-only` は設定のあるディレクトリを使う。2 つが違う場所になると、前者は設定を読めずお知らせを評価せず、後者は `package.json not found` で止まる                                           | `package.json` が設定より上のディレクトリにあるとき（monorepo など）                                                                 | monorepo に入れる利用者                                           | 2 つの道具で同じ探し方を使う。違う場所になったら理由を出す                                                                                                        | コードを読んだ。動かしていない                                                                                                                                                                                                          |
| F20 | 低     | `cli:templates/lefthook/tools/specdojo-pre-commit.mjs:87-93,112-118`                                                                                                         | hook の `register-build`・`catalog-validate` が設定を `JSON.parse` で読み、壊れていると stack trace で commit が止まる。`register-branch-guard` だけは読めない設定を飛ばす                                                                                                        | 設定の JSON が壊れたまま commit したとき                                                                                             | lefthook を使う利用者                                             | 3 つの検査で扱いをそろえ、設定のパスと直し方を 1 行で出す                                                                                                         | 雛形を読んだ。動かしていない                                                                                                                                                                                                            |

F02 の補足: この状態からオーケストレーターが `config init --project` で設定を仕上げると、名簿は既にあるため作り直されず、ニックネームは `owner` のままになる。対話の `init` で別のニックネームを保存していると、以後のすべてのコマンドが `user.nickname "<名前>" is not a nickname or alias in the human member roster` で止まる。この文には直し方（`config set-user` か名簿への追記）が書かれていない。

### 5.3. 外した指摘

候補のうち 9 件は、呼び出し元・テスト・既定値を読んで、すでに防がれていると分かったため外した。主な理由は「テストが確かめている」「既定値がある」「既存のものは書き換えない実装になっている」である。

- `--exec` と copilot の組で名簿の雛形に executor が無い: `cli:tests/src/init/init.test.ts:716-721` が確かめている。
- 後から exec を足すと設定に `agent_members_path` と `run.exec_defaults` が無い: どちらも既定値がある（`cli:src/shared/specdojo-members.ts:378`）。
- 追跡を外す案内の `xargs -r` が macOS で動かない: macOS の `xargs` も受け付ける。
- `specdojo update` を下位のディレクトリで流すと止まる: `@specdojo/update` が上へ探す。
- Quick Start の `npx specdojo update` と README の `npx @specdojo/update` が食い違う: 前者が後者を呼ぶ（`cli:src/update/command.ts:12-13`）。
- 流し直しで `.devcontainer/` を上書きする: あれば飛ばす（`cli:src/devcontainer/scaffold.ts:616-623`）。
- `package.json` の起動スクリプトを上書きする: 既存のキーは残す（`cli:src/shared/provider-scaffold.ts:332-335`）。
- `.gitignore` の既存の行を消す・並べ替える: 末尾に足すだけである。
- 対話でない端末で `@specdojo/update` が確認なしに進む: 終了コード 2 で止まる（`cli:packages/update/src/run.js:233-244`）。

### 5.4. 読んだ範囲

読んだファイル（全体）:

- `cli:README.md`、`cli:src/specdojo.ts`、`cli:src/commands/` の `cli-program.ts`・`init.ts`・`config.ts`・`doctor.ts`・`orchestrator.ts`
- `cli:src/init/` の `init.ts`・`environment.ts`
- `cli:src/shared/` の `specdojo-config-commands.ts`・`provider-scaffold.ts`・`local-user-config.ts`・`specdojo-gitignore.ts`・`specdojo-gitattributes.ts`・`lefthook-scaffold.ts`・`markdownlint-config.ts`・`markdownlint-scaffold.ts`・`slidev-scaffold.ts`・`distributed-files.ts`・`platform-spawn.ts`
- `cli:src/update/` の `command.ts`・`run.ts`・`package-manager.ts`・`version.ts`・`system.ts`・`scaffold-drift.ts`
- `cli:packages/update/src/` の `cli.js`・`run.js`・`system.js`
- `cli:src/doctor/doctor.ts`、`cli:src/orchestrator/launch.ts`、`cli:src/devcontainer/host-script.ts`
- `cli:templates/lefthook/tools/` の `specdojo-pre-commit.mjs`・`install-lefthook.mjs`、`cli:templates/host/local-tmux.sh`

一部だけ読んだファイル:

- `cli:src/shared/specdojo-config.ts`（root の解決、`loadConfig`、`readConfigUnvalidated`、名簿の照合）、`cli:src/shared/local-config.ts`（ニックネームの読み書きと誤りの文）
- `cli:src/devcontainer/scaffold.ts`（160-181 行と 380 行以降）、`cli:src/update/generated-drift.ts`（120 行まで）
- `cli:src/register/core.ts`（`resolveRegisterPaths`）、`cli:src/register/create-commands.ts`（300 行まで。`scaffold` と `add` のオプション）
- `cli:docs/en/specdojo/guides/quick-start-guide.md`（100-249 行と検索で当たった行）、`cli:docs/ja/specdojo/guides/quick-start-guide.md`（100-149 行と検索で当たった行）
- テスト: `cli:tests/src/init/init.test.ts`（125 行までと題の一覧）、`cli:tests/src/init/init-onboarding.integration.test.ts`（18-107 行）、`launch.test.ts`・`specdojo-gitattributes.test.ts`・`provider-scaffold.test.ts`（題と検索で当たった行）

読まなかったファイル:

- `cli:src/register/` の残り（個票の編集、状態遷移、close、sync、ブランチ、イベント、表示の生成など約 45 ファイル）。登録簿は起票の入口だけを読んだため、`register add --commit`・`close`・sync の不具合はこの監査の対象に入っていない。
- `cli:src/orchestrator/` の `launch.ts` 以外（`attach*`・`brief.ts`・`handoff.ts`・`inbox-triage.ts`・`night.ts`・`watch-scan.ts` など）。
- `cli:src/update/` の `distributed-status.ts`、`cli:packages/update/src/` の `notices.js`・`edit-config.js`・`plan.js`・`package-manager.js`・`version.js`・`distributed-files.js`、`cli:packages/update/README.md`。
- `cli:src/devcontainer/command.ts`、`cli:src/shared/` の `github-actions-scaffold.ts`・`workspace-scaffold.ts`・`viewpoints-scaffold.ts`・`package-paths.ts`。
- `cli:templates/` の残り（provider ごとの agent 定義・設定・skill、`devcontainer/` のスクリプト、`init-agent-members.yaml`、`init-exec-defaults.yaml`、`specdojo-pre-push.mjs`、`specdojo-evidence-scan.mjs`）。
- `cli:README.ja.md`（手順 2 の行だけ検索で確かめた）、Quick Start の上記以外の章、コマンドリファレンス。
- 認証情報・秘密鍵・環境変数のファイル・秘密の置き場は読んでいない。

### 5.5. 起票するときのまとまりの案

登録簿への起票はしていない。修正は、内容を indie に見せてから進める。

| 組  | 含める指摘         | まとめる理由                                                                             | 0.20.0 の前に直すか                                                             |
| --- | ------------------ | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| A   | F01・F02・F06・F09 | どれも「`init` と起動が、既にある設定（空の `projects` を含む）を正しく扱わない」が原因  | 直す。文書どおりの最初の手順が止まる                                            |
| B   | F03                | 英語の Quick Start を日本語版に合わせる。組 A の直しで手順が変わるなら、その後に合わせる | 直す。0.20.0 は英語の利用者に向けた版である                                     |
| C   | F04・F15           | 既存のリポジトリの `.gitattributes`・`.gitignore` の扱い                                 | F04 は直す。F15 は後でもよい                                                    |
| D   | F05・F13・F16      | Windows での起動と入れ方の案内                                                           | F05 は、直すか Quick Start に制約を書くかを 0.20.0 の前に決める。残りは後でよい |
| E   | F11・F12           | 英語の利用者に見える日本語と、利用者のリポジトリに無い文書のパス                         | できれば直す。難しければ F11 だけでも直す                                       |
| F   | F07・F10・F14・F18 | 配布ファイルの流し直しと更新の食い違い                                                   | 後でよい                                                                        |
| G   | F08・F17・F19・F20 | 誤りの文と細かな堅さ                                                                     | 後でよい                                                                        |

### 5.6. 残課題と申し送り

- 再現を流せなかった。F01 と F02 は、空のディレクトリで README と Quick Start の手順を 1 回ずつ流して確かめるとよい。F05・F16 は Windows の実機が要る。
- 登録簿（`cli:src/register/`）と `orchestrator attach` はほとんど読んでいない。導入の後の最初の起票から close までの監査は、別の項目で行うとよい。
- 再現用に書いたスクリプト `tmp/b2gb/repro-init.ts`（project の task worktree の中）を消せなかった。実行も削除も承認待ちで止まったためで、一度も実行していない。`tmp/` は commit の対象外である。

## 6. 関連ドキュメント

- [[specdojo:quick-start-guide]]: 手順の根拠。F03 の直す先（英語版）と F05・F07 の記述の確かめ先。
- [[specdojo:command-reference-setup]]: `init`・`config init`・`config scaffold`・`update` の仕様の確かめ先。
