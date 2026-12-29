---
specdojo:
  id: prj-0001:pjr-vddj-confirmed-sample-fixes
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-12-29T06:46:25Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-29T09:52:23Z"
  conclusion: 確定済みの見本と rulebook の食い違いを日英 17 組で直し、辞書と用語集の template から宣言行が出るようにした。nfr-rel-002 と CLI の再送の扱いは、見本の文から決まらないため直していない。
---

# PJR-VDDJ 確定済みの見本と標準に残る食い違いを直す

## 1. 概要

会計連携とシステム設計のレビューで見つかった、確定済みの sample と rulebook の食い違い、古い説明、用語集と業務データの template の宣言行を日英で直す。

## 2. 入力

- 直す内容の一覧は、PJR-6JZY の対応結果の「確定済みの文書の側の食い違い」、PJR-YVPB の「直さずに残した案と影響」、PJR-2900 の「直さずに挙げる案」のうち pm-members-rulebook の 1 文である。どれも各項目の案のとおりに直す。
- 新しい事実を作らない。PJR-YVPB の 4 番（nfr-rel-002 と CLI の再送）は、今の見本の文から両立の扱いが決まらなければ、本文を変えず対応結果に理由を書く。
- bdd-template と gl-template は、生成の後に modeline を手で足す案内を持つ。PJR-0EF1 で足した `leading_comment_template` で、生成物の先頭に出るようにする。
- test-document-scope-standard は廃止済みで、対象にしない。

## 3. 完了条件

- 入力の一覧の項目ごとに、直した内容か直さない理由が対応結果にある
- bdd と gl の template から作った文書の先頭に、schema の宣言行が出る（同梱の template を展開する単体テストで確かめる）
- 直した文書の `status` は `ready` のまま。英語版と翻訳元のハッシュを合わせてある
- 検査とテストは親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                                                                         | 担当 | 状態 | メモ                                                                         |
| --- | -------------------------------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------- |
| 1   | `cli:docs/ja/specdojo/samples/` と `cli:docs/en/specdojo/samples/` の食い違いを直す          | BA   | done | 日英 17 組を直した。`nfr-rel-002` の扱いだけは直さず、理由を対応結果に書いた |
| 2   | `cli:docs/ja/specdojo/rulebooks/pm-members-rulebook.md` と英語版、bdd・gl の template を直す | BA   | done | 宣言行の生成のため、生成処理・単体テスト・ドキュメントメタ情報標準も直した   |

## 5. 対応結果

入力の一覧のうち、PJR-YVPB の 4 番のほかはすべて日英で直した。どの文書も `status` は変えていない。英語版の翻訳元のハッシュは、整形の後の日本語版に合わせた。検査とテストは完了条件に従って流しておらず、追加した単体テストも未実行である。親の検証で確かめる。

### 5.1. 項目ごとの結果

会計連携のファイル名は `kinuya-accounting-` と `-sample` を省いて示す。

