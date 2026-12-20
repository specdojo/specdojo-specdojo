---
specdojo:
  id: prj-0001:pjr-ap49-kill-stale-vscode-terminal-safety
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
  registered_at: "2026-12-20T12:50:44Z"
  due_on: "2026-12-26"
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

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
