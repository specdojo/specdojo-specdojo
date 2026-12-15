---
specdojo:
  id: prj-0001:pjr-cbpp-cbt-k03-k05-k06-k09
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: QA
  registered_at: "2026-12-15T10:01:15Z"
  derived_from:
    - PJR-CMZ2
  depends_on:
    - PJR-HGPJ
---

# PJR-CBPP CBT の型に環境とデータ・回帰の範囲・提出する記録・契約の候補を足す（K-03・K-05・K-06・K-09）

## 1. 概要

PJR-CMZ2 の抜けの残りの 4 件を CBT の型に足す

## 2. 入力

- 2026-12-15、indie が PJR-CMZ2 の推奨（K-01〜K-09 を全部採る、K-07 は照合の外を認める、足す順は K-01・K-02 → K-08・K-04・K-07 → 残り）を承認

## 3. 完了条件

- PJR-CMZ2 の対応結果「抜けと足す案」の K-03（導通テスト以外の環境とデータ）、K-05（回帰の範囲）、K-06（提出する試験の記録。任意の章）、K-09（契約の候補の不足）を、その案のとおり Contract-Based Testing の型（cli の `docs/ja/specdojo/{rulebooks,recipes,samples,templates}/cbt-*.md`） に足している。K-06 の材料には PJR-6FRM の派生レポートと K-01 の記録を挙げる。
- recipe・sample・template を同じ変更で揃えている。rulebook・sample は 5,000 字以内を保つ。status は draft のまま。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。
- 型の grade の再実行は、run の後にオーケストレーターが行う。

- PJR-6FRM の D4（2026-12-15 indie 承認）: [[specdojo:cbt-smoke-rulebook]] の「テストの置き場」の列の説明と良い例に、最上位の `describe` の名前を必須と書き足している（sample は既にそうなっている）。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
