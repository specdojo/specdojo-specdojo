---
specdojo:
  id: prj-0001:pjr-aa4e-message-basis-summary
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2027-01-02T06:46:33Z"
  derived_from:
    - PJR-V63J
---

# PJR-AA4E 伝言の返事に根拠の要点を出し、本文のファイルの置き場を決める

## 1. 概要

個別が別のリポジトリにある根拠を開けないため message read に根拠の題・状態・結論を出し、本文の下書きは tmp/ に置くと決める

## 2. 入力

- indie の承認（2027-01-02）: 伝言の仕組みを、3 点の直し、Codex との試し、画面への知らせの順に進める。許可の雛形に読むだけの `orchestrator brief` を足すことも含む
- PJR-9X1J の試しで見つかった点の 1 と 2。cli の `feature/orchestrator-messages` で作る

## 3. 完了条件

- `message read` が、根拠が登録簿の項目なら題・状態・結論（`decided`・`done` の結論の文）を、文書なら題とパスを、返事と一緒に出す。値は読む時点の根拠のリポジトリの Git から取り、送った側が書いた文ではないことが見て分かる。
- 根拠のリポジトリや項目を読めないとき、送った後に状態が変わったときは、そのことを示し、伝言の本文は今までどおり読める。
- 出す値は本文と同じ守り（制御文字・文字の向き・改行の無害化、長さの上限）を通る。受信箱の形式と、送る側の検査は変えない。
- 本文の下書きはリポジトリの `tmp/` に置くと、オーケストレーターの本文・統括の skill・リファレンス（日本語・英語）に書いてある。保護された設定に当たる文は、案を対応結果に書き、反映は specdojo-orchestrator が行う。
- 題・状態・結論の表示、読めないとき、状態が変わったとき、無害化をテストで確かめている。全テストは親の検証で確かめる。

## 4. 作業内容

| No  | 作業                   | 担当 | 状態 | メモ |
| --- | ---------------------- | ---- | ---- | ---- |
| 1   | 根拠の要点の表示を作る | DEV  | open | -    |
| 2   | 置き場の案を書く       | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
