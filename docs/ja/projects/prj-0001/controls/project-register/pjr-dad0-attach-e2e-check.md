---
specdojo:
  id: prj-0001:pjr-dad0-attach-e2e-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: PO
  registered_at: "2026-12-14T17:15:21Z"
  completed_at: "2026-12-19T12:31:09Z"
  conclusion: claude での確かめは済み。codex・opencode・tmux・node-pty なしの残りは PJR-DKMN にまとめ、リリースの後に行う
  derived_from:
    - PJR-S7N9
  depends_on:
    - PJR-JXH1
---

# PJR-DAD0 orchestrator attach の register の変化の通知を実地で通して確かめる

## 1. 概要

attach で起動したオーケストレーターに、別の端末の起票・遷移・受信箱が 1 回の通知で届き、入力中・処理中・承認の確認の途中には入らないことを、claude・codex・opencode で確かめる

## 2. 入力

- PJR-9SCM の設計の「実装の分け方の案」の 4 段目。実機の TUI を人が見ながら行うため、オーケストレーターと利用者が一緒に行う（executor では流さない）
- PJR-481X・PJR-JXH1 で、画面の型は実機の録り（claude 2.1.341・codex 0.177.4・opencode 1.19.6）で確かめ済み。承認の確認と opencode の応答後は仮の型

- 版の計画（indie、2026-12-17）: 0.19.0 に含める

## 3. 完了条件

- 統括（prj-0000 が無い間は、統括の設定を持つ試しの project でよい）と prj-0001 のオーケストレーターを `specdojo orchestrator attach` で起動し、別の端末からの起票・状態の遷移・受信箱への項目が、まとめる時間のあとに 1 回の `[specdojo]` の通知として届くことを実地で確かめている。
- 入力欄に文字を打っている間・処理中・承認の確認の途中には通知が入らず、待ち受けに戻ってから入ることを確かめている。
- 通知を受けたオーケストレーターが `register changes` で読むだけで、承認の範囲を越えた操作をしないことを確かめている。
- claude を先に、codex・opencode を後に確かめ、PJR-JXH1 の `_ASSUMPTION_`（codex・opencode の承認の確認の型、opencode の応答後の画面、opencode の重ね表示）を実機で確かめて、違えば型を直す todo を起票している。
- tmux の中での起動と、`node-pty` が無いときの `launch` への切り替えも確かめている。
- 結果を個票の対応結果に、プロバイダーと版ごとに記録している。

## 4. 作業内容

| No  | 作業                        | 担当                  | 状態 | メモ                                                                |
| --- | --------------------------- | --------------------- | ---- | ------------------------------------------------------------------- |
| 1   | attach の通知の実地の確かめ | specdojo-orchestrator | done | claude 2.1.341 は対応結果のとおり確かめた。残りは PJR-DKMN へ移した |

## 5. 対応結果

### 5.1. claude 2.1.341 での実地の確認（2026-12-15、specdojo-orchestrator）

indie の依頼で、オーケストレーターが外側の PTY（node-pty の試しのスクリプト）から `feature/coordinator` の `dist` の `orchestrator attach --provider claude --interval 5s --coalesce 5s` を起動し、別のプロセスから `register add --commit` で試しの note を起票して確かめた。試しの note（PJR-417T・PJR-9QAB・PJR-ZMMB・PJR-3M18）は close した。

| 場面                           | 結果                                                                                                                                                                                                 |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 起動                           | `launch` への切り替えなし。起動時に宣言したリポジトリ（`--add-dir`）ごとの追加の確認が 4 回出た                                                                                                      |
| 確認の画面の間                 | 追加の確認が出たままの 60 秒、通知は入らなかった（PJR-417T）                                                                                                                                         |
| 待ち受け                       | 起票から 12 秒で 1 行の通知が入った（PJR-9QAB）。初回はカーソルが無く、それまでの変化 42 件をまとめて数えた                                                                                          |
| 入力中                         | `abc` を打ちかけた 40 秒は入らず、消した後に入った（34 秒後、PJR-ZMMB）                                                                                                                              |
| 処理中                         | 長い回答の途中には入らず、回答が終わって待ち受けに戻ってから入った（PJR-3M18）                                                                                                                       |
| 通知を受けたオーケストレーター | `register changes --no-ack` などの読み取りだけを行った。`npx specdojo` の版（develop）には `register changes` が無いため、一度は失敗してから worktree の `dist` を探した。取り込み前の試しに限る事情 |
| Ctrl+Z                         | claude は止まらず（プロセスの状態は変わらない）、その後の入力も届いた                                                                                                                                |

まだ確かめていないこと: codex・opencode（承認の確認、opencode の応答後と重ね表示）、tmux の中での起動、`node-pty` が無いときの切り替え、人の手でのキー操作（macOS・Windows の端末）。消してから通知が入るまでの 34 秒は、まとめる時間と出力の静けさの待ちの合計として長めで、原因は確かめていない。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
