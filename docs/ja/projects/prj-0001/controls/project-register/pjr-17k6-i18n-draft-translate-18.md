---
specdojo:
  id: prj-0001:pjr-17k6-i18n-draft-translate-18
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
  registered_at: "2026-12-22T22:41:24Z"
  completed_at: "2026-12-23T06:57:36Z"
  conclusion: 第 18 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-17K6 draft の文書と型を英訳する（第 18 組／18）

## 1. 概要

draft の英訳のうち第 18 組の 4 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 4 件の英語版が、下のパスにある。原文は cli の日本語版の同じ相対パスで、`specdojo.id` は原文と同じである。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/en/specdojo/samples/kinuya-accounting-mip-index-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-prj-overview-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-prj-scope-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample.md`
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                             | 担当         | 状態 | メモ                                                                                         |
| --- | -------------------------------- | ------------ | ---- | -------------------------------------------------------------------------------------------- |
| 1   | 4 件を英訳する                   | DEV          | done | 完了条件に挙げた 4 件を新しく作った                                                          |
| 2   | 原文と突き合わせ、整形する       | DEV          | done | 見出し番号・wikilink・表の行数の一致と、日本語が残っていないことを確かめた                   |
| 3   | 構造の検査と用語の警告を確かめる | orchestrator | open | `translation-structure` は executor に許可されていないため、親の検証と orchestrator に任せる |

## 5. 対応結果

- 完了条件に挙げた 4 件を英訳した。日本語のまま残した箇所は無い。原文・翻訳標準・用語集は変えていない。
- 参照先の英語版がまだ無い章の名前は、次のとおり。訳は既存の `dmd-sample` の英語版の見出しに合わせた。参照先を訳すときは同じ文字列にする。
  - `kinuya-accounting-dmd-opening-balance-sample`（参照元は `mip-index`）: “Performance / time estimates”、“Migration procedure (manual / batch / tool)”、“Verification method (count comparison / sample comparison / key values)”
  - `kinuya-accounting-bac-sample`（参照元は `prj-overview`）: 章の名前ではなく、本文の「共通前提」を common premises として挙げた
- 用語集に無い語は、次の訳にした。場所の `mip`・`overview`・`scope`・`criteria` は、4 件を上から順に指す。

| 語                                   | 訳                                                         | 場所                                |
| ------------------------------------ | ---------------------------------------------------------- | ----------------------------------- |
| 橋渡し                               | bridge                                                     | 4 件                                |
| 今の税理士 / 後継の税理士            | current / successor tax accountant                         | 4 件                                |
| クラウド会計サービス                 | cloud accounting service                                   | `mip`・`overview`・`scope`          |
| 手書きの帳面 / 帳簿                  | handwritten books / books                                  | 4 件                                |
| 仕訳 / 打ち消しの仕訳 / 仕訳帳       | journal entry / reversing journal entry / journal          | 4 件（打ち消しは `mip` 以外）       |
| 取り込み / 取り込み記録              | import / import record                                     | 4 件                                |
| 月次の確認資料                       | monthly check report                                       | 4 件                                |
| 勘定科目 / 補助科目 / 勘定科目対応表 | account / subaccount / account mapping table               | 4 件（補助科目は `scope` だけ）     |
| 税区分                               | tax category                                               | 4 件                                |
| 開始残高                             | opening balance                                            | 4 件                                |
| 元入金                               | owner's capital                                            | 4 件                                |
| 商品（勘定科目）                     | product inventory                                          | 4 件                                |
| 普通預金 / 売掛金 / 買掛金           | ordinary deposits / accounts receivable / accounts payable | `mip`・`scope`・`criteria`          |
| 現金過不足                           | cash overages and shortages                                | `overview`・`scope`                 |
| 決算 / 決算書 / 試算表               | annual accounts / financial statements / trial balance     | 4 件（決算書・試算表は `mip` 以外） |
| 青色申告 / 白色申告                  | blue tax return / white tax return                         | `overview`・`criteria`              |
| 免税事業者                           | tax-exempt business                                        | `mip`・`overview`・`criteria`       |
| 問屋                                 | wholesaler                                                 | `mip`・`overview`・`scope`          |
| 営業日の暦                           | business day calendar                                      | `scope`                             |

- 残課題: 用語集に無い上の語は、きぬや会計の他の完成例の英訳とそろえる必要がある。用語集へ足すかは orchestrator が決める。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:gl-sample|用語集（駄菓子屋きぬやの販売・在庫・つけ管理）]]
