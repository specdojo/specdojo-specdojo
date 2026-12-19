---
specdojo:
  id: prj-0001:pjr-b9yg-notify-inbox-only
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-17T21:33:01Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-19T04:36:25Z"
  conclusion: 登録簿の変化の通知に、ほかの project とほかの人からの起票だけを知らせる選択を足し、通常の project の既定にした実装と単体テストを確かめた。実際の TUI での確かめは PJR-DKMN に移した。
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

| No  | 作業                                                                                       | 担当               | 状態 | メモ                                                                                                            |
| --- | ------------------------------------------------------------------------------------------ | ------------------ | ---- | --------------------------------------------------------------------------------------------------------------- |
| 1   | 依頼の判定（受信箱とほかの人の起票）と `register changes --only requests` を足す           | DEV（executor）    | done | `cli:src/register/requests.ts`・`changes-command.ts`・`changes.ts`                                              |
| 2   | `orchestrator attach` に `--notify <requests\|all>`・`--fetch-interval` と通知の文面を足す | DEV（executor）    | done | `cli:src/orchestrator/attach.ts`・`attach-notify.ts`・`attach-watch*.ts`・`commands/orchestrator.ts`            |
| 3   | 専用ブランチの取り込み（リモート追跡の ref だけを、記帳と同じロックの中で進める）          | DEV（executor）    | done | `cli:src/orchestrator/attach-fetch.ts`・`shared/register-branch.ts`                                             |
| 4   | テストを足す                                                                               | DEV（executor）    | done | 結合テスト 2 本と `attach.test.ts`。型検査・テスト・lint は親の検証で確かめる                                   |
| 5   | 文書（`command-reference`・2 つのガイド）を合わせる                                        | DEV（executor）    | done | 指示の本文は変えず、文案を対応結果に書いた                                                                      |
| 6   | 実際の TUI での確かめ                                                                      | オーケストレーター | done | 実際の TUI での確かめは PJR-DKMN に移した（attach が experimental のため 0.19.0 の後。indie の判断 2026-12-19） |

## 5. 対応結果

### 5.1. 実施内容

完了条件の「依頼」を、受信箱に新しく載った項目と、同じ project へほかの人が新しく起票した項目として実装した。

- `register changes --only requests`: 依頼だけを一覧にし、`source` の列で受信箱（`inbox from <起票元>`）とほかの人の起票（`other author`）を分ける。ほかの変化は `Other changes not listed: N (new …, transition …)` の 1 行で示し、JSON は `only`・`counts`（`total`・`inbox`・`other_author`）・`other_changes`・`projects[].author_check`・`requests` を持つ。両方に当てはまる項目は 1 件で、`inbox` に数える。`--only` を省いたときの出力と終了コードは変えていない。カーソルは今と同じく読んだ位置まで進み、`--no-ack` では進まない。ほかの値は終了コード 1。
- ほかの人の起票: 個票か event のファイルを最初に足した commit の作成者のメール（`git log --diff-filter=A`、前に読んだ commit から後に絞り、無ければ全履歴）を、手元の `user.email` と比べる（大文字と小文字は区別しない）。題を変えて個票の名前が変わっても、最初に足した人を見る。`user.email` が無いときは stderr に 1 行案内し、受信箱だけを数える。メールと名前は比べるためだけにメモリに持ち、結果・一覧・JSON・カーソル・案内のどれにも出さない。監視のプロセスは、同じ項目の作成者を 2 回読まない。
- `orchestrator attach --notify <requests|all>`: 省いたときは、`coordinator.manages` を持つ統括が `all`、ほかは `requests`。`requests` では依頼ではない変化だけのときは何も入れず、`--coalesce` も依頼を見つけてから数える。文面は `[specdojo] register に依頼 N 件（受信箱 a・ほかの人の起票 b、<ラベル> N）。読み取りだけ: specdojo register changes --project <id> --only requests` の 1 行で、題・本文・主体を入れない。`all` の文面は変えていない。
- `--no-notify` と `--notify <値>` の両方を渡したときは、順序によらず、TUI を起動する前に終了コード 1 で止まる（どちらを優先するか分からない指定を黙って受け入れないため）。`--notify` のほかの値と、`--fetch-interval` の誤りも同じ。`--no-notify` では取り込みもしない。`--no-notify` と再開の合図の今の動きは変えていない。
- 取り込み: `sync`（`register_sync` を含む）の専用ブランチだけを、起動のときと `--fetch-interval`（既定 `5m`、`0` で取らない）ごとに取る。統括では管理する各 project の専用ブランチを取る。`ls-remote` で先端を見て、進んでいるときだけ `fetch --refmap= --no-write-fetch-head --no-tags --no-prune` でオブジェクトだけを取り、`refs/remotes/<remote>/<branch>` は記帳と同じロック（ブランチのロックとリポジトリのロック）の中で `update-ref` の比較つきで進める。待つ間に記帳が先へ進めていれば戻さない。ロックを持ったまま別のロックを待たず、記帳を待たせない。
- 取り込みの子プロセスは別のセッション（POSIX ではプロセスグループ）で動かし、`GIT_TERMINAL_PROMPT=0`・`GCM_INTERACTIVE=never`・`SSH_ASKPASS_REQUIRE=never` を渡し、SSH のコマンドが `ssh` のときは `-oBatchMode=yes` を足す。1 回の上限は 60 秒で、時間切れと TUI の終わりでグループごと止める。失敗の案内は、新しく失敗し始めた project があるときだけ 1 行出し、Git の出力（URL を含みうる）は入れない。
- カーソルが無い初回に、すでにリモートにあった項目を新しい変化と数えないよう、最初の確認は最初の取り込みの後に行う。