| 入力の項目                                     | 結果     | 直した内容・直さない理由                                                                                                                                                                                                                   |
| ---------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| PJR-6JZY: `dmd-opening-balance` の問屋への未払 | 直した   | 移行元に `_ASSUMPTION_` と M-12 を添えた。「問屋 2 社」は台帳の F-07 の事実なので、仮定から外した                                                                                                                                          |
| PJR-6JZY: `based_on` と印に台帳が無い          | 直した   | `mip-index`・`dmd-opening-balance`・業務プロセスの 3 種の `based_on` に台帳を足し、税区分（M-06）・決算の確定日（M-07）などの印に台帳の ID を添えた                                                                                        |
| PJR-6JZY: 英語版の用語                         | 直した   | `mip-index` と `prj-fact-ledger` を "confirmation report"・"merchandise"・"Import log" にそろえた                                                                                                                                          |
| PJR-6JZY: 台帳に無い仮置き・未決               | 直した   | 台帳に M-13〜M-17 を足した。足した ID は、元の仮置き・未決がある `prj-overview`・`bac`・`br-monthly-import-content`・`prj-success-criteria-and-acceptance-criteria` にも添えた                                                             |
| PJR-6JZY: M-12 の追跡先が「候補」              | 変えない | 見本の中の登録簿にまだ起票していないことを表す。個票の ID を書くと新しい事実を作ることになる。M-13〜M-17 も同じ扱いにした                                                                                                                  |
| PJR-YVPB 1: 本部連携の設計への導線             | 直した   | `sysd-index-sample` の「構成・システム設計」の行に共通設計を足した                                                                                                                                                                         |
| PJR-YVPB 2: 商品照会の契約の正本               | 直した   | `clis-sample`・`cbt-contracts-sample`・`ifx-index-sample` で、契約の正本を `contracts/products.openapi.yaml`、`ifx-api-kinuya-products.yaml` を導線と責任分界の仕様とした                                                                  |
| PJR-YVPB 3: テストの置き場                     | 直した   | システム設計の 4 種を `cbt-contracts-sample` の `tests/unit/`・`tests/integration/`・`tests/contract/` に寄せた。契約一覧に行のない内部の部品のテストは `tests/internal/` とし、その決まりを `sysd-index-sample` に書いた                  |
| PJR-YVPB 4: `nfr-rel-002` と CLI の再送        | 直さない | 今の見本の文から扱いが決まらない。理由は次の節に書く                                                                                                                                                                                       |
| PJR-2900: `pm-members-rulebook` の 1 文        | 直した   | `roles` は上位の標準と同じく必須かつ 1 件以上、という文に替えた                                                                                                                                                                            |
| bdd・gl の template の宣言行                   | 直した   | 手で足す案内を消し、`leading_comment_template` に schema の公開 URL を書いた。生成処理が、出力先のリポジトリに schema があれば相対パスに直す。同梱の template（日英）を展開する単体テストで、公開 URL と相対パスの両方を確かめるようにした |

### 5.2. `nfr-rel-002` を直さない理由

- 対象外と読める根拠: `nfr-reliability-sample` は店頭のタブレットでの販売記録の自動回復を扱い、CLI はその画面とは別の操作例である。CLI の仕様は会計登録の自動再送を禁じている。
- 対象と読める根拠: `cbt-contracts-sample` は、画面向けの操作性要件を仮置きで CLI にも当てている。`nfr-reliability-sample` は、`cbt-contracts` に `nfr-rel-002` の行を置くとしている。
- どちらの読み方も成り立ち、対象外とする合意も見本に無い。扱いを決めてから、`cbt-contracts-sample` の母集団か除外に足す。

### 5.3. 直さずに残したもの

- 開始残高の上書き入力、手書きの帳面の保管年数、普通預金が 1 口座であることは、`dmd-opening-balance`・`mip-index` の仮置きだが台帳に行が無い。入力の一覧に無いため足していない。
- 売上登録の契約（`contracts/sales.openapi.yaml` と `ifx-api-kinuya-sales.yaml`）の呼び方は分かれたままである。入力の案は商品照会だけを対象としている。
- `cbt-policy-sample`・`cbt-test-code-sample`・`cbt-consistency-sample`・`cxd-sample` も、商品照会の I/F 仕様や OpenAPI の置き場の書き方が今回の決まりと違う。入力の案の 3 種に入らないため変えていない。

### 5.4. CHANGELOG に書く事項

- 変更: 業務データ辞書と用語集の template から作った文書の先頭に、schema の宣言行が出るようにした。手で足す必要はない（PJR-VDDJ）
- 修正: きぬやの会計連携とシステム設計の sample で、台帳の ID・契約の正本・テストの置き場の食い違いを直した。`pm-members-rulebook` の `roles` の説明を上位の標準に合わせた。利用者の文書の直しは要らない（PJR-VDDJ）

## 6. 関連ドキュメント

- 直す内容の一覧: [[prj-0001:pjr-6jzy-accounting-samples-pre-confirm]]、[[prj-0001:pjr-yvpb-sysd-samples-pre-confirm]]、[[prj-0001:pjr-2900-standards-review-operations]]
- `leading_comment_template` を足した項目: [[prj-0001:pjr-0ef1-templates-interface-ui]]
- 事実の ID の正本: [[specdojo:kinuya-accounting-prj-fact-ledger-sample]]
- テストの置き場の正本: [[specdojo:cbt-contracts-sample]]
- 生成物の先頭のコメントの決まり: [[specdojo:document-metadata-standard]]
