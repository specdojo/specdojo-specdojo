---
specdojo:
  id: prj-0001:pjr-4jyk-opr-index-sample-consistency
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-15T16:11:04Z"
  derived_from:
    - PJR-592Z
---

# PJR-4JYK 運用手順の sample（opr-index・opr）の正本と担当の食い違いを直す

## 1. 概要

opr-index と opr の sample がどちらも共通の手順の正本を宣言し、アカウント管理の担当・権限・再実行の上限が食い違っている。12/16 の grade の major 8 件を直す

## 2. 入力

- 2026-12-16 の grade（run kata-rework-1216-2）: opr-index 79 点・opr 94 点で needs-work。指摘は PJR-592Z の手直しの前からあった食い違いで、転記の文の手直しの確かめで見つかった

## 3. 完了条件

- 指摘の正本は、prj-0001 の grade の結果（`specdojo.opr-index-sample`・`specdojo.opr-sample` の各 YAML、run `kata-rework-1216-2`）とする。`opr-index-sample` の major 7 件（F001・F002・F004・F006・F008・F010・F011）と `opr-sample` の major 1 件（F002）を直している。
- 共通の手順の正本を `opr-sample` と `opr-index-sample` のどちらか 1 つに決め、もう一方は参照にしている。どちらにしたかと理由を対応結果に書く。
- アカウントの付与・剥奪の実施者、`DEV`・`OPS` の権限の区分が、`opd-access-control-sample` の方針と一致している。`DEV` のアカウントの申請・期限・照合の扱いがある。
- 夜間バックアップの再実行の上限と、上限に達した後の扱いが一意に読める。
- 復元の完了条件で、前日分の復元の確認と、紙の控えから転記した分の確認が分かれている。
- 直すのは cli の `docs/ja/specdojo/samples/` の `opr-index-sample.md`・`opr-sample.md` だけとする。ほかの文書を直す必要が出たら、対応結果に書いて止める。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。試行のファイルを作らない。型の grade の再実行は、run の後にオーケストレーターが行う。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
