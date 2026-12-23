---
specdojo:
  id: prj-0001:pjr-qf4g-i18n-draft-review-17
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
  registered_at: "2026-12-22T22:42:51Z"
  completed_at: "2026-12-23T06:57:19Z"
  conclusion: 第 17 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-QF4G draft の英語版を別の agent がレビューする（第 17 組／18）

## 1. 概要

opus が訳した第 17 組の 13 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 17 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 13 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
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
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                           | 担当 | 状態 | メモ                                                                             |
| --- | -------------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------- |
| 1   | 13 件を原文と 1 文ずつ（表はセル、図は訳した行ごとに）照合する | DEV  | done | 数値・ID・条件・例外・強さに食い違いなし。意味の直しは対応結果の表のとおり       |
| 2   | 英語だけで通読し、直した差分を原文と照合し直す                 | DEV  | done | 10 件を直し、3 件は変更なし                                                      |
| 3   | 残った日本語・章の名前・訳語を確かめる                         | DEV  | done | 日本語はバッククォート内の値 1 か所だけ。章の名前は参照先の見出しと一致          |
| 4   | 決まりの案と、原文の側の論点を書く                             | DEV  | done | 対応結果の「決まりの案」「原文の側の論点」に記載                                 |
| 5   | 整形と検査                                                     | DEV  | done | Prettier は実行済み。lint と構造の検査は親の検証に任せた（対応結果の「検証」）。 |

## 5. 対応結果

### 5.1. 実施範囲と結果

opus が訳した第 17 組の 13 件（cli の `docs/en/specdojo/samples/kinuya-accounting-*-sample.md`）を fable がレビューした。原文 1,887 行と英語版 1,939 行の全文を照合し、英語だけで通読して、10 件に計 36 か所の直しを入れた。行の増減は無く、見出し・表・コードブロック・リンクの構造は変えていない。

数値（件数・金額・日付）、ID、コマンド、規則の強さ、条件と例外には食い違いが無かった。金額の例は検算し、原文・訳とも合っていた。日本語の原文、翻訳標準、用語集、構造の検査、`CHANGELOG.md`、設定、範囲の外の文書は変えていない。一時ファイルは作っていない。

| 文書（`kinuya-accounting-` と `-sample.md` を省く） | 意味・範囲の直し | 読みやすさだけの直し |
| --------------------------------------------------- | ---------------- | -------------------- |
| `bac`                                               | 6                | 4                    |
| `bes-advisor-report-sent`                           | 1                | 0                    |
| `bes-import-reconciled`                             | 0                | 0                    |
| `bes-journal-file-issued`                           | 0                | 0                    |
| `bps-advisor-report`                                | 2                | 0                    |
| `bps-import-reconciliation`                         | 7                | 3                    |
| `bps-monthly-journal-file`                          | 0                | 2                    |
| `br-journal-mapping`                                | 1                | 1                    |
| `br-monthly-import-content`                         | 1                | 1                    |
| `br-receivable-check`                               | 1                | 0                    |
| `cdfd-bridge`                                       | 2                | 2                    |
| `cdfd-overview`                                     | 0                | 0                    |
| `dmd-opening-balance`                               | 1                | 1                    |

### 5.2. 意味・範囲の直し

強さ（必須・禁止・推奨・任意）の誤りは無かった。

