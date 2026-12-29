---
specdojo:
  id: prj-0001:pjr-q8wc-fill-execution-guard-gaps
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  owner: DEV
  registered_at: "2026-12-29T02:52:14Z"
  derived_from:
    - PJR-7QG0
---

# PJR-Q8WC 実行の守りの欠け（runner の in-place の commit と、止めた記録）を直す

## 1. 概要

設計の照合で分かった守りの欠けを実装で直す。0.23.0 に入れる

## 2. 入力

- 設計 `sysd-execution-security` の「仕様・要件との照合と案」の食い違い 2〜5 と `Q-02`。案を採ることを indie が承認した（2026-12-29）
- 仕様は `sf-execution-guard`。文書の直しは別の項目で行い、この項目では変えない
- 統合先は 0.23.0 のブランチ

## 3. 完了条件

- 登録簿の run を in-place で流し、runner が commit するとき、commit の前に、agent による `ready` への昇格と、範囲の外の変更を確かめて止まる。起動の前からあった利用者の変更では止めない
- review の段が product を変えて止めたとき、`ready` への昇格で止めたとき、範囲の外の変更で止めたときに、機構名・対象・理由が標準エラーに出て、result の申し送りに残る。機構名は標準エラーと申し送りで 1 つにそろえる。見張りが読む `commit-scope:` の行の先頭は変えない
- job の親が設定の変化で止めたとき、理由が job の実行の記録に残る
- 人の実行と、runner が commit しない in-place の実行の動きは変えない
- 上の場合分けのテストがある。ガイドとリファレンスの説明（日英、翻訳元のハッシュを含む）が実際の動きに合う
- 決めた機構名と、仕様・設計で直すべき行を対応結果に書く
- `CHANGELOG.md` と保護された設定は変えない。対応結果に「CHANGELOG に書く事項」がある。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                  | 担当 | 状態 | メモ |
| --- | ------------------------------------- | ---- | ---- | ---- |
| 1   | in-place の commit の前の確かめを足す | DEV  | open | -    |
| 2   | 止めた記録と機構名をそろえる          | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
