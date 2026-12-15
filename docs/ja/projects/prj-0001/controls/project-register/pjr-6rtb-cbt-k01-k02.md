---
specdojo:
  id: prj-0001:pjr-6rtb-cbt-k01-k02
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
  registered_at: "2026-12-15T09:59:43Z"
  derived_from:
    - PJR-CMZ2
---

# PJR-6RTB CBT の型に人が行うテストの記録とケースの選び方を足す（K-01・K-02）

## 1. 概要

PJR-CMZ2 の抜けの高の 2 件。人が行うテストの手順・合格の条件・記録と、境界値・同値分割などのケースの選び方を CBT の型に足す

## 2. 入力

- 2026-12-15、indie が PJR-CMZ2 の推奨（K-01〜K-09 を全部採る、K-07 は照合の外を認める、足す順は K-01・K-02 → K-08・K-04・K-07 → 残り）を承認

## 3. 完了条件

- PJR-CMZ2 の対応結果「抜けと足す案」の K-01（人が行うテストの手順・合格の条件・記録）と K-02（ケースの選び方）を、その案のとおり Contract-Based Testing の型（cli の `docs/ja/specdojo/{rulebooks,recipes,samples,templates}/cbt-*.md`） に足している。K-01 は policy「人が確かめるもの」・contracts「契約一覧の列」・test-code「本文要件」の節「人が行うテストの記録」・test-code「テストの名前と契約」と consistency「確かめ方の一覧の列」の 4 か所、K-02 は test-code「本文要件」の節「ケースの選び方」。
- 人が確かめる行は記録のファイルを対応するテストとして数え、対象の版に合格の記録がなければ関門の合格に数えないことが、test-code と consistency で矛盾なく書かれている。ケースの一覧は文書に書かない決まりは変えない。
- recipe・sample・template を同じ変更で揃えている。nfr-usability の sample が人の確認を cbt-contracts の行につなぐ食い違い（PJR-CMZ2 の申し送り）が解消している。
- rulebook・sample は 5,000 字以内を保つ（超えるなら対応結果に字数と理由を書く）。status は draft のまま。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。
- 型の grade の再実行は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
