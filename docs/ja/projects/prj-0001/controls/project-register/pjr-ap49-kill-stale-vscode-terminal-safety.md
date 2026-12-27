---
specdojo:
  id: prj-0001:pjr-ap49-kill-stale-vscode-terminal-safety
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-20T12:50:44Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-27T11:35:53Z"
  conclusion: 古い VS Code Server の整理が、ターミナルで流している実行と agent を止めないようにした
  derived_from:
    - PJR-12WY
---

# PJR-AP49 kill-stale-vscode.sh がターミナルで流している実行を止めうる

## 1. 課題内容

古い VS Code Server の子孫をまとめて止めるため、古いウィンドウのターミナルや Claude 拡張で流している exec run などを、通信していない瞬間に止めうる。自動で流すときは server と拡張のホストだけを止め、ターミナルの下は一覧に出すだけにする。

## 2. 入力

- 外部のレビュー（ChatGPT による 0.19.1 のリリースレビュー、2026-12-20）の改善提案。オーケストレーターが cli の develop の実物と照らし合わせて当たっていると確かめ、indie が起票を承認した。
- 確かめたこと: 止める対象に子孫をまとめて入れ、守りは子孫の通信の接続（ss）の有無だけ。postAttachCommand で接続のたびに自動で流れる。Claude 拡張の claude は ~/.vscode-server/extensions/ の下にあり、親を失うと vscode-server 系と判定される。tmux から起動したものは対象にならない（このセッションの親で確かめた）。
- indie の情報: 最近は tmux でつなぐため問題は起きていない。止めないと一時期プロセスがどんどん溜まった。VS Code 側で直ったという情報は見つからず、止める処理は残す。

## 3. 影響範囲

| 観点         | 影響                                                                      |
| ------------ | ------------------------------------------------------------------------- |
| スコープ     | cli の templates/devcontainer/kill-stale-vscode.sh と配り方・テスト・説明 |
| スケジュール | 12/26 まで。0.19.2 に入れる                                               |
| コスト       | 小（スクリプトとテスト）                                                  |
| 品質         | VS Code から使う利用者のターミナルの実行を止めない                        |
| 関係者       | devcontainer の雛形を使う利用者・prj-0001                                 |

## 4. 対応方針

- 対象は cli の `templates/devcontainer/kill-stale-vscode.sh`（と、それを配る `src/devcontainer/scaffold.ts`・関係する文書）とする。
- 引数なしで流したとき（`postAttachCommand` からの自動の実行）は、古い `server-main.js` とその拡張のホストなど VS Code Server 自身のプロセスだけを止める。ターミナル（ptyHost）の下にあるシェルとその子孫は止めず、一覧に出すだけにする。
- ターミナルの下まで止めるのは、利用者が明示する引数（例: `--include-terminals`）を付けたときだけにする。`--dry-run`・`--list` は今の動きを保つ。
- 親を失ったプロセスの判定で、`~/.vscode-server/extensions/` の下から起動された agent の CLI（Claude 拡張の claude など）が、ターミナルの下と同じく既定で止まらないことを確かめる。
- 本物のプロセスを使うテストを足す。古い server・拡張のホスト・ptyHost とその下の長く眠るプロセスを模したプロセスの木を作り、既定では ptyHost の下が残り、明示の引数では止まることを確かめる。テストは Linux で流れ、ほかの OS では飛ばしてよい。
- 文書（devcontainer の説明・CHANGELOG に書く事項）に、既定の動きと明示の引数を書く。`CHANGELOG.md`・`package.json` と保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。
- 確かめは親の検証（lint・単体テスト）で通す。

2 回目の実行（2026-12-22、indie の判断）:

- 守る対象を agent の CLI に絞る。ptyHost とその子孫に加えて守るのは、コマンドの実行ファイル名が `claude`・`codex`・`agy`・`copilot`・`opencode` のプロセス（`node .../claude` のように node で起動したものを含む）とその子孫だけとする。`/extensions/` の下から起動したそれ以外のプロセス（言語サーバーなど）は、親を失っていれば 1 回目より前と同じく止める。名前の一覧はスクリプトの先頭の 1 か所にまとめる。
- 古い `server-main.js` は、その ptyHost の下のシェルに、実行中の子のプロセスがあるときだけ止めない（一覧に `protected` として出す）。シェルの子が無いとき、または子が `tmux` のクライアントだけのときは、1 回目と同じく止める。`--include-terminals` を付けたときは、これまでどおり止める。
- 本物のプロセスを使うテストに足す: 親を失った拡張の下の言語サーバーを模したプロセスは止まり、agent の名前のプロセスは残ること。ptyHost の下のシェルに長く眠る子があるときは古い server が残り、子が無いとき・tmux のクライアントを模した子だけのときは止まること。
- 文書（devcontainer の説明）と対応結果の「CHANGELOG に書く事項」を、この動きに合わせる。
- 整形・lint（ESLint は、新しく足したテストのファイルも含めて流す。型にしか使わない import は `import type` にする）・ShellCheck・関係するテストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 5. 対応結果

