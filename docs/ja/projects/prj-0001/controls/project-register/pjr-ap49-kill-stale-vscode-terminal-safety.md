---
specdojo:
  id: prj-0001:pjr-ap49-kill-stale-vscode-terminal-safety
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
  registered_at: "2026-12-20T12:50:44Z"
  due_on: "2026-12-26"
  block_reason: "executor reported incomplete: コマンド表示の110文字制限を除去し、ps -ww と長いパスの出力検査を追加した。静的検査は成功。指定の統合テストは sandbox のプロセス環境で4件ともタイムアウトし、成功確認が残っている。"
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

- `cli:templates/devcontainer/kill-stale-vscode.sh` の既定の停止対象を、旧 server と既知の拡張ホスト・file watcher に限定した。ptyHost 自身とその子孫、拡張ディレクトリから起動した CLI とその子孫、不明なプロセスは保護対象として表示する。ptyHost の停止によるターミナルへの間接的な影響も避けるため、ホスト自身も残す。
- 明示指定の `--include-terminals` で従来の子孫を含めた停止を可能にした。`--dry-run` との併用、`--list`、最新 server・接続中ツリーの保護、接続状態を調べられない場合の見送りを維持した。
- `scaffold.ts` は正本テンプレートをそのまま配布し、自動実行は引数なしのため変更不要。全 preset の配布内容一致と、自動実行に `--include-terminals` が混入しない検査を既存の統合テストへ追加した。
- Linux 向け統合テストに、実 server・拡張ホスト・ptyHost・シェル・長時間 sleep・拡張 CLI を模したプロセスツリーを追加した。実シグナルによる既定の保護と明示指定時の停止、最新 server の保持、接続中・接続確認不能時の見送りを検証する。対象 PID は fixture のみに限定し、経過時間・socket 状態・孤児 CLI の PPID 1 はアダプターで再現する。Linux 以外はスキップする。
- Bash 構文検査・ShellCheck、変更 Markdown の整形・markdownlint、カタログ検証を実施し、いずれも成功した。カタログ検証には対象外の製品文書の参照先未検出・sample 未宣言の警告が残る。単体・統合テスト、型・共通 lint は指定された親 runner の検証に委ねる。

### CHANGELOG に書く事項

- 区分: Fixed
- 文案: devcontainer 接続時の旧 VS Code Server 整理で、ターミナルや拡張 CLI の実行を既定で停止対象から除外。ターミナルを含む停止は手動の `--include-terminals` 指定時だけにし、保護対象を一覧表示する。

オーケストレーターの確かめ（2026-12-21 未明）: 1 回目で通った。既定では古い server-main.js と bootstrap-fork の extensionHost・fileWatcher だけを止め、ptyHost とその子孫、拡張の下（/extensions/）から起動したプロセスとその子孫は「protected」として一覧に出すだけになった。--include-terminals で従来どおりまで止める。--dry-run・--list は保ち、--dry-run と --include-terminals は併用できる。Linux で本物のプロセスの木を作る統合テストを足し、親の検証（lint・typecheck・単体・統合テスト）はすべて通った。cli の develop に --no-ff で取り込んだ。indie に見てもらう点: (1) 拡張の下のプロセスを広く守るため、親を失った言語サーバーなども既定では止めなくなった。溜まる問題の一部が戻りうる。守る対象を agent の CLI（claude・codex など）に絞るかを決める。(2) 古い server-main.js を止めたとき、その子の ptyHost が親を失って自分から終わるか（ターミナルが閉じるか）は、本物の VS Code では確かめていない。ptyHost の下に生きたシェルがある古い server は止めない、とするかを決める。

## 6. 関連ドキュメント

- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
- [[specdojo:remote-host-development-guide|リモートホスト開発ガイド]]
