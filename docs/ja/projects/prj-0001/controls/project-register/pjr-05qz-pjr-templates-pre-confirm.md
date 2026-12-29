---
specdojo:
  id: prj-0001:pjr-05qz-pjr-templates-pre-confirm
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  owner: ARC
  registered_at: "2026-12-29T03:05:40Z"
---

# PJR-05QZ 登録簿の template 18 種と agent の名簿の template を、確定の前に確かめる

## 1. 概要

使われているが draft のままの pjr-*-template と agent-members-template を、いまの CLI の出力と型に照らして直す。0.23.0 に入れる

## 2. 入力

- 対象は登録簿の template 18 種（`cli:docs/ja/specdojo/templates/pjr-index-template.md` と同じ場所の `pjr-` で始まるもの、日英）と、`cli:docs/ja/specdojo/templates/agent-members-template.yaml`（日英）
- 個票の template は `register add` が、一覧の template は `register build` が読む。CLI の見出しの決まりを壊さない
- indie の方針（2026-12-29）: 0.23.0 は区切りのリリースなので、型の確定の残りをすべて入れる
- 統合先は 0.23.0 のブランチ。`status` は変えない（確定は、この項目の結果を見て indie が決める）

## 3. 完了条件

- 個票の template の章が、`pjr-rulebook`・`pjr-recipe`・確定済みの sample と合う
- 一覧の template の章と列が、CLI の出力と合う。使われていない template があれば挙げる
- `agent-members-template` の項目が、schema と `people-and-organization-definition-standard` に合う
- CLI が見つける章の名前（日本語と英語）を変えていない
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
