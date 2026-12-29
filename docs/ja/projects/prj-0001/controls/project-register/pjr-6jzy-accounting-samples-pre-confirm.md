---
specdojo:
  id: prj-0001:pjr-6jzy-accounting-samples-pre-confirm
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  owner: ARC
  registered_at: "2026-12-29T03:05:44Z"
  block_reason: "executor reported incomplete: 会計連携の sample 12 種と英語版（計 24 ファイル）を、確定済みの型と組の中の整合で確かめて直した。12 種とも、親の検証が通れば確定してよいと判断し、根拠・確定済みの文書の側の食い違い・CHANGELOG に書く事項を個票に書いた。status と確定済みの 6 種は変えていない。"
---

# PJR-6JZY 会計連携の sample 12 種を、確定の前に確かめる

## 1. 概要

きぬやの会計連携の通しの文書のうち draft の 12 種を、確定済みの型と、組の中の整合で確かめて直す。0.23.0 に入れる

## 2. 入力

- 対象は `docs/ja/specdojo/samples/kinuya-accounting-*-sample.md` のうち `status: draft` の 12 種。同じ組の確定済みの文書は変えない
- 組の中の食い違いは PJR-QF2V で一度直した
- indie の方針（2026-12-29）: 0.23.0 は区切りのリリースなので、型の確定の残りをすべて入れる
- 統合先は 0.23.0 のブランチ。`status` は変えない（確定は、この項目の結果を見て indie が決める）

## 3. 完了条件

- 12 種が、対応する確定済みの rulebook の必須の章・列・ID の決まりを満たす
- 組の中で、ID・用語・数値・参照先が食い違わない。食い違いが確定済みの文書の側にあれば、直さず挙げる
- 分冊の見本として、同じ型の代表の sample と違う書き方をしている箇所は、違える理由が読んで分かる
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
