---
specdojo:
  id: prj-0001:pjr-wwvv-attach-watch-blocks-relay
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-16T11:32:05Z"
  due_on: null
  completed_at: "2026-12-16T12:38:01Z"
  conclusion: 監視を別のプロセスで動かし、変わった項目だけを読むように直して、cli の develop へ取り込んだ。0.18.0 より後のリリースで届く
  derived_from:
    - PJR-DAD0
  commit_type: fix
  commit_scope: orchestrator
---

# PJR-WWVV orchestrator attach の監視が、登録簿の大きい project で入力と画面の中継を止める不具合を直す

## 1. 概要

attach が 30 秒ごとの register の確認を中継と同じ流れで行うため、登録簿の大きい prj-0001 では確認のたびに約 35 秒、入力とスクロールが止まる。確認を別に動かし、変わった記録だけを読む

## 2. 入力

- 2026-12-16 に利用者が、prj-0001 の orch:opus:attach で文字入力とスクロールが非常に遅く、prj-0002 ではそれほどでもないと報告した
- オーケストレーターの実測（0.18.0、未読の変化 117 件）: 1 回の確認が prj-0001 で 35〜37 秒、prj-0002 で約 0.3 秒。間隔は 30 秒で、確認は同期の処理のため、その間は中継が止まる。既読にすると約 33 ミリ秒になった
- prj-0001 の登録簿は個票 1,669 件・event のファイル 1,669 件で、ref が 3 つあり、うち 2 つは同じ commit を指す。今の作りは、ref の commit が 1 つでも変わると、全 ref の全部を読み直す

## 3. 完了条件

- `orchestrator attach` の監視（register の変化の確認）を、文字と画面の中継と別のスレッドまたは別のプロセスで行う。確認が何秒かかっても、その間の入力は PTY へ、PTY の出力は端末へ遅れずに渡る。確認に数秒かかる監視を使い、その間に入力と出力が中継されることを見るテストがある。
- 前の確認が終わっていない間は、次の確認を始めない（溜めない）。TUI が終わったら確認の途中でも `attach` はすぐに終わり、確認のスレッドまたはプロセスを残さない。それぞれにテストがある。
- 確認が失敗したときは、今までと同じく理由を 1 行出して通知だけを止め、TUI と中継は続ける。確認を別に動かす仕組み自体が起動しないときも同じ扱いにする。
- 確認は、カーソルの commit から変わった個票と event だけを読む。同じ commit を指す ref は 1 度だけ読む。カーソルの commit が無くなっている・履歴がつながらないなど、差分で読めないときは、今までどおり全部を読む。
- `register changes`（表と JSON、`--no-ack` を含む）の結果と、カーソルのファイルの形は今までと変わらない。同じ登録簿について、差分で読んだ結果と全部を読んだ結果（変化の一覧・件数・次のカーソル）が一致することを見るテストがある。新しい項目・状態の遷移・受信箱への追加と受信箱から外れた場合・起票元だけの変更・ref が複数あり進み方が違う場合を含む。
- 統括の project（`coordinator.manages`）で複数の project を見る場合も、同じ読み方で動く。`coordinator collect` と承認の確認の読み方は変えない。
- `specdojo:coordinator-orchestrator-guide` の「register の変化の通知」を、直した内容（別に動かすこと・差分だけを読むこと）に合わせている。`CHANGELOG.md` の Unreleased に、不具合修正として「登録簿が大きいと入力とスクロールが止まる」ことが直ったと利用者に分かる文を足している。
- 直すのは cli の `src/orchestrator/attach.ts`・`src/register/changes.ts`・`src/register/ref-snapshot.ts` と、要るなら同じフォルダーの新しいファイル 1〜2 つ、その単体テスト、上の guide、`CHANGELOG.md` だけとする。依存と `package.json` は変えない。ほかを直す必要が出たら、対応結果に書いて止める。試行のファイルを作らない。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。prj-0001 の大きさの登録簿での実測（未読の変化がある状態で、文字の中継の遅れが 100 ミリ秒以内、1 回の確認が 3 秒以内）は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                                | 担当               | 状態 | メモ                                                  |
| --- | --------------------------------------------------- | ------------------ | ---- | ----------------------------------------------------- |
| 1   | 監視を中継と別のスレッドまたは別のプロセスで動かす  | DEV                | done | 子プロセスで動かし、`attach` が終わるまで使い回す     |
| 2   | 変わった個票と event だけを読む                     | DEV                | done | ファイルの object ID を比べて、変わった項目だけを読む |
| 3   | prj-0001 の登録簿で中継の遅れと確認の時間を実測する | オーケストレーター | done | 確認は 0.24〜0.41 秒、中継の遅れは最大 4 ミリ秒       |