- 2 回目の対応として、`cli:templates/devcontainer/kill-stale-vscode.sh` の agent 名を先頭の配列 1 か所に集約した。実行ファイル名が `claude`・`codex`・`agy`・`copilot`・`opencode` のプロセスとその子孫を保護する。Node.js のエントリーポイント（同名の `.js`・`.cjs`・`.mjs` も含む）も判定し、単に引数に agent 名を含むプロセスとは区別する。親を失った言語サーバーなどは、接続が無ければ停止する。
- ptyHost とその子孫の保護は維持し、その配下のシェルに tmux 以外の子が動いていれば、古い `server-main.js` 自身も `protected` として表示する。子が無い場合、または子が tmux クライアントだけの場合は古い server を停止する。`--include-terminals` はこれらの保護を解除する。
- 最新 server・接続中ツリーの保持、接続確認不能時の見送り、`--dry-run`・`--list` は維持した。`scaffold.ts` は正本テンプレートを配り、自動実行は引数なしのため変更不要。既存の配布内容一致・自動実行引数の統合テストも維持した。
- Linux 向け実プロセス統合テストに、子あり・子なし・tmux のみのターミナル、親を失った言語サーバー、5 種の agent 名の直接起動と Node.js 起動を追加した。agent の子孫の保持と明示指定時の停止、server の保護表示、一覧・接続状態の保護も確認する構成とした。PID は fixture のみに限定し、経過時間・socket 状態・孤児の PPID 1 はアダプターで再現する。Linux 以外はスキップする。
- devcontainer のコマンドリファレンスと運用ガイドを更新した。Bash 構文検査・ShellCheck、変更ファイルの Prettier 整形・Markdown lint、カタログ検証はいずれも成功した。カタログには対象外の製品文書の参照先未検出・sample 未宣言の警告が残る。共通 lint（新しいテストを含む ESLint）、型検査、単体テストは親 runner に委ねる。
- 再開時に、一覧などのコマンド表示を 110 文字で切る処理を除き、`ps -ww` で取得時の幅制限も避けた。統合テストの一覧検査は、長い `server-main.js` のパス全体が出ることを確認する形に強めた。
- 前回の sandbox 実行では PID と `/proc` の不整合により統合テストがタイムアウトしたが、2026-12-22 の再開指示で、オーケストレーターが作業ツリーで `npx vitest run --config vitest.integration.config.ts tests/src/devcontainer/kill-stale-vscode.integration.test.ts` を実行し、4 件すべて成功したと確認された。最新の指示に従い sandbox での再実行は行わず、この成功結果をもって対応完了とする。

### CHANGELOG に書く事項

- 区分: Fixed
- 文案: devcontainer 接続時の旧 VS Code Server 整理で、実行中の子を持つターミナルの server と、ptyHost・agent CLI（claude・codex・agy・copilot・opencode）およびその子孫を既定で保護。子が無いターミナルや tmux クライアントだけの場合は旧 server を整理し、親を失った言語サーバーなどは停止対象に戻す。保護対象を含む停止は手動の `--include-terminals` 指定時だけにする。

オーケストレーターの確かめ（2026-12-21 未明）: 1 回目で通った。既定では古い server-main.js と bootstrap-fork の extensionHost・fileWatcher だけを止め、ptyHost とその子孫、拡張の下（/extensions/）から起動したプロセスとその子孫は「protected」として一覧に出すだけになった。--include-terminals で従来どおりまで止める。--dry-run・--list は保ち、--dry-run と --include-terminals は併用できる。Linux で本物のプロセスの木を作る統合テストを足し、親の検証（lint・typecheck・単体・統合テスト）はすべて通った。cli の develop に --no-ff で取り込んだ。indie に見てもらう点: (1) 拡張の下のプロセスを広く守るため、親を失った言語サーバーなども既定では止めなくなった。溜まる問題の一部が戻りうる。守る対象を agent の CLI（claude・codex など）に絞るかを決める。(2) 古い server-main.js を止めたとき、その子の ptyHost が親を失って自分から終わるか（ターミナルが閉じるか）は、本物の VS Code では確かめていない。ptyHost の下に生きたシェルがある古い server は止めない、とするかを決める。

オーケストレーターの確かめ（2026-12-22、2 回目）: 1 回目の再開前は、--list がコマンド行を 110 文字で切るため統合テスト 4 件が落ちた。executor が表示の切り詰めを外し、ps -ww で読むように直した。統合テストは sandbox で流せないため、オーケストレーターが作業ツリーで流して 4 件とも通ることを確かめた。差分は対応方針の 2 回目どおり（agent の名前の一覧を先頭の 1 か所に置き、node の起動も実行ファイル名で判定。tmux のクライアント以外の子を持つ ptyHost の古い server は守り、親を失った言語サーバーは止める）。cli の develop に --no-ff で取り込んだ（9f5fa65）。この devcontainer での --dry-run は「no stale processes」。残り: VS Code の更新の後、本物の古い server で --dry-run の止める対象を indie が見る。

## 6. 関連ドキュメント

- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
- [[specdojo:remote-host-development-guide|リモートホスト開発ガイド]]
