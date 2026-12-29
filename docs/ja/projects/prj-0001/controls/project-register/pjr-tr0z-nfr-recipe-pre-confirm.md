---
specdojo:
  id: prj-0001:pjr-tr0z-nfr-recipe-pre-confirm
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: ARC
  registered_at: "2026-12-29T03:05:32Z"
  completed_at: "2026-12-29T06:13:00Z"
  conclusion: nfr-recipe の表と問いを、確定済みの見本と template に合わせた。確定してよいと判断し、確定は indie に伺う。
---

# PJR-TR0Z nfr-recipe を直し、確定できる状態にする

## 1. 概要

性能の測定の表の書き方が見本・template と食い違うため、見本に合わせて直す。0.23.0 に入れる

## 2. 入力

- 対象は `nfr-recipe` だけ。食い違いは PJR-FAD1 の「残課題」にある（性能の測定環境・計測条件の列、信頼性の「検証先」、可用性の「記録先」）
- `nfr-*` の rulebook と sample は確定済み。recipe をそちらに合わせる
- indie の方針（2026-12-29）: 0.23.0 は区切りのリリースなので、型の確定の残りをすべて入れる
- 統合先は 0.23.0 のブランチ。`status` は変えない（確定は、この項目の結果を見て indie が決める）

## 3. 完了条件

- recipe の手順・表の列・例が、確定済みの rulebook 9 種と sample 9 種、PJR-FAD1 の template と食い違わない
- 新しく書く人が、型ごとの違い（足す列）を recipe から読み取れる
- 見つけた問題を直してある。利用者が既に書いた文書の直しが要る変更（章・列・ID の決まりの変更など）は、直さずに案と影響を対応結果に挙げる
- 対応結果に、対象ごとの「確定してよい / 直しが残る」の判断と根拠、「CHANGELOG に書く事項」がある
- 英語版があるものは中身と翻訳元のハッシュを合わせる
- 検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                             | 担当 | 状態 | メモ                                               |
| --- | -------------------------------- | ---- | ---- | -------------------------------------------------- |
| 1   | 対象を型・標準・CLI と照らす     | ARC  | done | 9 種の rulebook・sample・template と recipe を照合 |
| 2   | 直し、確定してよいかの判断を書く | ARC  | done | 日英 recipe を修正し、判断と変更履歴案を記録       |

## 5. 対応結果

- `cli:docs/ja/specdojo/recipes/nfr-recipe.md` と英語版を修正。信頼性の `方法`・`測定のしかた`・`検証先`、可用性の `記録先`、性能の `測定環境・計測条件` を明示し、各分冊の追加列を template に合わせた。英語版の翻訳元ハッシュも更新した。
- 確定してよいという判断: 信頼性は測定方法の分割・判定者・検証先、可用性は測定期間・記録先、性能は測定環境・計測条件と合格条件を sample と template に合わせた。保守性・完全性・運用・操作性・機密性と安全性は各々の判定者・合否条件・未達時の扱い・検証先を対応する型に合わせた。入口 `nfr-index` は分冊共通 recipe の対象外であり、入口の章や列を分冊に課していない。いずれも今回の照合範囲で直しは残らない。最終的な確定は indie が行う。
- 利用者が既に書いた文書の章・列・ID の決まりを変える案は見つかっていない。今回の修正は既に確定した型に沿う書き方の説明である。
- CHANGELOG に書く事項: 非機能要件の分冊共通 recipe で、測定表の分冊ごとの列と性能の計測条件の記入先を、rulebook・sample・template に合わせた。
- 再開時の対応: 英語版の追加列の表は保守性と操作性が別の行で、日本語版と行数が違っていたため 1 行にまとめた。列名は型に合わせ、保守性は `Judged by`、操作性は `Assessor` のまま書き分けた。
- 検査は親 runner に委ねる。

## 6. 関連ドキュメント

- [[specdojo:nfr-recipe|非機能要件（分冊共通）作成レシピ]]
- [[prj-0001:pjr-fad1-templates-nfr|非機能要件の型 9 種の template]]
