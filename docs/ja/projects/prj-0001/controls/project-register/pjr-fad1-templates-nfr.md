---
specdojo:
  id: prj-0001:pjr-fad1-templates-nfr
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  owner: ARC
  registered_at: "2026-12-29T01:31:52Z"
  derived_from:
    - PJR-2JGP
  depends_on:
    - PJR-E20X
---

# PJR-FAD1 非機能要件の型 9 種の template を作る

## 1. 概要

確定済みで template の無い型のうち、非機能要件の 9 種に日英の template を作る。0.23.0 に入れる

## 2. 入力

- 対象: `nfr-index`・`nfr-availability`・`nfr-integrity`・`nfr-maintainability`・`nfr-operations`・`nfr-performance`・`nfr-reliability`・`nfr-security-safety`・`nfr-usability`
- 書き方は、PJR-E20X で作った運用の template 5 種と、今ある template にそろえる
- 分冊 8 種は章の構成をそろえ、要件 ID と測定の表の列を共通にする。共通の recipe（`nfr-recipe`）と食い違わせない
- 統合先は 0.23.0 のブランチ

## 3. 完了条件

- 対象の型ごとに日英の template があり、見出しの順・必須の章・表の列が rulebook と sample に合う。sample の具体的な値を写していない。template の `status` は `draft` とする
- template が要らないと判断した型は、理由を対応結果に書き、宣言を `not-needed` にする
- rulebook の `template` の宣言と、template に触れた本文が、できた template に合う。ほかの内容と文書の `status` は変えない
- 成果物リファレンスの該当の行と、英語版の翻訳元のハッシュが合っている
- 使い捨てのリポジトリで `deliverable scaffold` を流し、できた template が使われることを確かめてある。流せない場合は、その旨を対応結果に書く
- 対応結果に「CHANGELOG に書く事項」がある。`CHANGELOG.md` は変えない。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                               | 担当 | 状態 | メモ |
| --- | ---------------------------------- | ---- | ---- | ---- |
| 1   | template を日英で作る              | ARC  | open | -    |
| 2   | 宣言・本文・リファレンスを合わせる | ARC  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
