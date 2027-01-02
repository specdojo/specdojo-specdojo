---
specdojo:
  id: prj-0001:pjr-9tqj-devcontainer-auto-host-port
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: review
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T05:07:22Z"
  derived_from:
    - PJR-MCVQ
---

# PJR-9TQJ 文書サイトのホスト側のポートを、起動スクリプトが自動で選ぶ

## 1. 概要

devcontainer.json にホスト側の番号を固定せず、コンテナを作るときに起動スクリプトが空いている番号を選んで渡す

## 2. 入力

- indie の決定（2027-01-02）: Dev Container は残す。VS Code はほとんど使わず参照用なので、VS Code がつながっている間しか動かない `forwardPorts` は採らない。起動スクリプトが空きを選ぶ形にし、0.24.0 に入れる
- 今の問題: 生成時に選んだ番号が `devcontainer.json` に入り Git で共有される。後からその番号が埋まるとコンテナが起動しない
- 確かめた事実: `@devcontainers/cli` 0.93.0 は、`appPort` の文字列の中の変数（`localEnv`、既定値つき）を置き換える。偽の docker を使い、指定なしで 5173、環境変数に 5180 を渡すと 5180 が `docker run -p` に渡ることを specdojo-orchestrator が確かめた（2027-01-02）。VS Code からの起動は未確認
- 実機の Docker はこのコンテナに無い。実機の確認は indie が Mac で行う

## 3. 完了条件

- 生成する `devcontainer.json` の `appPort` が `127.0.0.1:${localEnv:SPECDOJO_DOCS_PORT:5173}:5173` の形で、選んだ番号がどの生成ファイルにも入らない。公開先は `127.0.0.1` だけである。
- `--devcontainer-port`・`--host-port` で番号を指定したときは、今までどおりその番号を固定して書く。番号を固定した既存の `devcontainer.json` を、作り直すときに黙って変えない。
- 起動スクリプト（`remote-host/devcontainer-tmux.sh`）が、コンテナを作るときに、5173 から順に、待ち受けも、ほかのコンテナ（停止中を含む）の割り当ても無い番号を選んで渡す。`SPECDOJO_DOCS_PORT` が設定済みならそれを使う。番号を固定した設定や、文書サイトを公開しない設定では、選ばない。
- 起動スクリプトが、つなぐ前に、実際に公開している番号を Docker から調べて URL を表示する。SSH 越しのときの `LocalForward` の書き方も分かる。
- 停止中のコンテナの番号が埋まっていて起動できないときは、理由と作り直しのコマンドを示して終わる。自分では削除も作り直しもしない。
- macOS の bash 3.2 と標準の道具だけで動く。空きを調べる道具が無いときは、5173 で続け、調べられなかったことを示す。
- 偽の docker を使うテストで、空きの選択・指定の優先・固定の設定・起動の失敗・URL の表示を確かめている。
- 環境構築ガイド・常時稼働ホスト運用ガイド・コマンドリファレンス（日本語・英語）と、`init`・`doctor`・`update` の案内の文が合っている。既存の project の切り替え方と、常に同じ番号にしたいとき（SSH の転送など）の方法を書いてある。
- `CHANGELOG.md` の未公開の節に書いてある。このリポジトリの `.devcontainer/` は変えていない。全テストは親の検証で確かめる。
- Mac で 2 つの project のコンテナを続けて作り、両方の文書サイトが開けることを indie が確かめる。手順を対応結果に書く。この確認が済むまで close しない。

## 4. 作業内容

| No  | 作業                               | 担当  | 状態 | メモ                                                                                          |
| --- | ---------------------------------- | ----- | ---- | --------------------------------------------------------------------------------------------- |
| 1   | 生成する設定と起動スクリプトを直す | DEV   | done | `cli` の雛形・`scaffold`・起動スクリプトを直した                                              |
| 2   | テスト・ガイド・CHANGELOG を直す   | DEV   | done | 日本語と英語の 3 文書ずつと `CHANGELOG.md` を直した。全テストは親の検証で確かめる             |
| 3   | Mac の実機で確かめる               | indie | open | 実機の Docker がコンテナに無く、executor では行えない。手順は「Mac の実機での確かめ方」にある |

