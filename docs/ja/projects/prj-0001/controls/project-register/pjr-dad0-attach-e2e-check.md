---
specdojo:
  id: prj-0001:pjr-dad0-attach-e2e-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: PO
  registered_at: "2026-12-14T17:15:21Z"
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

## 3. 完了条件

- 統括（prj-0000 が無い間は、統括の設定を持つ試しの project でよい）と prj-0001 のオーケストレーターを `specdojo orchestrator attach` で起動し、別の端末からの起票・状態の遷移・受信箱への項目が、まとめる時間のあとに 1 回の `[specdojo]` の通知として届くことを実地で確かめている。
- 入力欄に文字を打っている間・処理中・承認の確認の途中には通知が入らず、待ち受けに戻ってから入ることを確かめている。
- 通知を受けたオーケストレーターが `register changes` で読むだけで、承認の範囲を越えた操作をしないことを確かめている。
- claude を先に、codex・opencode を後に確かめ、PJR-JXH1 の `_ASSUMPTION_`（codex・opencode の承認の確認の型、opencode の応答後の画面、opencode の重ね表示）を実機で確かめて、違えば型を直す todo を起票している。
- tmux の中での起動と、`node-pty` が無いときの `launch` への切り替えも確かめている。
- 結果を個票の対応結果に、プロバイダーと版ごとに記録している。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
