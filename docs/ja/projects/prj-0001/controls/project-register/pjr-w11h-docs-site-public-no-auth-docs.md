---
specdojo:
  id: prj-0001:pjr-w11h-docs-site-public-no-auth-docs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-25T22:04:58Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-PST5
  commit_type: docs
  commit_scope: product
---

# PJR-W11H 文書サイトは認証なしの公開とする決定を、文書に反映する

## 1. 概要

4 つの設計・運用の文書と外部インターフェースの索引の「認証は PJR-PST5 で扱う」を、決定と見直す条件に直す

## 2. 入力

- indie の決定（2026-12-26、PJR-PST5）: docs.specdojo.org と projects.specdojo.org は GitHub Pages の公開のままとし、閲覧の認証は付けない
- 見直す条件: private の文書や、社外の人・取引先の情報を載せることになったとき。そのときはリポジトリの公開範囲も合わせて決める（PJR-1G02 の「PJR-PST5」の節）

## 3. 完了条件

- システム構成の文脈図・インターフェース図・文書サイトの技術スタック・公開の運用手順・外部インターフェースの索引の、認証を留保とする記述が、決定と見直す条件に直っている。
- `PJR-PST5` を未決の追跡先とする記述が製品の文書に残っていない。過去の記録は書き換えない。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば `docs/en` も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-pst5-docs-site-auth-and-delivery]]
