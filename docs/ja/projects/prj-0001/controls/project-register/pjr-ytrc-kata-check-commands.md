---
specdojo:
  id: prj-0001:pjr-ytrc-kata-check-commands
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: easy
  owner: ARC
  registered_at: "2026-12-28T07:31:55Z"
  due_on: "2026-12-30"
  derived_from:
    - PJR-XZMX
---

# PJR-YTRC 型の本文が挙げる検査コマンドを、利用者のリポジトリで動く形に直す

## 1. 概要

rulebook と recipe の本文に、SpecDojo 本体でしか動かない `npm run lint:fm` などが残っている。標準とガイドと同じ形にそろえる。

## 2. 入力

- 標準とガイドは PJR-XZMX で直した。見つかっているのは recipe 2 件（`bps-recipe`・`sac-recipe`）と rulebook 13 件（`cdfd-rulebook`・`prj-overview-rulebook` など）
- 入れる版は 0.23.0。型の確定の前に行う

## 3. 完了条件

- `cli:docs/ja/specdojo/` の型（rulebook・recipe・sample・template）で、`npm run` の検査コマンドを挙げる箇所を洗い出し、利用者のリポジトリで動く形か、ドキュメントメタ情報標準の `バリデーション` への参照に直してある。SpecDojo のリポジトリでだけ使うと断ってある箇所は変えない
- 直した箇所と変えなかった箇所を、対応結果に一覧で書いてある
- 確定済み（`ready`）の型は、この文だけを直す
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
