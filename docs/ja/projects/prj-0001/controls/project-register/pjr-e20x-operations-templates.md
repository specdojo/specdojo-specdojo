---
specdojo:
  id: prj-0001:pjr-e20x-operations-templates
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-29T00:51:17Z"
  due_on: "2027-01-05"
  block_reason: "parent validation failed: cli:lint-fm-changed"
---

# PJR-E20X 運用の template 5 種（opd-index・otp-index・otp・cop-index・cop）を作る

## 1. 概要

確定した運用の型に合わせ、章の見出しと記入欄のある template を日英で作る

## 2. 入力

- 確定した rulebook と sample を元にする。書き方は `opr-index-template` と `opr-template` にそろえる
- `opd-index` は本文に「template は不要」とあり、宣言も `not-needed` のため、両方を直す

## 3. 完了条件

- `cli:docs/ja/specdojo/templates/` に 5 種の template があり、見出しの順・必須の章・表の列が rulebook と sample に合う
- 5 種の rulebook の `template` の宣言と本文が、できた template に合う。ほかの内容と文書の `status` は変えない。template は `draft` とする
- 使い捨てのリポジトリで `deliverable scaffold` を流し、最小の雛形でなく、できた template が使われることを確かめてある。流せない場合は、その旨を対応結果に書く
- 成果物リファレンスの該当の行と、英語版（翻訳元のハッシュを含む）が合っている
- 対応結果に「CHANGELOG に書く事項」がある。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ |
| --- | ---------------------------------- | ---- | ---- | ---- |
| 1   | template 5 種を日英で作る          | ARC  | open | -    |
| 2   | 宣言・本文・リファレンスを合わせる | ARC  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
