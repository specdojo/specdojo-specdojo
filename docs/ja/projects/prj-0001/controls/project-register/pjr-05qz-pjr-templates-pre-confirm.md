---
specdojo:
  id: prj-0001:pjr-05qz-pjr-templates-pre-confirm
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: ARC
  registered_at: "2026-12-29T03:05:40Z"
  completed_at: "2026-12-29T06:30:59Z"
  conclusion: 登録簿の template 18 種と agent の名簿の template を CLI と型に照らし、一覧の開けないリンクと名簿の model の抜けを直した。19 種とも確定してよいと判断し、確定は indie に伺う。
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
| 1   | 対象を型・標準・CLI と照らす     | ARC  | done | -    |
| 2   | 直し、確定してよいかの判断を書く | ARC  | done | -    |

## 5. 対応結果

### 5.1. 直した内容

- `cli:docs/{ja,en}/specdojo/templates/pjr-index-template.md`
  - 派生ビューへの wikilink 8 件（`pjr-views-by-*`・`pjr-derived-items`・`pm-*`）に `_PROJECT_ID_:` を付けた。生成物の文書 ID は project 修飾付きで、生成物の frontmatter は `id` が `specdojo:` 配下のため VS Code 拡張が project を補えず、修飾なしではリンクにならない。
  - 導入文の管理対象に、抜けていた epic と引き継ぎを足した。
  - 英語版の翻訳元ハッシュと日付を更新した。
- `cli:docs/{ja,en}/specdojo/templates/agent-members-template.yaml`: `model` を足し、`model` と `stage_role` の行を消す条件をコメントで示した。`{model}` を使う `command_template` は、`model` も `command_params` も無いと起動コマンドを組み立てられない。
- `cli:tests/fixtures/register-locale/{ja,en}-{views,empty}.snap`: 一覧の template の変更に合わせた。

章・列・ID の決まりと CLI が見つける章の名前は変えていない。利用者が書いた文書の直しは要らない。

### 5.2. 確定してよいかの判断

| 対象（日英）                                                                                                                                        | 判断         | 根拠                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------- |
| 個票の template 9 種（`epic`・`todo`・`question`・`decision`・`note`・`handoff`・`risk`・`issue`・`change-request`）                                | 確定してよい | 章の名前と順が `pjr-rulebook` の必須節の表と一致し、タイトルの目印が CLI の置換と一致する。変更なし                   |
| `pjr-index-template`                                                                                                                                | 確定してよい | 13 列が CLI の行の出力と `pjr-rulebook` の標準列に一致する。wikilink と導入文は直した                                 |
| `pjr-views-by-status`・`-priority`・`-owner`、`pjr-derived-items`・`pjr-dependent-items`・`pjr-epic-items`・`pjr-handoffs`・`pjr-inbox` の template | 確定してよい | view-slot の名前と章が CLI の差し込みと一致する。列は CLI が生成する。変更なし                                        |
| `agent-members-template`                                                                                                                            | 確定してよい | `model` を足した後の項目が `agent-members.schema.yaml` の必須項目を満たし、`roles: []` などが人と組織の定義標準と合う |

- 使われていない template はない。登録簿の 18 種はすべて `register add` か `register build` が読む。`agent-members-template` は CLI が読まず、人が写して使う。
- 登録簿の template には recipe と sample がないため（`pjr-rulebook` で `not-needed`）、rulebook と CLI を基準にした。
- 英語版の翻訳元ハッシュは、18 種すべて現在の日本語版と一致する。`agent-members-template.yaml` の英語版はハッシュを持たない。

### 5.3. CHANGELOG に書く事項

- 登録簿の一覧（`pjr-index`）の派生ビューへのリンクが開けるようになった。`register build` で作り直すと反映される。
- 一覧の導入文の管理対象に epic と引き継ぎを足した。
- agent の名簿の template に `model` を足した。

### 5.4. 残課題

いずれも確定を妨げないため直していない。

- 生成ビューの `frontmatter_template` の `status` は、`epic-items`・`handoffs`・`inbox` の template が `draft`、ほかの 6 種が `ready` でそろっていない。`status` は変えない指示に従った。
- `agent-members.schema.yaml` は member の `effort` を持つが、起動コマンドの組み立て（`cli:src/exec/agent-config.ts`）は `{effort}` にこの値を使わず、`command_params` から解決する。template には `effort` を足していない。

## 6. 関連ドキュメント

- [[specdojo:pjr-rulebook|プロジェクト登録簿 作成ルール]]
- [[specdojo:people-and-organization-definition-standard|人と組織の定義標準]]
