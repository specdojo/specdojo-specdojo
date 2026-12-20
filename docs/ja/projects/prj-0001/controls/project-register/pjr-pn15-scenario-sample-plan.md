---
specdojo:
  id: prj-0001:pjr-pn15-scenario-sample-plan
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-12-20T04:39:06Z"
  due_on: "2026-12-26"
  derived_from:
    - PJR-FFTX
---

# PJR-PN15 通しの sample のシナリオと置き場・作らせる手順の案をまとめる

## 1. 概要

通しの sample（PJR-FFTX）の最初の段として、シナリオのメモの案、置き場と ID の決め方の案、型だけで通しの文書を作らせる手順の案を個票にまとめ、PO が決めることを示す

## 2. 入力

- PJR-4HRZ で indie が案 B' を決めた（2026-12-20）。題材の第一案は「駄菓子屋きぬやで、つけ販売を始める」。
- 置き場・ID・題材は PO が決める。本番の通しの作成は、その決定の後に夜間に流す。

## 3. 完了条件

- 通しの sample の題材となるシナリオのメモの案を書く。目的・関係者・制約・範囲（prj → CDFD → BR → BPS → BES → BAC で扱う業務）と、途中で入れる変更 1 件を含める。題材は「駄菓子屋きぬやで、つけ販売（後払い）を始める」を第一案とし、今の個別の sample（きぬや）と矛盾しないことを確かめる。変更の例は「つけの上限額を決める」。
- 通しの sample の置き場と ID の決め方の案を書く。今の sample は「型 1 つに sample 1 つ」で、rulebook の `sample` の欄から引かれ、ID はファイル名ベース（`*-sample`）である。通しの sample は別のまとまり（例: `samples/scenarios/<シナリオ名>/`）に置く案とし、doc index の ID の衝突の避け方、`kata eject`・`kata list` での扱い、文書サイトでの見せ方を、案ごとの利点と欠点で並べて推奨を示す。
- 通しで作らせる手順の案を書く。型ごとに作らせる順番、各段で agent に渡す入力（前の段の文書・シナリオのメモ・型）、試験をする場所（一時的なフォルダで `specdojo init` する案）、確かめる観点（grade と、型をまたぐ ID・用語・トレース）、型を直して作り直す周回のやり方（3 周を上限）。
- 案は個票の対応結果に書く。cli のファイルは作らない（置き場が決まってから後続の todo で作る）。置き場・ID・題材の確定は PO が行うので、決めるべき点を「PO が決めること」として対応結果にまとめる。
- CHANGELOG は変えない。対応結果の「CHANGELOG に書く事項」の小節は『なし』とする。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
