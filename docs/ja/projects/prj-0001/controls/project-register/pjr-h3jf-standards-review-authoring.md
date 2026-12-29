---
specdojo:
  id: prj-0001:pjr-h3jf-standards-review-authoring
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  owner: ARC
  registered_at: "2026-12-29T03:06:00Z"
---

# PJR-H3JF 執筆の標準 6 件を、確定の前にレビューする

## 1. 概要

文書の種類ごとの書き方の標準 6 件を、いまの文書と型に照らして直し、確定できるか判断する。0.23.0 に入れる

## 2. 入力

- 対象は `guide-`・`philosophy-`・`reference-`・`sample-`・`template-`・`standard-authoring-standard`（日英）
- 確定済みの `rulebook-authoring-standard`・`recipe-authoring-standard` は変えない。前の見直しは PJR-XZMX・PJR-TDHY
- indie の方針（2026-12-29）: 0.23.0 は区切りのリリースなので、型の確定の残りをすべて入れる
- 統合先は 0.23.0 のブランチ。`status` は変えない（確定は、この項目の結果を見て indie が決める）

## 3. 完了条件

- 書いてある決まりが、いまの CLI の動き・schema・検査と合う。コマンド・設定のキー・検査の名前は、実在をコードで確かめてある
- 標準どうし、標準と規約の文書（`.github/instructions/`）、標準と確定済みの型が食い違わない
- 決まりごとに、守ったかどうかを読み手が判定できる。必須と任意の区別がある
- 実際の文書が守っていない決まりがあれば、件数と例を挙げ、決まりと文書のどちらを直すかの案を書く
- 見つけた問題を直してある。利用者が既に書いた文書の直しが要る変更（章・列・ID の決まりの変更など）は、直さずに案と影響を対応結果に挙げる
- 対応結果に、対象ごとの「確定してよい / 直しが残る」の判断と根拠、「CHANGELOG に書く事項」がある
- 英語版があるものは中身と翻訳元のハッシュを合わせる
- 検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ |
| --- | -------------------------------- | ---- | ---- | ---- |
| 1   | 対象を型・標準・CLI と照らす     | ARC  | open | -    |
| 2   | 直し、確定してよいかの判断を書く | ARC  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
