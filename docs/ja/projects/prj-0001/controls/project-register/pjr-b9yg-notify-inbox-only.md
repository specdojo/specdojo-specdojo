---
specdojo:
  id: prj-0001:pjr-b9yg-notify-inbox-only
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T21:33:01Z"
  due_on: "2026-12-24"
---

# PJR-B9YG 登録簿の変化の通知を、既定では受信箱の項目だけにする

## 1. 概要

自分の project の記帳でも通知が来るため、ほかの project からの依頼だけを知らせる選択を足し、通常の project の既定にする

## 2. 入力

- 利用者の承認（indie、2026-12-18）: 通常の project は受信箱に新しく入った項目だけ、統括は今までどおり全部を既定にし、0.19.0 に入れる
- ローカルとリモートの差分を条件にする案は採らない。同じ Git を共有する project からの起票は両方に同時に入り、差分が出ないため

## 3. 完了条件

- `orchestrator attach` に `--notify <inbox|all>` がある。`inbox` は受信箱に新しく載った項目だけ、`all` は今と同じすべての変化を通知する。省いたときは、通常の project が `inbox`、統括の project（`coordinator.manages` を持つ）が `all` になる。ほかの値は、起動の前に終了コード 1 で止まる。
- `--no-notify` の意味（通知も再開の合図も入れない）と、利用上限の後の再開の合図の動きは変えない。`--no-notify` と `--notify <値>` を両方渡したときの扱いを決め、文書とテストに書く。
- `inbox` では、新規・遷移だけの変化で待ち受けに何も入れない。まとめの時間（`--coalesce`）も、受信箱の変化を見つけてから数える。
- `register changes` に `--only inbox` がある。一覧は受信箱の変化だけになり、ほかの変化の件数を 1 行で示す。JSON でもほかの件数が分かる。省いたときの出力と終了コードは変えない。
- `--only inbox` で読むと、カーソルは今と同じく読んだ位置まで進む。`--no-ack` なら進まない。
- `inbox` の通知の文面は件数・ラベル・確かめるコマンド（`register changes --project <id> --only inbox`）だけで、項目の題・本文・主体を入れない。1 行で `[specdojo]` から始まる。`all` の文面は変えない。
- ほかの project からの起票が、起票元の CLI から同じ Git の中で届いた場合と、リモートから取り込んで届いた場合の両方で通知される。自分の project の起票・agent の遷移では通知されない。それぞれテストがある。
- `command-reference` と `coordinator-orchestrator-guide` の「register の変化の通知」、`orchestrator-operation-guide` の説明を合わせている。オーケストレーターの指示の本文は変えず、直す必要があれば文案を対応結果に書く。
- `CHANGELOG.md`・依存・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に、既定が変わることを含む文案を書く。
- 型検査・テスト・lint は親の検証で確かめる。executor は、流していないコマンドを検証の欄に書かない。実際の TUI での確かめはオーケストレーターが行う。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
