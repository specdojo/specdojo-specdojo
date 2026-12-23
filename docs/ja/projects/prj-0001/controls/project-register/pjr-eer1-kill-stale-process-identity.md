---
specdojo:
  id: prj-0001:pjr-eer1-kill-stale-process-identity
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-23T12:21:38Z"
  due_on: "2026-12-31"
  block_reason: "parent validation failed: cli:test-integration"
  derived_from:
    - PJR-AP49
---

# PJR-EER1 kill-stale-vscode.sh が、止める直前に同じプロセスかと接続を確かめ直すようにする

## 1. 概要

3 秒後の SIGKILL の前に確かめているのは PID の存在だけで、番号が使い回されると別のプロセスを止めうる。起動時刻で同じプロセスかを確かめ、SIGTERM の直前に接続も見直す

## 2. 入力

- 0.19.2 の外部のレビュー（ChatGPT、2026-12-23）の指摘。オーケストレーターがコードと照らして当たっていると確かめ、indie が起票を承認した
- 実際の事故は確かめていない。急がない

## 3. 完了条件

- `cli:templates/devcontainer/kill-stale-vscode.sh` は、SIGTERM の 3 秒後に SIGKILL を送る前に、PID だけでなくプロセスの起動時刻（`/proc/<pid>/stat` など）が一覧を取ったときと同じことを確かめ、違うものには送らない。
- SIGTERM を送る直前にも、起動時刻と接続の状態を見直し、一覧を取った後に接続が付いたものや、入れ替わったものを対象から外す。確かめられないときは止めない。
- 守る対象、`--dry-run`・`--list`・`--include-terminals` の動きは変えない。
- 本物のプロセスを使う統合テストに、起動時刻が違うプロセスへ送らないことと、直前に接続が付いた server を止めないことを足す。Linux 以外では飛ばしてよい。sandbox で流せないときは申し送りに書き、オーケストレーターが流す。
- ShellCheck・整形・lint を流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。全件のテストは報告の validations に載せない。
- `CHANGELOG.md` と保護された設定は変えず、対応結果に「CHANGELOG に書く事項」を書く。

## 4. 作業内容

| No  | 作業                         | 担当 | 状態 | メモ |
| --- | ---------------------------- | ---- | ---- | ---- |
| 1   | 起動時刻と接続の見直しを足す | DEV  | open | -    |
| 2   | 統合テストを足す             | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
