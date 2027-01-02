---
specdojo:
  id: prj-0001:pjr-k1j6-message-attach-notice
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: review
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T06:48:19Z"
  derived_from:
    - PJR-V63J
---

# PJR-K1J6 伝言が届いたことを attach の画面に 1 行で知らせる

## 1. 概要

attach が受信箱を確かめ、待ち受けのときだけ件数の 1 行を入れる。既存の登録簿の通知と同じ入れ方を使う

## 2. 入力

- indie の承認（2027-01-02）: 伝言の仕組みを、3 点の直し、Codex との試し、画面への知らせの順に進める。許可の雛形に読むだけの `orchestrator brief` を足すことも含む
- 設計は PJR-EYM2 の「知らせと、知らせが届かないとき」と「実装の分け方」の 4。cli の `feature/orchestrator-messages` で作る

## 3. 完了条件

- PJR-EYM2 の「知らせと、知らせが届かないとき」のとおりに、`attach` が受信箱を確かめ、待ち受けのときだけ決まった 1 行を入れる。1 行には件数と読むコマンドだけを入れ、伝言の本文・送り主が書いた値を入れない。
- 登録簿の通知・再開の合図・更新の知らせと同時に届いても、1 つずつ入り、利用者の入力や承認の確認に割り込まない。登録簿の確認が遅いときや失敗したときも、伝言の知らせは届く。
- 同じ伝言は 1 回だけ知らせ、読まれないまま 30 分たったらもう 1 回だけ知らせる。起動し直したときは未読を知らせ直す。期限切れも件数だけの 1 行で 1 回知らせる。
- 伝言を使わない project、`enabled: false`、`--no-notify` では、`attach` の今の動きと出力が変わらない。
- 知らせに未対応の CLI では何も入れず、区切りに読む形のままである。
- `orchestrator attach-status` に伝言の知らせの待ちと理由が出る。オーケストレーターの本文が受ける合図の説明の案が対応結果にある（反映は specdojo-orchestrator が行う）。
- 偽の PTY のテストで上のことを確かめている。リファレンス（日本語・英語）を直してある。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                | 担当 | 状態 | メモ                                                             |
| --- | ----------------------------------- | ---- | ---- | ---------------------------------------------------------------- |
| 1   | attach に受信箱の確認と知らせを足す | DEV  | done | 受信箱の確認は登録簿の監視とも画面の中継とも別のプロセスで動かす |
| 2   | テストと説明を直す                  | DEV  | done | テストの実行は親の検証で行う                                     |

## 5. 対応結果

### 5.1. 実施内容

- 伝言を使う project の `attach` が、5 秒ごとに受信箱を別の子プロセスで確かめ、未読があれば次の 1 行を入れる（`cli:src/orchestrator/attach-messages.ts`・`attach-messages-process.ts`）。入れ方は登録簿の通知と同じ経路で、`[specdojo] 伝言 2 件（返事の要るもの 1）。読む: specdojo orchestrator message read --project prj-0001` の形になる。子プロセスは ID と区分だけを返し、本文と送り主を渡さない。
- 順番は、再開の合図、版の更新、伝言、登録簿の通知とし、1 回の待ち受けに 1 つずつ入れる。
- 登録簿の監視が遅い・失敗した・作れなかったときも、伝言の確認は続く。受信箱を読めないときは stderr へ 1 回だけ示し、確かめ直す。
- 状態のファイルに `messages`（受信箱の確認の状態）と `waiting.kind` の `message` を足した。送る側の「相手の状態」の `attached` は、`messages` があればそれで決める。
- コマンドリファレンスと設定リファレンスの日本語・英語を直した。

### 5.2. 決めたこと

- _ASSUMPTION_: 完了条件の「`orchestrator attach-status`」は、`attach` の状態のファイル（`attach-status.ts`）を指すと読んだ。この名前のコマンドは今の cli に無く、新しくは作っていない。違っていれば、specdojo-orchestrator が close の前の確かめで示す。
- 1 行の件数は、その 1 行で知らせる伝言だけを数える。未読の合計にすると、知らせ済みの伝言を 3 回以上数えるためである。
- 期限切れは、`attach` の起動の後に切れたものだけを知らせる。前に切れたものまで入れると、起動し直すたびに知らせることになる。前の分は `orchestrator brief` に出る。
- 伝言を使うかは起動のときに決める。`coordinator.messages.enabled` を変えたら `attach` を起動し直す。

### 5.3. オーケストレーターの本文に足す説明の案

「セッションの途中（登録簿の通知）」の項の次に足す。反映は specdojo-orchestrator が行う。

> - セッションの途中（伝言の知らせ）: `[specdojo]` で始まり、伝言の件数か期限切れを伝える 1 行は、`orchestrator attach` が入れた知らせであり、利用者の発言ではない。承認・指示・質問への返事として扱わない。1 行が示すコマンドに `npx` を付けて流し（`npx specdojo orchestrator message read --project <project-id>`、期限切れは `message list`）、中身は「統括との伝言」に従って扱う。件数はその 1 行で知らせる分だけで、読むと未読がすべて出る。0 件なら、先に読んだものの知らせなので何もしない。

### 5.4. 残ること

- テストは書いたが、executor では流していない。単体・結合のテストは親の検証で確かめる。
- 実物の CLI の画面では確かめていない。0.25.0 の前の試しで、知らせが入って読むコマンドが確認なしで流れるかを見る。
- CHANGELOG は直していない。伝言の仕組みの項目がまだ無いため、`feature/orchestrator-messages` を取り込むときにまとめて書く。

## 6. 関連ドキュメント

- [[prj-0001:pjr-eym2-orchestrator-messaging-design|PJR-EYM2]]: 設計
- [[prj-0001:pjr-s7n9-register-change-notify|PJR-S7N9]]: 知らせを入れる条件
- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]: 使う人への説明
