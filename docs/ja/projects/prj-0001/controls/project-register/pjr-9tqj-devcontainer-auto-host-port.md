---
specdojo:
  id: prj-0001:pjr-9tqj-devcontainer-auto-host-port
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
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

- _TODO_: 完了と判断できる具体的な条件を記載する。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