## 5. 対応結果

### 5.1. 実施内容

- 監視を、`attach` が `fork` で起動する子プロセスへ移した。スレッドではなくプロセスにしたのは、Git を同期で待っている途中でも `SIGKILL` ですぐに終わらせられるため。
- 前の確認が終わるまで次の確認を始めない。TUI が終わったら子を終わらせ、`attach` が先に落ちたときは IPC の切断で子が自分で終わる。子が起動しない・途中で終わる・確認に失敗するときは、どれも理由を 1 行出して通知だけを止める。
- 監視が最初の確認で失敗したときに時計が止まらず、間隔ごとに失敗の行を出し続けていた点も、同じ変更で 1 行だけになった。
- 確認は、カーソルの commit と今の commit の個票・event のファイルを object ID で比べ、どれかの ref で変わった項目だけを読む。変わっていない項目は、カーソルの event の数と受信箱の記録を引き継ぐ。同じ commit を指す ref は 1 度だけ読む。
- カーソルの commit が無い、または ref が前の commit の子孫でないときは、全部を読む。
- `coordinator collect` と承認の確認は、今までどおり全部を読む（呼び出しは変えていない）。

### 5.2. 変更したファイル

- `cli:src/orchestrator/attach.ts`、`cli:src/orchestrator/attach-watch.ts`（新規）、`cli:src/orchestrator/attach-watch-process.ts`（新規）
- `cli:src/register/changes.ts`、`cli:src/register/ref-snapshot.ts`
- `cli:tests/src/orchestrator/attach.test.ts`、`cli:tests/src/register/changes.test.ts`
- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`、`cli:CHANGELOG.md`

### 5.3. 残ること

- 型検査と単体テストは executor では流していない。親の検証の結果で確かめる。
- prj-0001 の登録簿での実測（作業 3）は、run の後にオーケストレーターが行う。カーソルの無い初回と、全部を読む場合の時間は短くならない（中継は止まらない）。

オーケストレーターの実測（2026-12-16、prj-0001 の実際の登録簿。30 ミリ秒ごとに印を送り、返るまでの時間を測った。`--interval 5s`）:

| 場面                                           | 0.18.0                        | 直した版                         |
| ---------------------------------------------- | ----------------------------- | -------------------------------- |
| ref が動いた後の 1 回の確認（5・60 commit 前） | 31.9 秒・34.9 秒              | 0.24 秒・0.41 秒                 |
| 同じ登録簿での中継の遅れの最大                 | 25 秒の間、1 つも返らなかった | 4 ミリ秒（771 個がすべて返った） |
| カーソルが無く全部を読む間の中継の遅れの最大   | 測っていない                  | 7 ミリ秒                         |

- 5・60 commit 前のカーソルで、変化の一覧・件数・次のカーソルが 0.18.0 と完全に一致した。
- 確認の途中で TUI を終わらせても、確認の子プロセスは残らなかった。
- PJR-D639 と合わせた版を `--agent` つき・tmux の中で動かし、通知が入ることを確かめた。
- cli の develop へ取り込み（`4efe9f1`）、型検査と関係するテスト 939 件が通った。

## 6. 関連ドキュメント

- [[specdojo:coordinator-orchestrator-guide|統括のオーケストレーターの guide]] の「register の変化の通知」
