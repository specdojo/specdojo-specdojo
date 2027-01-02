---
specdojo:
  id: prj-0001:pjr-9tqj-devcontainer-auto-host-port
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
  registered_at: "2027-01-02T05:07:22Z"
  block_reason: "executor rate limit reached; rate limit fallback: opus-executor -> sonnet-executor at 2027-01-02T05:19:44.809Z"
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

| No  | 作業                               | 担当  | 状態 | メモ |
| --- | ---------------------------------- | ----- | ---- | ---- |
| 1   | 生成する設定と起動スクリプトを直す | DEV   | open | -    |
| 2   | テスト・ガイド・CHANGELOG を直す   | DEV   | open | -    |
| 3   | Mac の実機で確かめる               | indie | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
