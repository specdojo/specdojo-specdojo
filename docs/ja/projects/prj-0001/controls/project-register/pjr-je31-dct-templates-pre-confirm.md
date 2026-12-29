---
specdojo:
  id: prj-0001:pjr-je31-dct-templates-pre-confirm
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  owner: ARC
  registered_at: "2026-12-29T03:05:36Z"
---

# PJR-JE31 成果物カタログの template 25 種を、確定の前に確かめる

## 1. 概要

使われているが draft のままの dct-*-template を、いまの型と規則に照らして直す。0.23.0 に入れる

## 2. 入力

- 対象は `docs/{ja,en}/specdojo/templates/dct-*-template.*` の draft の 25 種（廃止した cld を除く）
- 英語版の `dct-architecture-template` は、翻訳元のハッシュが古い
- indie の方針（2026-12-29）: 0.23.0 は区切りのリリースなので、型の確定の残りをすべて入れる
- 統合先は 0.23.0 のブランチ。`status` は変えない（確定は、この項目の結果を見て indie が決める）

## 3. 完了条件

- 載せている成果物の種類・`rulebook`・`based_on`・置き場が、いまの rulebook・成果物リファレンス・`template-authoring-standard` と合う。廃止した型を指していない
- 新しい型（契約テスト、`imp-*`、`clis`、`sysd` など）で、載せるべきなのに抜けているものが無い。載せない判断をしたものは理由を書く
- `size` の印と、done_criteria の役割が、成果物の中身と合う
- 日本語版と英語版で、項目の数と ID が同じ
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
