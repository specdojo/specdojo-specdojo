---
specdojo:
  id: prj-0001:pjr-yvpb-sysd-samples-pre-confirm
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: ARC
  registered_at: "2026-12-29T03:05:48Z"
---

# PJR-YVPB システム設計の sample 2 種を、確定の前に確かめる

## 1. 概要

sysd-head-office 系の draft の 2 種を、確定済みの sysd の型に照らして直す。0.23.0 に入れる

## 2. 入力

- 対象は `sysd-head-office-sample` と `sysd-head-office-product-lookup-sample`（日英）
- indie の方針（2026-12-29）: 0.23.0 は区切りのリリースなので、型の確定の残りをすべて入れる
- 統合先は 0.23.0 のブランチ。`status` は変えない（確定は、この項目の結果を見て indie が決める）

## 3. 完了条件

- 確定済みの `sysd-rulebook` の必須の章・ID の決まりを満たす
- `sysd-index-sample`・`sysd-cross-cutting-policy-sample`・`clis-sample`・`ifx-index-sample` と、ID・用語・参照先が食い違わない
- 設計の要素が、参照する仕様と要件のどれに当たるかを読み取れる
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
