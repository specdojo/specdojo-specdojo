---
specdojo:
  id: prj-0001:pjr-9x1j-message-brief-and-body
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2027-01-02T04:27:43Z"
  derived_from:
    - PJR-V63J
  depends_on:
    - PJR-92JY
---

# PJR-9X1J 作業の区切りで伝言を読めるようにする

## 1. 概要

orchestrator brief に伝言の件数を出し、オーケストレーターの本文・統括の skill・許可の雛形に読み方と守ることを入れる

## 2. 入力

- 設計: PJR-EYM2 の対応結果（5.1〜5.13）と、決定 PJR-7T8H・PJR-69MN の 7。PJR-EYM2 の「indie が決めること」は、お勧めのとおり承認された
- 対象は cli だけ。0.25.0 向けなので、0.24.0 の CHANGELOG には混ぜない（CHANGELOG は develop へ取り込むときに書く）
- 指示文・skill・許可の雛形は保護された設定に当たる。executor は案を対応結果に書き、specdojo-orchestrator が反映する

## 3. 完了条件

- `orchestrator brief` が、未読・返事待ち・期限切れの件数を出す。統括を使わない project と `enabled: false` では、出力が今と同じ。テストで確かめている。
- 本文と統括の skill に入れる文の案が、設計の 5.6（してよいこと・いけないこと）と 5.7（待ち方・上げ方）に沿って対応結果にある。
- 各 CLI の許可の雛形に足す行の案があり、広げる範囲が `orchestrator message` だけである。
- 一時の project 2 つで、画面の知らせなしに 1 往復できることを specdojo-orchestrator が確かめ、結果を書く。

## 4. 作業内容

| No  | 作業                        | 担当                  | 状態 | メモ |
| --- | --------------------------- | --------------------- | ---- | ---- |
| 1   | brief に件数を出す          | DEV                   | open | -    |
| 2   | 本文・skill・許可の案を書く | DEV                   | open | -    |
| 3   | 反映して 1 往復を試す       | specdojo-orchestrator | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
