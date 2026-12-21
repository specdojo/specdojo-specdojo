---
specdojo:
  id: prj-0001:pjr-zgdc-dmd-recipe-exclusion-check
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
  registered_at: "2026-12-21T21:31:05Z"
  due_on: "2026-12-26"
---

# PJR-ZGDC データ移行設計の recipe の、対象から外す条件を消してしまう確かめを直す

## 1. 概要

深掘りの手順が、業務上の理由で移行の対象から外す条件まで外させる。重なっている確かめも 1 か所にまとめる

## 2. 入力

- 型の採点（2026-12-22、run-id kata-r2-1222）で見つかった重い指摘 3 件
- オーケストレーターが、統合の確認と push で見つけた事実から起票した（2026-12-22）

## 3. 完了条件

対象は `cli:docs/ja/specdojo/recipes/dmd-recipe.md` だけとする。根拠は採点の記録（run-id `kata-r2-1222`、needs-work 91 点、重い指摘 3 件）。

- 「深掘り手順」の変換・除外の確かめを分ける。変換は旧項目の値の揺れに応えるか、除外は業務上または品質上の理由と、外す範囲があるかを見る。業務上の理由による除外（保持期間、移行後に使わない明細など）が消えない手順にする。`dmd` の rulebook の除外の決まりと sample に合わせる。
- 件数の出どころの確かめと、成功条件と検証の対応の確かめを、それぞれ「各章の書き方」の 1 か所に置く。深掘り手順・良い例・レビュー観点・仕上げチェックには、そこに無い操作や例だけを残す。確かめる内容は減らさない。
- 残る軽い指摘 1 件も本文と照らし、当たれば直し、当たらなければ理由を書く。

- 範囲の外の文書は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。一時ファイルを残さない。
- 整形・lint・関係する単体テストを流す。全件のテストと `docs:build` は親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
