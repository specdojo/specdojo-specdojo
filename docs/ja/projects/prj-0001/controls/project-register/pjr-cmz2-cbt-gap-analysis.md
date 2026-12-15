---
specdojo:
  id: prj-0001:pjr-cmz2-cbt-gap-analysis
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: QA
  registered_at: "2026-12-15T09:29:44Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-ZQB8
---

# PJR-CMZ2 旧試験の型の判断の項目を Contract-Based Testing の型に当て、抜けを洗い出す

## 1. 概要

旧試験の型 13 種類が書かせていた判断の項目を CBT の 5 種類に 1 つずつ当て、受け止めている・意図して捨てた・抜けているに仕分け、抜けには足す案を付ける。記載量が約 5 分の 1 になったことで足りているかを確かめる

## 2. 入力

- 2026-12-15、indie の問い: CBT に変えて記載量が大きく減った（型の rulebook・sample で約 31 万字から約 6.7 万字）。これで十分か、V 字モデルが過剰だったのか
- オーケストレーターが挙げた落ちたかもしれない観点: 自動化しないテスト、契約から出てこないテスト、ケースの設計の技法、人が読む試験の記録、テストの環境とデータの準備

## 3. 完了条件

- deprecated の旧試験の型 13 種類（`atc`・`atc-index`・`etc`・`etc-index`・`itc`・`itc-index`・`stc`・`stc-index`・`utc`・`utc-index`・`tsp-index`・`imp-test`・`trc-requirements-to-tests`）の rulebook と sample の判断の項目（何を書かせ、何を判断させていたか）を洗い出し、Contract-Based Testing の 5 種類の型（[[specdojo:cbt-policy-rulebook]]・[[specdojo:cbt-contracts-rulebook]]・[[specdojo:cbt-consistency-rulebook]]・[[specdojo:cbt-smoke-rulebook]]・[[specdojo:cbt-test-code-rulebook]] とその recipe・sample・template）に 1 つずつ当てた対応の表を、個票の対応結果に書いている。
- 表の各行は、旧の型と節、判断の項目、CBT での扱いの 3 つの分類（受け止めている＝CBT の型と節を示す／意図して捨てた＝テストコード・レポートなどへ移した理由を示す／抜けている）、根拠を持つ。
- 少なくとも次の観点を確かめ、表か別の節で結論を書いている: 自動化しないテスト（人が行う手順と記録、自動化しない理由）、契約から出てこないテスト（探索的なテスト、利用者による使い勝手の確認）、ケースの設計の技法（境界値・同値分割など）、人が読む試験の記録を求められる場面（試験仕様書・成績書）、テストの環境とデータの準備、回帰の範囲の決め方（影響調査）、要求からテストまでのトレーサビリティ。
- 「抜けている」ものごとに、CBT の型へ足す案（どの型のどの節に何を足すか）と、足さない場合の影響を書き、優先度（高・中・低）を付けている。PJR-PJ44・PJR-6FRM で扱う範囲と重なるものは、その旨を書く。
- 全体の結論（CBT の 5 種類で足りるか、何を足せば足りるか）を冒頭に書いている。
- この run ではファイルを変えない。案を採るかは利用者が決める。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
