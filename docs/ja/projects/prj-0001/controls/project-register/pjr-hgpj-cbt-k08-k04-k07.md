---
specdojo:
  id: prj-0001:pjr-hgpj-cbt-k08-k04-k07
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: QA
  registered_at: "2026-12-15T10:00:29Z"
  derived_from:
    - PJR-CMZ2
  depends_on:
    - PJR-6RTB
---

# PJR-HGPJ CBT の型に要求の母集団・関門の例外・内部の部品のテストを足す（K-08・K-04・K-07）

## 1. 概要

PJR-CMZ2 の抜けの中のうち、PJR-6FRM の派生レポートの照合に影響する 3 件を CBT の型に足す

## 2. 入力

- 2026-12-15、indie が PJR-CMZ2 の推奨（K-01〜K-09 を全部採る、K-07 は照合の外を認める、足す順は K-01・K-02 → K-08・K-04・K-07 → 残り）を承認

## 3. 完了条件

- PJR-CMZ2 の対応結果「抜けと足す案」の K-08（要求の母集団と対象外の担保先）、K-04（関門を例外で通す判断）、K-07（正本の箇所を指せない内部の部品のテスト）を、その案のとおり Contract-Based Testing の型（cli の `docs/ja/specdojo/{rulebooks,recipes,samples,templates}/cbt-*.md`） に足している。K-07 は、決めた 1 つの置き場に限って契約一覧との照合から外すことを認める（2026-12-15 indie 承認）。失敗 0 件は関門に含め、契約の合格の根拠には数えない。
- K-08 の母集団と対象外、K-07 の照合の外の置き場は、PJR-6FRM の設計（派生レポートの設定と照合）が読める形で書いている。どの節を読めばよいかを対応結果に書く。
- recipe・sample・template を同じ変更で揃えている。rulebook・sample は 5,000 字以内を保つ。status は draft のまま。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。
- 型の grade の再実行は、run の後にオーケストレーターが行う。

- PJR-PJ44 の後の grade（run `kata-592z-pj44-grade`）の cbt-test-code の recipe の major 2 件も直している。
  - 相手ごとに「相手の契約の記録」の問いへの回答を確かめる判断の繰り返し（3 か所）を 1 か所に集め、深掘りの手順には固有の手順だけを残す。
  - 要求の ID の tag の書式と検査の意味を、本文から rulebook への参照に委ねている（recipe の記述標準では recipe から rulebook を参照しない）。参照をやめ、tag を持たない道具での annotation の使い方、存在しない要求・項目の検出、母集団の外の参照とテストの無い要求の区別を、問いや例で recipe だけで書けるようにする。rulebook の決まりの一覧を写さない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
