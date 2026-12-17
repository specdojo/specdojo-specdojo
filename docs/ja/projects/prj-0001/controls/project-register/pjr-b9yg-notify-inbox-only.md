---
specdojo:
  id: prj-0001:pjr-b9yg-notify-inbox-only
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T21:33:01Z"
  due_on: "2026-12-24"
  block_reason: "parent validation failed: cli:test-unit"
---

# PJR-B9YG 登録簿の変化の通知を、既定ではほかの project とほかの人からの起票だけにする

## 1. 概要

自分の project の記帳でも通知が来るため、ほかの project からの依頼だけを知らせる選択を足し、通常の project の既定にする

## 2. 入力

- 利用者の承認（indie、2026-12-18）: 通常の project は受信箱に新しく入った項目だけ、統括は今までどおり全部を既定にし、0.19.0 に入れる
- 利用者の追加の希望（indie、2026-12-18）: 同じ project をほかの人が編集して起票したものも、通知で分かりたい
- ローカルとリモートの差分を条件にする案は採らない。同じ Git を共有する project からの起票は両方に同時に入り、差分が出ないため

## 3. 完了条件

この項目で「依頼」は、受信箱に新しく載った項目（ほかの project からの起票）と、同じ project へほかの人が新しく起票した項目を指す。

- `orchestrator attach` に `--notify <requests|all>` がある。`requests` は依頼だけ、`all` は今と同じすべての変化を通知する。省いたときは、通常の project が `requests`、統括の project（`coordinator.manages` を持つ）が `all` になる。ほかの値は、起動の前に終了コード 1 で止まる。
- 「ほかの人の起票」は、個票を足した commit の作成者（author）のメールが、手元の Git の `user.email` と違うことで見分ける。自分と、自分の手元で動く agent・オーケストレーターの起票は数えない。`user.email` が無いときは見分けられないため、案内を 1 行出して受信箱だけを数える。メールと名前は、通知・一覧・JSON・カーソル・ログのどれにも出さない。
- ほかの人の状態の遷移（着手・完了など）は `requests` では通知せず、`all` で通知する。
- 両方に当てはまる項目は 1 件と数える。
- ほかの人の起票に気づけるよう、`attach` の監視が、`sync`（互換の `register_sync` を含む）の専用ブランチだけを決まった間隔でリモートから取る。`--fetch-interval <duration>`（既定 5 分、`0` で取らない）で変えられる。`sync` が無効な project では取らない。
- その取り込みは、リモート追跡の ref だけを更新し、作業ツリー・手元のブランチ・`FETCH_HEAD` を変えない。記帳・`branch-merge`・`exec run` の取り込みと重なっても、どちらも失敗させない。認証の入力を端末に求めず、時間の上限がある。失敗しても TUI と通知を止めず、案内は続けて失敗する間に 1 回だけ出す。
- `--no-notify` では取り込みもしない。`--no-notify` と利用上限の後の再開の合図の今の動きは変えない。`--no-notify` と `--notify <値>` を両方渡したときの扱いを決め、文書とテストに書く。
- `requests` では、依頼ではない変化だけのときに待ち受けに何も入れない。まとめの時間（`--coalesce`）も、依頼を見つけてから数える。
- `register changes` に `--only requests` がある。一覧は依頼だけになり、受信箱かほかの人の起票かが分かる。ほかの変化の件数を 1 行で示し、JSON でも分かる。省いたときの出力と終了コードは変えない。`register changes` は今と同じくリモートから取らない。
- `--only requests` で読むと、カーソルは今と同じく読んだ位置まで進む。`--no-ack` なら進まない。
- `requests` の通知の文面は件数・ラベル・確かめるコマンド（`register changes --project <id> --only requests`）だけで、項目の題・本文・主体を入れない。1 行で `[specdojo]` から始まる。`all` の文面は変えない。
- 次の場合のテストがある: 同じ Git の中で届いたほかの project からの起票、リモートから取り込んで届いた同じ project のほかの人の起票、自分の起票、自分の agent の遷移、ほかの人の遷移、`user.email` が無い、取り込みの失敗と時間切れ、記帳との同時の取り込み。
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
