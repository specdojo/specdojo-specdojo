---
specdojo:
  id: prj-0001:pjr-yvpb-sysd-samples-pre-confirm
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: ARC
  registered_at: "2026-12-29T03:05:48Z"
  completed_at: "2026-12-29T05:50:15Z"
  conclusion: システム設計の sample 2 種を型と照らして直した。2 種とも確定してよいと判断し、確定は indie に伺う。確定済みの sample の側の食い違い 4 件は、扱いを別に伺う。
---

# PJR-YVPB システム設計の sample 2 種を、確定の前に確かめる

## 1. 概要

sysd-head-office 系の draft の 2 種を、確定済みの sysd の型に照らして直す。0.23.0 に入れる

## 2. 入力

- 対象は `sysd-head-office-sample` と `sysd-head-office-product-lookup-sample`（日英）
- indie の方針（2026-12-29）: 0.23.0 は区切りのリリースなので、型の確定の残りをすべて入れる
- 統合先は 0.23.0 のブランチ。`status` は変えない（確定は、この項目の結果を見て indie が決める）

## 3. 完了条件

- 確定済みの `sysd-rulebook` の必須の章・ID の決まりを満たす
- `sysd-index-sample`・`sysd-cross-cutting-policy-sample`・`clis-sample`・`ifx-index-sample` と、ID・用語・参照先が食い違わない
- 設計の要素が、参照する仕様と要件のどれに当たるかを読み取れる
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

### 5.1. 実施内容

`cli` の `docs/ja/specdojo/samples/` と `docs/en/specdojo/samples/` で、対象 2 種の日英を直し、英語版の `source_hash` を合わせた。`status` は `draft` のままとした。

- 共通（2 種）: 検証観点の表に、対応する規則・仕様・要件の列を足し、CLI 契約一覧への導線を足した。
- 共通設計: 売上登録は取引番号と明細を保存してから依頼すること（重要フロー `scf-001`）を明記した。
- 商品照会設計: 部品名を共通設計と横断ルールの「販売処理」にそろえた。失敗の表に CLI 仕様の事象と終了コードを足し、設定・認証と取引状態で照会前に止まる行を足した。照会の I/F 仕様 `ifx-api-kinuya-products.yaml` の位置づけと、OPR がないことを書いた。

### 5.2. 確定の判断

| 対象                                             | 判断         | 根拠                                                                                                                                                                                              |
| ------------------------------------------------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sysd-head-office-sample`（日英）                | 確定してよい | hub の必須の観点、子設計一覧の列、責務の表の列、ID の決まりを満たす。索引・横断ルール・CLI 仕様・I/F 一覧との食い違いは直した。受付照会の未決は本文に影響と扱いがある                             |
| `sysd-head-office-product-lookup-sample`（日英） | 確定してよい | 子設計の必須の観点と `part_of` を満たす。失敗・再試行は `scp-ERR-001`・`scp-RET-001`・`scp-TIM-001` と CLI 仕様の表示に対応する。時間・回数の値と契約の未作成は、未決事項に影響と解消の条件がある |

検査は未実施で、親の検証で確かめる。判断は検査が通ることを前提とする。

### 5.3. 直さずに残した案と影響

いずれも対象外の確定済みの sample の直しが要る。対象 2 種の確定は妨げないと判断した。

1. `sysd-index-sample` の「関連ドキュメント導線」に、本部連携の設計がない。案: 「構成・システム設計」の行に共通設計を足す。影響: 同 sample の日英。
2. 商品照会の契約の正本の呼び方が、`sysd-index-sample`（`contracts/products.openapi.yaml`）と、`clis-sample`・`cbt-contracts-sample`・`ifx-index-sample`（`ifx-api-kinuya-products.yaml`）で分かれる。案: 契約の正本を `contracts/`、`ifx-api-*` を導線と責任分界の仕様として、後の 3 種の表現を直す。影響: 3 種の日英。
3. テストの置き場が、`sysd-index-sample`・`sysd-cross-cutting-policy-sample`・対象 2 種（`tests/cli/`・`tests/infra/`・`tests/storage/`）と、`cbt-contracts-sample`（`tests/integration/`・`tests/unit/`・`tests/contract/`）で異なる。案: CLI テスト方針の分け方に寄せる。影響: sysd の 4 種の日英の検証手順。
4. `nfr-rel-002`（瞬断から操作のやり直しなしで回復）は、本 CLI が売上登録を自動で再送しないことと両立するか読み取れない。`cbt-contracts-sample` の母集団にも除外にも載っていない。案: 同 sample に扱い（本 CLI は対象外など）を足す。影響: 同 sample の日英と、対象外とする理由の合意。

### 5.4. CHANGELOG に書く事項

- 本部連携の共通設計と商品照会設計の sample（日英）で、検証観点から対応する規則・仕様・要件をたどれるようにした。
- 商品照会設計の sample で、失敗ごとの CLI の事象と終了コードを示し、照会前に止まる失敗を足し、部品名を「販売処理」にそろえた。

## 6. 関連ドキュメント

- 対象: [[specdojo:sysd-head-office-sample]]、[[specdojo:sysd-head-office-product-lookup-sample]]
- 根拠: [[specdojo:sysd-rulebook]]、[[specdojo:sysd-index-sample]]、[[specdojo:sysd-cross-cutting-policy-sample]]、[[specdojo:clis-sample]]、[[specdojo:ifx-index-sample]]、[[specdojo:cbt-contracts-sample]]
