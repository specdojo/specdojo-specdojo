---
specdojo:
  id: prj-0001:pjr-hmpa-opr-index-template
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
  registered_at: "2026-12-28T07:17:45Z"
  due_on: "2026-12-30"
  block_reason: "parent validation failed: cli:lint-fm-changed"
  derived_from:
    - PJR-BDKR
---

# PJR-HMPA 運用手順書の入口（opr-index）用の template を作る

## 1. 概要

分冊用の opr-template は章の構成が合わず、入口の文書には使えない。書き始めの形をそろえるため、opr-index 用の template を新しく作る。

## 2. 入力

- 利用者の決定（2026-12-28）。入口用の template を新しく作る。`opr-template` を兼用に直す案と、`not-needed` のままにする案は採らない
- 同じ日の決定で、影響調査の 4 種の template は今の宣言のままとする（`imp-operations` だけ `not-needed`）。この項目では変えない
- 入れる版は 0.23.0

## 3. 完了条件

- `cli:docs/ja/specdojo/templates/opr-index-template.md` があり、章の構成が `opr-index` の rulebook と sample に合っている。ほかの入口用の template（`*-index-template`）と書き方がそろっている
- `opr-index` の rulebook の `template` の宣言と、template を不要と書いてある本文の文が、新しい template に合っている。recipe の宣言は変えない
- `opr-template` と影響調査の型は変えていない
- 英語版を作り、翻訳元のハッシュと、成果物リファレンスの型の列も合わせてある
- `CHANGELOG.md`・保護された設定・ほかの文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
