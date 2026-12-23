---
specdojo:
  id: prj-0001:pjr-qf2v-kinuya-set-contradictions
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-23T17:11:32Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-23T22:49:26Z"
  conclusion: きぬやの会計の完成例の食い違い 12 件を、indie が決めた 6 件の答えに沿って、日英の両方で直した
  derived_from:
    - PJR-XDH9
---

# PJR-QF2V きぬやの会計の完成例の、文書の間の食い違い 12 件を直す

## 1. 概要

一式を通して読んで見つかった食い違いを直す。6 件は直す先が決まっていて、6 件は indie の判断を受けてから直す

## 2. 入力

- 食い違いの内容は PJR-XDH9 の対応結果「きぬやの会計の一式で試した結果」の C-01〜C-12 にある

2026-12-24 に indie が、判断が要る 6 件を次のとおり決めた。

- C-01: 否決のときは、次の月の照合の後に判定し直す。同じ月の直しのファイルは 1〜11 月では使わない。
- C-02: 営業日の無い月のつけ残高は、前の営業日の締め後の残高と比べる。
- C-03: つけ残高は、販売管理も帳簿も月の末日の残高で比べる。最終営業日より後の休業日につけの締めがあれば、それも含める。
- C-08: 営業日の暦は、2027 年 1 月分を入れる仕事を移行計画に、毎月の分を入れて直す仕事を月次の業務（P-01）に置く。
- C-09: 現金の預け入れと、店主の家計への引き出しは、店主がクラウド会計サービスに直接入力する。橋渡しの範囲外と明記する。事実の台帳の M-04 も、この答えに合わせる。
- C-10: 年度の境目の動きは、機能としては範囲に含め、2027 年 7 月以降の運用だけを範囲の外とすると明記する。受入条件 BAC-07・BAC-09 は残す。

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 食い違い C-04〜C-07・C-11・C-12 を、PJR-XDH9 の対応結果に書いた「直す先」のとおりに直してある。直した文書と箇所が対応結果の表で分かる。
- 食い違い C-01・C-02・C-03・C-08・C-09・C-10 を、この個票の入力に書いた indie の答えのとおりに直してある。答えが書かれていないものは直さず、残した番号を対応結果に書く。
- 直した語・値・条件・ID を一式の 17 文書（`cli:docs/ja/specdojo/samples/kinuya-accounting-*-sample.md`）でもう一度検索し、新しい食い違いが無い。
- 判定例の件数と金額は、計算し直して合っている。
- 英語版が既にある文書は、日本語版と同じ意味に直し、`translated_from` を今の原文に合わせる。
- 整形・lint・関係する単体テストが通る。全件のテストと `docs:build` は親の検証とオーケストレーターが確かめる。報告の validations には載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                               | 担当         | 状態 | メモ                                     |
| --- | -------------------------------------------------- | ------------ | ---- | ---------------------------------------- |
| 1   | 判断が要る 6 件の答えを indie から受け、入力に書く | orchestrator | done | 2026-12-24 に indie が推奨どおりと決めた |
| 2   | 12 件を直し、一式を検索し直す                      | executor     | done | 12 件とも直した。箇所は対応結果の表      |

## 5. 対応結果

### 5.1. 直した文書と箇所

12 件とも直した。直さずに残した番号は無い。文書名は `cli:docs/ja/specdojo/samples/kinuya-accounting-<名前>-sample.md` の `<名前>` で書く。英語版（`cli:docs/en/specdojo/samples/` の同じ名前）も同じ箇所を直した。

