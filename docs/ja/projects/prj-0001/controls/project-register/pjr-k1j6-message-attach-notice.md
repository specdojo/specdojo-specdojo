---
specdojo:
  id: prj-0001:pjr-k1j6-message-attach-notice
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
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

| No  | 作業                                | 担当 | 状態 | メモ |
| --- | ----------------------------------- | ---- | ---- | ---- |
| 1   | attach に受信箱の確認と知らせを足す | DEV  | open | -    |
| 2   | テストと説明を直す                  | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