### 5.2. 成果物

- `cli:src/register/requests.ts`（新規）: 依頼の判定・表の形・`user.email` の案内。
- `cli:src/orchestrator/attach-fetch.ts`（新規）: 専用ブランチの取り込み。
- `cli:src/register/changes-command.ts`・`cli:src/register/changes.ts`: `--only requests`、表の描画の共通化。
- `cli:src/orchestrator/attach.ts`・`attach-notify.ts`・`attach-watch.ts`・`attach-watch-process.ts`・`cli:src/commands/orchestrator.ts`: `--notify`・`--fetch-interval`・文面・既定の解決。
- `cli:src/shared/register-branch.ts`: `tryInRegisterBranchLocks` と、別のリポジトリの専用ブランチを解決する引数。
- テスト: `cli:tests/src/register/requests.integration.test.ts`（同じ Git の中のほかの project からの起票、自分の起票、自分の agent の遷移、ほかの人の遷移、題の変更、merge で届いた起票、`user.email` が無い）、`cli:tests/src/orchestrator/attach-fetch.integration.test.ts`（リモートから取り込んで届いたほかの人の起票、ref だけが変わること、`register_sync`、`sync` が無効、取り込みの失敗、時間切れ、記帳との同時の取り込み、端末に認証を求めない環境）、`cli:tests/src/orchestrator/attach.test.ts`（文面、まとめの時間、既定、取り込みの間隔と失敗、`--no-notify` と `--fetch-interval 0`、引数の誤り）、`cli:tests/helpers/register-requests-fixture.ts`。
- 文書: [[specdojo:command-reference|コマンドリファレンス]] の `register changes`・`orchestrator attach`、[[specdojo:coordinator-orchestrator-guide|統括オーケストレーター設計ガイド]] の「register の変化の通知」、[[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]] の `attach` の説明。

### 5.3. 検証

- 型検査・テスト・lint は親の検証で確かめる。executor は Prettier の整形だけを流した。
- 1 回目の親の検証で、`cli:src/orchestrator/attach-fetch.ts` の git の起動が `gitEnvironment()` から環境を作っておらず、`tests/src/shared/git-environment-isolation.test.ts` が失敗した。起動の環境を `gitEnvironment()` から作り、その上に認証の入力を止める設定を重ねるように直した。同じログでほかの失敗は無かった（1 failed / 6378 passed）。

### 5.4. CHANGELOG に書く事項

```text
### Changed
- orchestrator attach: 通知の既定を、通常の project では「依頼」（受信箱に新しく載ったほかの project からの起票と、同じ project へほかの人が起票した項目）だけにしました。統括の project（coordinator.manages を持つ）は今までどおりすべての変化を通知します。今までの通知に戻すには --notify all を付けます。ほかの人の起票は、個票を足した commit の作成者のメールと手元の Git の user.email を比べて見分けます。
- orchestrator attach: 登録簿の専用ブランチ（sync・register_sync）を、起動のときと --fetch-interval（既定 5m、0 で取らない）ごとにリモートから取ります。更新するのはリモート追跡の ref だけで、認証の入力を端末に求めません。--no-notify では取りません。

### Added
- register changes --only requests: 依頼だけを一覧にし、ほかの変化は件数だけを示します。
```

### 5.5. 残る確かめと申し送り

- 実際の TUI での確かめ（オーケストレーター）: `npm run orch:opus:attach` で起動し、自分の記帳では通知が入らないこと、ほかの project からの起票と、別の人（別のメール）が専用ブランチへ push した起票で `register に依頼` の 1 行が入ることを確かめる。
- オーケストレーターの指示の本文の文案（本文は変えていない）: 「セッションの途中（登録簿の通知）」の行の「`npx specdojo register changes --project <project-id>` で中身を読み」を、「通知の 1 行が示すコマンド（`--only requests` が付くことがある）で中身を読み」に直す。`[specdojo]` で始まる 1 行は「register の変化か依頼の件数を伝える」とする。
- _ASSUMPTION_: 自分の手元の agent・オーケストレーターの commit は、手元の `user.email` で作られることを前提にしている。exec の agent が別の作成者で commit する設定では、その起票をほかの人の起票と数える。
- `requests` で通知が入らない間はカーソルが進まないため、監視が読み比べる範囲が少しずつ広がる。作成者は監視のプロセスの中で覚えて 2 回は読まないが、長いセッションで重くなるようなら、依頼ではない変化だけのときにカーソルを進める案を別に検討する。

## 6. 関連ドキュメント

- [[specdojo:command-reference|コマンドリファレンス]]: `register changes`・`orchestrator attach` の仕様。
- [[specdojo:coordinator-orchestrator-guide|統括オーケストレーター設計ガイド]]: 「register の変化の通知」の設計。
- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]: `attach` の使い方。