| 番号 | 直した文書と箇所                                                                                                                                                                                                                                                                                                        |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C-01 | `prj-success-criteria-and-acceptance-criteria`: 判定手順と証跡の否決の扱い。AC-01〜AC-03・AC-05・AC-06 は次の月の照合の後に判定し直し、同じ月の直しのファイルは作らない。AC-04 は移行計画の失敗時の扱いに従う                                                                                                           |
| C-02 | `br-receivable-check`: 入力、R-01、Z-01、判定例 N-08（追加）。営業日の無い月は、その前の営業日の締め後と比べる                                                                                                                                                                                                          |
| C-03 | `br-receivable-check`: 入力、R-02、判定例 N-07（追加）。`bps-advisor-report`: 入力の名前と S-01。`bps-monthly-journal-file`: 前提条件に、最終営業日より後の休業日の締めの確定を追加                                                                                                                                     |
| C-04 | `br-receivable-check`: 対象外。`bps-advisor-report`: 対象外と出力（不一致あり）。`bes-advisor-report-sent`: 発生条件                                                                                                                                                                                                    |
| C-05 | `cdfd-bridge`: P-01 の図の説明。「対象なし」は照合結果の無い月だけに残した                                                                                                                                                                                                                                              |
| C-06 | `cdfd-overview`: 図の線（後継の税理士への年度外の訂正、取り込み記録）。`cdfd-bridge`: P-01 の図と P-01-03 の完了条件。`bps-monthly-journal-file`: S-04                                                                                                                                                                  |
| C-07 | `cdfd-bridge`: P-04 の図の線と P-04-02 の入力。`cdfd-overview`: 月次の確認資料の内容。`bps-advisor-report`: 取り込み記録の利用目的                                                                                                                                                                                      |
| C-08 | `mip-index`: フェーズ 1、移行対象の一覧、カットオーバーの手順、業務への引き継ぎ。`cdfd-bridge`: P-01-04「営業日の暦の用意」（新設）と適用範囲。`cdfd-overview`: 適用範囲、P-01 の起点、図の線。`bps-monthly-journal-file`: 領域、対象外、前提条件、E-01。`prj-scope`: 対象業務と対象期間。`prj-fact-ledger`: F-26、M-02 |
| C-09 | `prj-scope`: スコープ外。`cdfd-bridge`・`bps-monthly-journal-file`・`bps-import-reconciliation`・`br-journal-mapping`・`bac`: 対象外。`prj-overview`: 手間の測り方。`mip-index`: 代替手順の控え。`dmd-opening-balance`: 除外ルール。`prj-fact-ledger`: F-34（新設）、M-04、S-07（新設）                                 |
| C-10 | `prj-scope`: 対象期間。`bac`: 対象範囲。BAC-07・BAC-09 は残した                                                                                                                                                                                                                                                         |
| C-11 | `dmd-opening-balance`: 検証方法の合否の文。`bac`: 後継の税理士の役割（BAC-06 の商品・元入金と釣り合い）                                                                                                                                                                                                                 |
| C-12 | `prj-success-criteria-and-acceptance-criteria`: AC-02。`prj-overview`、`prj-scope`、`br-monthly-import-content` の I-04、`bps-import-reconciliation` の業務目的、`cdfd-overview` の P-02。月の状態を「照合済み」へそろえた                                                                                              |

`bes-import-reconciled` と `bes-journal-file-issued` は、直す箇所が無かった。

### 5.2. 確かめたこと

- 直した語・値・条件・ID を一式で検索し直した。新しい食い違いは無い。「取り込み済み」は、月の状態ではなく仕訳を指す 2 か所（`mip-index` と `prj-scope`）だけに残る。
- 判定例の件数と金額、開始残高、営業日の数は、手で計算し直して合っている。
- 英語版 18 件の `translated_from` は、すべて今の日本語版の sha256 と一致する。
- 日英の 36 文書は prettier と markdownlint を通る。訳の構造、配布文書のリンク、構造の検査そのものの単体テストは 22 件とも通る。

### 5.3. 申し送り

- C-08 の答えに合わせ、台帳の M-02 も回答済みにした。
- 台帳の S-07 と F-34 は、C-09 の答えを架空の店主の回答として書いたもの。出どころの書き方は、close の前に見てほしい。
- 図を直した `cdfd-overview` と `cdfd-bridge` は、描いた絵を見ていない。表示の確かめが要る。
- 一時ファイル `tmp/qf2v/edit.py`（project の worktree、git 管理外、未使用）は、削除が許可されず残っている。
- 残課題は無い。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-xdh9-cross-document-reading-pass]]