| 文書・場所                                                                                              | 原文                                               | 直す前の訳                                                                            | 直した訳                                                                                     | 種類                                                         |
| ------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `bac` 冒頭                                                                                              | 売上と仕入の帳簿をそろえ…業務として受け入れる条件  | conditions for accepting, as business, that the shop representative gathers the books | conditions under which the business accepts that the shop representative completes the books | 動作: 帳簿を集めるのではなく、そろえる（BV-01 の訳と同じ語） |
| `bac` 概要の対象外                                                                                      | 現金販売の業務受入条件（リンクの表示名）           | Kinuya Candy Shop: Business Acceptance Criteria for Cash Sales                        | Business Acceptance Criteria for Cash Sales                                                  | 足しすぎ: 原文の表示名に無い店名                             |
| `bac` 共通前提、`br-journal-mapping`・`br-monthly-import-content`・`br-receivable-check` の判定例の前提 | 金額は `_ASSUMPTION_` の例である                   | The amounts are examples of `_ASSUMPTION_`                                            | The amounts are `_ASSUMPTION_` examples                                                      | 意味: 目印の例ではなく、仮定として置いた例の値               |
| `dmd-opening-balance` 性能/所要時間見積                                                                 | 見積は `_ASSUMPTION_` の値で                       | The estimates are values of `_ASSUMPTION_`                                            | The estimates are `_ASSUMPTION_` values                                                      | 意味: 同上                                                   |
| `bac` BAC-01・BAC-04 の期待結果（2 か所）                                                               | 取り込み記録に…照合済みとして残る                  | remain in the import log as reconciled                                                | are recorded in the import log as reconciled                                                 | 動作: 前からあるものが残るのではなく、新しく記録される       |
| `bps-import-reconciliation` 概要・終了点・S-03・S-04・検証の 3 行（6 か所）                             | 取り込み記録に…残る／残った                        | remain(s) in the import log、remain(s) as …                                           | is/are recorded in the import log、is/are recorded as …                                      | 動作: 同上                                                   |
| `bps-advisor-report` 検証 E-01（停止）                                                                  | 資料も知らせた日も残らない                         | neither a report nor a notification date remains                                      | neither a report nor a notification date is recorded                                         | 動作: 同上                                                   |
| `cdfd-bridge` P-05-01 の完了条件                                                                        | 対応・税区分・確認日が勘定科目対応表に残り         | remain in the account mapping table                                                   | are recorded in the account mapping table                                                    | 動作: 同上                                                   |
| `bac` BAC-08 の共通前提との差分                                                                         | 後継の税理士と共有フォルダを使える                 | The shared folder can be used with the successor tax accountant                       | A folder shared with the successor tax accountant can be used                                | 主体: 共有の相手が税理士であること                           |
| `bps-advisor-report` 前提条件                                                                           | 後継の税理士と店の共有フォルダを使える             | The successor tax accountant can use the shared folder with the shop                  | The folder shared between the successor tax accountant and the shop can be used              | 主体: 使えるのは税理士だけではない                           |
| `bes-advisor-report-sent` 冒頭                                                                          | 「翌月 10 日までに渡した」をいつの事実で判定するか | decide which fact, and at what time, is used to assess                                | decide the point in time whose fact is used to assess                                        | 意味: 決めるのは事実の種類ではなく、どの時点の事実か         |
| `bps-import-reconciliation` S-01                                                                        | 登録の無い勘定科目への追加か変換を求められたら     | asks to add an unregistered account or convert it to another one                      | asks to add an unregistered account or convert it                                            | 足しすぎ: 原文に無い「別の科目へ」                           |
| `cdfd-bridge` 適用範囲の対象                                                                            | P-02 と P-04 を起動しない                          | does not start P-02 and P-04                                                          | does not start P-02 or P-04                                                                  | 範囲: 両方そろっては起動しない、と読めてしまう               |

### 5.3. 読みやすさだけの直しと、直さなかった判断

読みやすさだけの直しは、判定の結果名を文に置いたときの形（`is` / `becomes nothing to import` を `results in nothing to import` に、`returned needs confirmation` を `returned a needs confirmation result` に）と、係り先の整理（`mark … as reconciled`、`If it is a mismatch again` など）である。件数は「実施範囲と結果」の表のとおり。

直さなかったもの:

- `br-journal-mapping` の M-05 の例 `` `締め 2027/01/05 版1 現金売上` `` は、翻訳標準の「訳さないもの」のとおり値を残し、英語の説明が添えてある。13 件に残る日本語はこの 1 か所だけである。
- 結果名の `undecidable`・`nothing to import`・`needs confirmation` は、各 BR の「Outputs」の行名と同じ語なので、語そのものは変えていない。
- 「全体概要」を `CDFD overview` とした表示名は、英語版の `cdfd-rulebook`・`cdfd-overview-rulebook` の用法と同じなので変えていない。
- `bac` BAC-04 の期待結果の `For January, the February file contains only the reversals of the 50 entries` は、「原文の側の論点」の 2 を訳が補って読んだものである。字面どおりに戻すと 2 月の新規の仕訳が入らないと読めるため、訳は変えずに論点として残した。

