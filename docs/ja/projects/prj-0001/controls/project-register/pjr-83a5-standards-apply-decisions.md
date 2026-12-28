---
specdojo:
  id: prj-0001:pjr-83a5-standards-apply-decisions
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-28T06:26:11Z"
  due_on: "2026-12-30"
  derived_from:
    - PJR-4S1A
  depends_on:
    - PJR-VXVM
    - PJR-XZMX
---

# PJR-83A5 標準に、昇格の承認・章の名前・表の前の文の決定を反映する

## 1. 概要

標準の見直しで決めた 5 点のうち、ロールの追加を除く 4 点を、標準と、同じことを書いたガイドへ反映する。

## 2. 入力

- 決定は PJR-4S1A の D-1・D-3・S-1・Sa-1。D-2 は別の項目で行う。入れる版は 0.23.0
- 対象の標準は PJR-VXVM と PJR-XZMX でも直しているため、その後に行う

## 3. 完了条件

- D-1 は、Git ブランチ運用標準とブランチワークフローガイドの両方で、同じ条件（merge commit・必須の検査の合格・本人の確認・承認者が加わったら戻す）になっている
- S-1 は、Standard 記述標準の章構成の表が、章の役割を示すものだと読める。既存の標準の章の名前は変えない
- Sa-1 は、対象の 2 種類の表が、初めて読む人にも見分けられる。既存の sample のうち、対象なのに 1 文が無いものは直してある
- D-3 は、`test-document-scope-standard` の `status` を変えず、確定の対象に入れないことを対応結果に書いてある
- 英語版を同じ内容に直し、翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
