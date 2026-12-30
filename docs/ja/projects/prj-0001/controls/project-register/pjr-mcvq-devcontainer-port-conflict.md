---
specdojo:
  id: prj-0001:pjr-mcvq-devcontainer-port-conflict
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-30T14:18:50Z"
  due_on: null
  completed_at: "2026-12-30T16:19:29Z"
  conclusion: Dev Container のホスト側のポートを空きから選び、指定もできるようにした
---

# PJR-MCVQ 2 つ目のリポジトリの Dev Container が、ポート 5173 の重なりで起動しない問題を直す

## 1. 概要

init --devcontainer が、どのリポジトリでもホストの 5173 番を固定で公開するため

## 2. 入力

- 2026-12-30 に indie が、別のリポジトリで init --devcontainer を使い、起動に失敗した。エラーは Bind for 127.0.0.1:5173 failed: port is already allocated
- ひな形は appPort を 5173 の固定で書き、番号を選ぶ指定は無い。場所は cli:templates/devcontainer/devcontainer.json と cli:src/devcontainer/scaffold.ts
- 回避策は、appPort を 127.0.0.1:5183:5173 の形の文字列にし、失敗したコンテナを作り直すこと

## 3. 完了条件

- 2 つ目のリポジトリで Dev Container を作っても、ホスト側のポートの重なりで起動に失敗しない。重ならない番号を選ぶ方法と、選べないときの案内がある
- `init --devcontainer` と `devcontainer scaffold` で、ホスト側の番号を指定できる。指定が無いときに空いている番号を選ぶ場合は、選んだ番号と理由を表示する
- ホスト側だけを変え、コンテナの中の番号は 5173 のままにする。公開の範囲は `127.0.0.1` に限る
- 生成される SSH 設定のサンプルと `portsAttributes` が、選んだ番号に合っている
- 今ある Dev Container の設定は変わらない。`--dry-run` と、コンテナの中で実行した場合の扱いを決め、理由を対応結果に書いている
- 日本語と英語のガイドに、重なったときのエラーの文、直し方、失敗したコンテナの作り直し方を足している
- 上の動きを自動テストで確かめている。検査とテストの全体は親の検証で確かめる
- 「CHANGELOG に書く事項」に区分と文案を書いている

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                             |
| --- | -------------------------------------- | ---- | ---- | -------------------------------- |
| 1   | 番号の選び方を決めて実装し、テストする | DEV  | done | テストの実行は親の検証で確かめる |
| 2   | ガイドに直し方を足す                   | DEV  | done | 日本語と英語                     |

## 5. 対応結果

実施内容（`cli` リポジトリ）:

- 番号は、指定（`init --devcontainer-port`、`devcontainer scaffold --host-port`）、今の `devcontainer.json` の番号、5173 から 5199 の空き番号の順に決め、番号と理由を表示する。空きは、待ち受けの確認と、ほかのフォルダのコンテナ（停止中を含む）の割り当てで判定する。空きが無ければ 5173 を書いて指定を案内し、指定した番号が使用中なら警告する（`src/devcontainer/host-port.ts`）。
- コンテナの中は 5173 のまま、公開先は `127.0.0.1` だけにする。5173 のときの出力は従来と同じ `[5173]` で、ほかの番号は `127.0.0.1:<port>:5173` にする。
- SSH 設定サンプルの `LocalForward` はホスト側の番号にする。`portsAttributes` のキーはコンテナの中の番号を指すため 5173 のままにし、表示名に `(host port <port>)` を足す。
- 今ある設定を変えないため、`.devcontainer/` があれば `--force` なしでは何も書かず、`--force` でも指定が無ければ今の番号を保つ。`update` の比較も今の番号で描画する。
- `--dry-run` は、実際の実行前に番号を確かめられるように、同じ判定と理由を表示して書き込まない。
- コンテナの中ではホストの使用状況が見えないため調べず、指定が無ければ今の番号か 5173 にして、その旨を表示する。
- 日本語と英語の環境の準備ガイド（エラーの文・直し方・作り直し方）とコマンドリファレンスを更新し、翻訳元の版を合わせた。
- テストは `tests/src/devcontainer/host-port.test.ts` を足し、コマンドの形のスナップショットと既存テストを合わせた。

残課題:

- 実機の Docker で 2 つ目のコンテナが起動することは確かめていない（ホストでの確認が必要）。
- 手で番号を変えた設定は、`update` が表示名と SSH 設定サンプルの差分を示すことがある。

CHANGELOG に書く事項（`cli:CHANGELOG.md` の Unreleased に記載済み）:

- 区分: 不具合修正
- 文案: `init --devcontainer` と `devcontainer scaffold` が、ホストの 5173 番を固定で公開し、2 つ目のリポジトリの Dev Container が起動しないことがある問題を直しました。ホスト側の空いている番号を選んで表示し、`--devcontainer-port`（`init`）と `--host-port`（`scaffold`）で指定もできます。今ある `devcontainer.json` の番号は変わりません（PJR-MCVQ）。

オーケストレーターの確かめ（2026-12-31）:

- 親の検証は 12 件とも通った。1 回目は、テストに残った使っていない import 1 件で止まり、消して再開した。
- 5173 を実際に待ち受けた状態で、別のコンテナの割り当て（5174、`docker inspect` の形の試しのデータ）も避けて 5175 を選ぶこと、使用中の番号の指定に警告が要ると判定することを確かめた。
- `init --devcontainer --devcontainer-port 5183` で、公開先・表示名・SSH 設定のサンプルが 5183 になり、`update` は差分を出さなかった。範囲外の番号と、`--devcontainer` なしの指定は、何も書かずに止まった。
- `hotfix/0.23.3` に取り込んだ。残りは、Docker のあるホストで番号が選ばれ、2 つ目のコンテナが起動することの確かめ。

indie の Mac での確かめ（2026-12-31）:

- 5173 と 5174 が使われている状態で、`devcontainer scaffold --dry-run` が 5175 を選んだ。
- 2 つ目のリポジトリの Dev Container が起動した。直した後の `init` が書くのと同じ `127.0.0.1:<port>:5173` の形を案内し、手で直したもの。新しい `init` で作り直しての起動は試していない。

## 6. 関連ドキュメント

- [[specdojo:environment-setup-guide|環境の準備ガイド]]
- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