## 5. 対応結果

### 5.1. 実施内容

- 番号の指定が無いとき、`devcontainer.json` の `appPort` を `127.0.0.1:${localEnv:SPECDOJO_DOCS_PORT:5173}:5173` にし、`portsAttributes` と `ssh-config.sample` にも番号を書かない。
- `--devcontainer-port`・`--host-port` の番号は、今までどおり固定して書く。既存の固定の番号は `--force` でも保ち、切り替え方を画面に示す。`update` は番号の違いを差分に出さない。
- 起動スクリプトは、コンテナを作るときに `SPECDOJO_DOCS_PORT` か、5173 から 5199 までの空いている番号を渡す。空きは `ss`、無ければ `netstat` と、全コンテナ（停止中を含む）の割り当てで調べる。どちらの道具も使えなければ、その旨を示して 5173 で続ける。
- 起動スクリプトは、tmux に入る前に Docker が実際に公開している番号で URL を示す。SSH 越しなら `LocalForward` の行も示す。
- 停止中のコンテナを起動できないときと `devcontainer up` が失敗したときは、理由と作り直しのコマンドを示して終わる。コンテナは消さない。
- 環境の準備ガイド・常時稼働ホスト運用ガイド・コマンドリファレンス（日本語・英語）と `init` の説明を合わせ、既存の project の切り替え方と番号を固定する方法を書いた。`doctor` には番号の案内の文が無く、直していない。

### 5.2. Mac の実機での確かめ方

この確認が済むまで close しない。この変更を含む `specdojo` を入れた project を 2 つ（A と B）用意し、Mac の端末で行う。それぞれに、tmux を含む Dev Container の設定と文書サイトがあること。

1. A と B の `.devcontainer/devcontainer.json` の `appPort` が、どちらも `127.0.0.1:${localEnv:SPECDOJO_DOCS_PORT:5173}:5173` であることを見る。固定の番号なら、環境の準備ガイドの「文書サイトのホスト側の番号」の手順で切り替える。コンテナがあれば、中の作業が終わっていることを確かめて消す。
2. A で `/bin/bash .specdojo/host/devcontainer-tmux.sh .` を流す（macOS 標準の bash 3.2 を使う）。番号と URL が表示され、tmux に入る。中で `npx specdojo-docs-site dev . --host 0.0.0.0 --port 5173` を起動し、`Ctrl-b d` で抜ける。
3. B でも同じことをする。A と違う番号が表示されることを見る。
4. ブラウザで、表示された 2 つの URL を開き、A と B の文書サイトがそれぞれ出ることを見る。
5. B のコンテナを `docker stop` で止め、B の番号を `python3 -m http.server <B の番号> --bind 127.0.0.1` などで埋めてから、B の起動スクリプトを流す。理由と作り直しのコマンドが出て、コンテナが残っていることを見る。終わったら番号を空け、もう一度流して入れることを見る。

### 5.3. 残課題

- 上の実機の確認（indie）。
- VS Code から直接作るときに `SPECDOJO_DOCS_PORT` が渡るかは確かめていない。ガイドには、`devcontainer up` と同じ扱いとして書いた。

### 5.4. specdojo-orchestrator の確かめ（2027-01-02）

- 生成する設定・起動スクリプト・画面の文の差分を読んだ。番号は生成ファイルに入らず、コンテナを自分で消す処理も無い。
- 実機の確認を 1 つのコマンドで行うスクリプトを、手元の `tmp/orchestrator/port-check/check.sh` に作った。使い捨てのコンテナ 2 つで、番号が分かれること、両方のページが開けること、番号が埋まったときに案内して終わること、空ければ入れることを見る。偽の Docker では、スクリプトの 4 つの確認が通った。本物の Docker ではまだ流していない。
- このスクリプトは `specdojo` が生成した Dev Container 全体と文書サイトは使わない。起動スクリプトの動きだけを確かめる。

## 6. 関連ドキュメント

- [[specdojo:environment-setup-guide|環境の準備ガイド]]
- [[specdojo:remote-host-development-guide|常時稼働ホスト運用ガイド]]
- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
