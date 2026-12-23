---
specdojo:
  id: prj-0001:pjr-6g0v-i18n-draft-translate-17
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
  registered_at: "2026-12-22T22:41:19Z"
  completed_at: "2026-12-23T06:56:59Z"
  conclusion: 第 17 組の英語版が feature/v0.20.0-i18n にそろった。
  derived_from:
    - PJR-CYHR
---

# PJR-6G0V draft の文書と型を英訳する（第 17 組／18）

## 1. 概要

draft の英訳のうち第 17 組の 13 件を、翻訳標準と用語集に従って英訳する

## 2. 入力

- 2026-12-23 に indie が、用語をそろえた後に draft の英訳を進めることを承認した
- 訳すのは opus、レビューは同じ組の別の項目で fable が行う

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 13 件の英語版が、下のパスにある。原文は cli の日本語版の同じ相対パスで、`specdojo.id` は原文と同じである。`translated_from` は今の形式（`locale`・`source_hash`・`date`）で、`status` は draft である。
  - `cli:docs/en/specdojo/samples/kinuya-accounting-bac-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-bes-advisor-report-sent-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-bes-import-reconciled-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-bes-journal-file-issued-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-bps-advisor-report-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-bps-import-reconciliation-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-bps-monthly-journal-file-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-br-journal-mapping-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-br-monthly-import-content-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-br-receivable-check-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-cdfd-bridge-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-cdfd-overview-sample.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-dmd-opening-balance-sample.md`
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従っている。
- 本文・表・図のラベル・例のどこにも、日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で、語・訳・場所を対応結果に書く（日本語のまま残さない）。
- 規則の強さ・条件・例外・数値・範囲が原文と同じである。「べき」でも、実行や完了を止める条件なら必須として訳す。
- 英語だけで読んで意味が通る。直訳で係り先や主語が分からない文が無い。
- 名前を挙げている章は、英語版がある参照先の見出しと同じ文字列である。参照先の英語版がまだ無いものは、一覧にして対応結果に書く。
- 対象の件数が多いので、対応結果は要点だけにし、1 件ずつの説明は書かない。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                 | 担当 | 状態 | メモ                                                                                                                               |
| --- | ------------------------------------ | ---- | ---- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 完成例 13 件を英訳する               | DEV  | done | `cli:docs/en/specdojo/samples/` に 13 件を新規作成                                                                                 |
| 2   | 原文との構造と日本語の残りを照合する | DEV  | done | 行数・表の行数・リンクの並び・図の日本語を含まない行を手元で照合。構造の検査のコマンドは executor から起動できず、親の検証に任せる |

## 5. 対応結果

完了条件の 13 件の英語版を、`status: draft` で `cli:docs/en/specdojo/samples/` に作った。Prettier と markdownlint は通った。`specdojo-docs-lint translation-structure` は executor から起動できなかったため、error は親の検証の `test:docs` で、用語の warning は orchestrator が確かめる。

### 5.1. 日本語を残した箇所

- `kinuya-accounting-br-journal-mapping-sample` の M-05 の摘要の例だけ。翻訳標準の、バッククォートの中の値は日本語のまま残して英語の説明を添える決まりに従った。

### 5.2. 用語集に無い語

次の語は、13 件で同じ訳にそろえた。第 18 組（PJR-17K6）の会計の完成例 4 件も同じ題材のため、同じ訳を使う必要がある。

| 語                                    | 訳                                                                         | 場所     |
| ------------------------------------- | -------------------------------------------------------------------------- | -------- |
| きぬや会計の橋渡し / 橋渡し           | Kinuya accounting bridge / bridge                                          | 全体     |
| 後継の税理士 / 今の税理士             | successor tax accountant / current tax accountant                          | 全体     |
| クラウド会計サービス                  | cloud accounting service                                                   | 全体     |
| 販売管理                              | sales management                                                           | 全体     |
| 締め / 締め日 / 版                    | closing / closing date / version                                           | 全体     |
| 仕訳 / 月次の仕訳ファイル             | entry（初出は journal entry）/ monthly journal file                        | 全体     |
| 取り込み / 取り込み記録               | import / import log                                                        | 全体     |
| 取り込みの照合 / 照合済み             | import reconciliation / reconciled（用語集の「照合」の別名 `reconcile`）   | 全体     |
| 二重の登録 / 未登録                   | duplicate registration / unregistered                                      | 全体     |
| 打ち消し / 訂正 / 訂正後の仕訳        | reversal / correction / corrected entry                                    | 全体     |
| 直し / 直しのファイル                 | fix / fix file                                                             | 全体     |
| 対象なし / 年度外 / 年度外の訂正      | nothing to import / out of fiscal year / out-of-year correction            | 全体     |
| 判定不能 / 要確認 / 判定しない        | undecidable / needs confirmation / make no decision                        | BR・BPS  |
| 月次の確認資料                        | monthly confirmation report                                                | 全体     |
| 勘定科目 / 補助科目 / 税区分          | account / subaccount / tax category                                        | 全体     |
| 勘定科目対応表 / 勘定科目のそろえ     | account mapping table / account alignment                                  | 全体     |
| 借方 / 貸方 / 摘要                    | debit / credit / description                                               | 全体     |
| つけ売上 / つけの入金                 | credit sales / credit payments received                                    | 全体     |
| 売掛金（つけ）/ 買掛金                | accounts receivable (sales on credit) / accounts payable                   | 全体     |
| 現金過剰 / 現金不足 / 雑収入 / 雑損失 | cash overage / cash shortage / miscellaneous income / miscellaneous losses | 全体     |
| 普通預金 / 元入金 / 開始残高          | ordinary deposits / owner's capital / opening balance                      | BAC・DMD |
| 商品（勘定科目）                      | merchandise                                                                | BAC・DMD |
| 営業日の暦 / 休業日                   | business day calendar / non-business day                                   | 全体     |
| 問屋 / 免税事業者                     | wholesaler / tax-exempt business                                           | 全体     |
| 受入確認用の帳簿                      | books for acceptance checks                                                | BAC      |

### 5.3. 英語版がまだ無い参照先

どれも第 18 組の対象である。文書名は型の英語名で書いたため、英語版の表題ができたら照らす。

- `kinuya-accounting-prj-success-criteria-and-acceptance-criteria-sample`
- `kinuya-accounting-mip-index-sample`
- `kinuya-accounting-prj-overview-sample`
- `kinuya-accounting-prj-scope-sample`（`based_on` だけ）

### 5.4. 原文で確かめたい点

- `kinuya-accounting-bps-import-reconciliation-sample` の E-01 の処置「年度を切り替えていなければ、前の年度に戻せるか確かめる」は、切り替えていないのに前の年度へ戻すと読め、条件が逆の可能性がある。訳は原文どおりにした。原文を直すときは、訳も合わせて直す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cyhr-i18n-docs-and-kata]]: 英訳の統括
- [[specdojo:translation-standard|翻訳標準]]: 訳し方の決まり
