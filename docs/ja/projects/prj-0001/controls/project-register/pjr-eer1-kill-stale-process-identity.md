---
specdojo:
  id: prj-0001:pjr-eer1-kill-stale-process-identity
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-23T12:21:38Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-23T14:32:10Z"
  conclusion: 止める直前に、起動時刻と接続を確かめ直すようにした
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

| No  | 作業                         | 担当 | 状態 | メモ                  |
| --- | ---------------------------- | ---- | ---- | --------------------- |
| 1   | 起動時刻と接続の見直しを足す | DEV  | done | ShellCheck は申し送り |
| 2   | 統合テストを足す             | DEV  | done | 実行は親の検証        |

## 5. 対応結果

- `cli:templates/devcontainer/kill-stale-vscode.sh`: 一覧を取る前に `/proc/<pid>/stat` の起動時刻を控え、SIGTERM と SIGKILL の直前に同じ値かを確かめる。違うもの、読めないものには送らない。
- 同スクリプトは SIGTERM の前にプロセスの一覧と接続も取り直す。ツリーのどれか（一覧の後に生まれた子孫を含む）に接続が付いていれば、そのツリー全体を対象から外す。取り直せないときは何も止めない。外した件数は 1 行で表示する。
- 守る対象の判定と、`--dry-run`・`--list`・`--include-terminals` の処理は変えていない。
- `cli:tests/src/devcontainer/kill-stale-vscode.integration.test.ts`: 本物のプロセスへのシグナルの有無を 6 通りで確かめるテストを足した（server に接続、新しい子に接続、SIGTERM 前の入れ替わり、SIGKILL 前の入れ替わり、接続を調べられない、起動時刻を読めない）。PID の使い回しは権限なしに起こせないため、`cat` のアダプターで読み取る起動時刻を変えて再現する。
- 同じテストの判定を直した。SIGKILL の直後に生死を見ていたため、機械が混んでいると落ちていた。止まるはずのプロセスは 50 ミリ秒ごとに最長 10 秒まで消えるのを待ち、止めてはいけないプロセスはその後に生きていることを確かめる。前からあるテストも同じ形にした。
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 直前の見直しを 1 文足した。

### CHANGELOG に書く事項

- 区分: Fixed
- 文案: devcontainer の `kill-stale-vscode.sh` が、シグナルを送る直前に起動時刻と接続を確かめ直すようにした。一覧の後に入れ替わった PID や、接続が付いた server は止めない。

### 残課題

- ShellCheck と、足した統合テストの単独の実行は、executor の環境で実行の許可が下りず流していない。オーケストレーターが `shellcheck templates/devcontainer/kill-stale-vscode.sh` を cli で流す。統合テストは親の検証（`cli:test-integration`）で確かめる。
- `.devcontainer/kill-stale-vscode.sh`（プロジェクト側の配布の写し）は直していない。cli の更新の後に `specdojo update` で取り込む。

## 6. 関連ドキュメント

- [[prj-0001:pjr-ap49-kill-stale-vscode-terminal-safety|PJR-AP49 kill-stale-vscode.sh がターミナルで流している実行を止めうる]]
- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
