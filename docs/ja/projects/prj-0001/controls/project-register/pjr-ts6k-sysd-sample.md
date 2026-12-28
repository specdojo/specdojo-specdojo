---
specdojo:
  id: prj-0001:pjr-ts6k-sysd-sample
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T01:40:42Z"
  due_on: null
  block_reason: "executor rate limit reached; rate limit fallback: opus-executor -> sonnet-executor at 2026-12-28T13:58:49.057Z"
  derived_from:
    - PJR-V3F0
  commit_type: feat
  commit_scope: kata
---

# PJR-TS6K 個別のシステム設計（sysd）の見本を作る

## 1. 概要

章の構成が任意で書き始めにくい sysd に、完成例の sample を足す。

## 2. 入力

- 由来: PJR-V3F0（Fable のレビュー）と、indie の決定（2026-12-28、R3）。`sysd` の型は sample が無いまま確定し、sample は後で作る
- specdojo-cli の製品文書に、実際の個別のシステム設計が 8 件ある
- 入れる版: 0.23.0。間に合わなければ次の版でよい

## 3. 完了条件

- 個別のシステム設計の sample が、sample の記述標準と共通の題材（駄菓子屋の販売管理）に沿ってあり、rulebook の 8 つの観点を追える。
- 製品文書の実例を読み、書き方で参考にした点を対応結果に書いてある。製品の中身は写さない。
- rulebook が sample を宣言し、sample は不要とする本文があれば直してある。
- 英語版があり、翻訳元のハッシュが合っている。
- 文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
