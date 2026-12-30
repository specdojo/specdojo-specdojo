---
specdojo:
  id: prj-0001:pjr-mcvq-devcontainer-port-conflict
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-30T14:18:50Z"
  due_on: null
  block_reason: "parent validation failed: cli:lint-ts"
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

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 番号の選び方を決めて実装し、テストする | DEV  | open | -    |
| 2   | ガイドに直し方を足す                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
