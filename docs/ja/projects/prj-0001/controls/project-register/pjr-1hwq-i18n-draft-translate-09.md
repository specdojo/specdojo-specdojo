---
specdojo:
  id: prj-0001:pjr-1hwq-i18n-draft-translate-09
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T22:40:38Z"
  completed_at: "2026-12-23T06:52:09Z"
  conclusion: 第 09 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-1HWQ draft の文書と型を英訳する（第 9 組／18）

## 1. 概要

draft の英訳のうち第 9 組の 14 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 14 件の英語版が、下のパスにある。原文は cli の日本語版の同じ相対パスで、`specdojo.id` は原文と同じである。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/en/specdojo/rulebooks/imp-business-rulebook.md`
  - `cli:docs/en/specdojo/samples/imp-business-sample.md`
  - `cli:docs/en/specdojo/rulebooks/imp-data-rulebook.md`
  - `cli:docs/en/specdojo/samples/imp-data-sample.md`
  - `cli:docs/en/specdojo/rulebooks/imp-interface-rulebook.md`
  - `cli:docs/en/specdojo/samples/imp-interface-sample.md`
  - `cli:docs/en/specdojo/rulebooks/imp-operations-rulebook.md`
  - `cli:docs/en/specdojo/samples/imp-operations-sample.md`
  - `cli:docs/en/specdojo/recipes/mip-index-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/mip-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/mip-index-sample.md`
  - `cli:docs/en/specdojo/templates/mip-index-template.md`
  - `cli:docs/en/specdojo/rulebooks/mm-rulebook.md`
  - `cli:docs/en/specdojo/samples/mm-sample.md`
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ                                                                                      |
| --- | ---------------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------- |
| 1   | 14 件の英語版を翻訳標準と用語集に従って作る          | DEV  | done | 完了条件に挙げた 14 件を新しく作った                                                      |
| 2   | 整形し、行数・表の行数・残った日本語を原文と照合する | DEV  | done | prettier で整形。構造の検査と lint は親の検証、用語の警告の一覧は orchestrator が確かめる |

## 5. 対応結果

完了条件に挙げた 14 件の英語版を `cli:docs/en/specdojo/` に作った。日本語の原文・翻訳標準・用語集・検査は変えていない。一時ファイルは作っていない。

残した日本語（翻訳標準の「バッククォートの中の値は日本語でもそのまま残し、英語の説明を添える」による）:

- 影響調査の作成ルール 4 件: `要`・`否`・`高`・`中`・`低`・`実施`・`代替`・`見送り`・`受入`・`条件付き受入`。表の許可値を示す箇所で、直後に英語を添えた。
- `imp-business-sample.md`: 優先対応の値を説明する文の `要`・`否`。表のセルは `Needed`・`Not needed` とした。

用語集に無い語と訳:

| 場所                | 語と訳                                                                                                                                                                                                                                                                                                         |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 影響調査の 8 件     | 変更要否: need for change、優先対応: priority response、対応項目: response item、判断根拠: basis for the decision、集約規則: aggregation rule、境界値: boundary value、許容停止時間: allowed downtime、転記先の登録項目: register item copied to、波及先: affected document                                    |
| 影響調査の完成例    | 商品マスタ: product master、バーコード値: barcode value、値引き額・値引き理由: discount amount / discount reason、キャンペーン適用履歴: campaign application history、差分手順書: supplementary procedure document                                                                                             |
| 影響調査（I/F）2 件 | 契約互換性: contract compatibility、障害波及: failure propagation、連携先: integration partner、調整先: party to coordinate with                                                                                                                                                                               |
| 移行計画の 4 件     | 成功条件: success condition、判定点: decision point、許容誤差: tolerance、切替日: switchover day、並行記録: parallel recording、正本切替: switch of the authoritative source、転記用の表: copying sheet、最終棚卸: final stocktaking、読み合わせ: read-through check（既訳のカットオーバー計画の訳にそろえた） |
| 議事録の 2 件       | 決定事項: decision、アクションアイテム: action item、保留事項: pending matter、欠品速報: stockout alert                                                                                                                                                                                                        |

用語集の訳を使わなかった語: 影響調査の「影響度」は、用語集の訳 `influence` がステークホルダー分析の意味のため、プロジェクト登録簿の作成ルールの既訳に合わせて `degree of impact` とした。個別の決定の個票を指す「決定記録」は、一覧を指す `decision log` ではなく `decision ticket` とした。どちらも用語の警告に出ることがある。

参照先の英語版がまだ無いもの:

- `specdojo:dmd-rulebook`: `mip-index-rulebook.md` が挙げる章を “Position in the documentation”・“Conditions for not creating a verification plan”・“Verification method”・“Migration procedure” と訳した。英語版ができたら見出しと照らす。
- `specdojo:ifx-index-sample`・`specdojo:ifx-msg-sample`: `imp-interface-sample.md` が挙げる文書名と I/F 名を訳した。

原文で気づいた点（原文は変えず、書かれているとおりに訳した）:

- `imp-interface-sample.md` の仮定が、廃止された「影響調査（テスト）」を挙げている。
- `imp-data-rulebook.md` と `imp-operations-rulebook.md` の良い例にある「本文要件の4観点」は、実際には記述ガイドの「影響分析サマリ」で定めている。

## 6. 関連ドキュメント

- 根拠: 翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md`、用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`
- 派生元: `PJR-CYHR`