章の名前は、英語版のある参照先の見出しと一致した（`cdfd-overview` の “Conceptual data flow (overview)”・“Legend (common to this product)”・“Data stores”、`cdfd-bridge` の “References to status transitions”、`dmd-opening-balance` の “Verification method (count comparison / sample comparison / key values)”）。列名と項目名は、英語版の `bac`・`bps`・`bes`・`br`・`cdfd`・`cdfd-overview`・`dmd` の作成ルールと完成例の語と一致した。

### 5.4. 決まりの案

翻訳標準か用語集に足す案（本項目では変えていない）:

- 翻訳標準「強さと言い回し」の言い回しの表: 記録が「残る」「残す」は `is recorded`・`record` と訳す。`remain` は、前からの状態が続く意味（例: 版1 のまま）にだけ使う。4 件の文書に 10 か所あった。
- 同じ表: 「`_ASSUMPTION_` の例である」「`_ASSUMPTION_` の値で」は `` `_ASSUMPTION_` examples `` ・ `` `_ASSUMPTION_` values `` と訳し、`examples of` を使わない。5 件の文書にあった。
- 同じ表: 判定の結果名（対象なし・要確認・判定不能など）を文に置くときは、`results in …`・`returns a … result` の形にする。`is nothing to import`・`becomes nothing to import` は使わない。5 件の文書にあった。
- 用語集の完成例（`gl-sample.yaml`）: きぬや会計の完成例の語が無く、組の間で訳が割れている。第 17 組の 13 件は左、同じ完成例の `prj-overview`・`prj-scope`・`prj-success-criteria-and-acceptance-criteria`・`mip-index`（範囲の外）は右の訳である。用語集に足してから、どちらかにそろえる。
  - 確認資料: `confirmation report` / `check report`
  - 確認日: `confirmation date` / `check date`
  - 商品（開始残高の科目）: `merchandise` / `product inventory`
  - 決算: `year-end accounts` / `annual accounts`
  - 手書きの帳面: `handwritten notebooks` / `handwritten books`
  - 取り込み記録: `import log` / `import record(s)`
  - 差: `difference` / `discrepancy`

### 5.5. 原文の側の論点

直さずに一覧にする。

1. `kinuya-accounting-bps-import-reconciliation-sample.md` の例外 E-01 の処置「年度を切り替えていなければ、前の年度に戻せるか確かめる」は、条件が逆に読める。検出条件は今の会計年度とファイルの年の違いなので、戻せるかを確かめるのは年度を切り替えた後のはずである。訳は字面どおり `If the fiscal year has not been switched` のままにした。
2. `kinuya-accounting-bac-sample.md` の BAC-04 の期待結果「2 月分のファイルに 1 月の 50 件の打ち消しだけが入り」は、入力に 2 月の版1 の締めがあり、判定例 K-06 は「2 月の新規の仕訳に加え」とするため、「だけ」が 1 月の分にかかることを書いたほうがよい。

### 5.6. 検証

- 変更した 10 件に `npx prettier --write` を実行した（表の幅の整形だけ）。
- 構造の検査（`translation-structure`）は executor の環境で実行が許可されなかったため、親の検証 `cli:test-docs` に任せる。Markdown の lint も親の検証（`cli:lint-md-changed`・`lint-md-changed`）に任せる。
- 用語の warning の一覧は orchestrator が流して見る。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|レビューの手順の元になった項目]]
- [[prj-0001:pjr-6g0v-i18n-draft-translate-17|第 17 組の英訳]]
- [[prj-0001:pjr-cyhr-i18n-docs-and-kata|英訳の統括]]
- [[specdojo:translation-standard|翻訳標準]]
