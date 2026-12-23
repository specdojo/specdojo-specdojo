---
specdojo:
  id: prj-0001:pjr-wv03-i18n-draft-review-05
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
  registered_at: "2026-12-22T22:41:50Z"
  completed_at: "2026-12-23T06:50:01Z"
  conclusion: 第 05 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-WV03 draft の英語版を別の agent がレビューする（第 5 組／18）

## 1. 概要

opus が訳した第 5 組の 16 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 5 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 16 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/rulebooks/bes-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/bes-index-sample.md`
  - `cli:docs/en/specdojo/recipes/bps-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/bps-rulebook.md`
  - `cli:docs/en/specdojo/samples/bps-sample.md`
  - `cli:docs/en/specdojo/templates/bps-template.md`
  - `cli:docs/en/specdojo/recipes/cbt-consistency-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/cbt-consistency-rulebook.md`
  - `cli:docs/en/specdojo/samples/cbt-consistency-sample.md`
  - `cli:docs/en/specdojo/templates/cbt-consistency-template.md`
  - `cli:docs/en/specdojo/recipes/cbt-contracts-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/cbt-contracts-rulebook.md`
  - `cli:docs/en/specdojo/samples/cbt-contracts-sample.md`
  - `cli:docs/en/specdojo/templates/cbt-contracts-template.md`
  - `cli:docs/en/specdojo/recipes/cbt-policy-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/cbt-policy-rulebook.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                           | 担当 | 状態 | メモ                                                                      |
| --- | -------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------- |
| 1   | 16 件を原文と 1 文ずつ（表はセルごと）照合して直す             | DEV  | done | 意味・範囲・足しすぎ 19 か所を直した                                      |
| 2   | 原文を見ずに英語だけで通読して直し、直した差分を原文と照合する | DEV  | done | 読みやすさだけの直し 29 か所。直した文は原文と照合し直した                |
| 3   | 日本語の残り・章の名前・訳語を確かめる                         | DEV  | done | 日本語の残りは 0 行。英語版のある参照先の見出しは一致                     |
| 4   | 決まりの案・原文の側の食い違い・直さなかった判断を書く         | DEV  | done | 対応結果に記載                                                            |
| 5   | 整形と検査                                                     | DEV  | done | Prettier は実行済み。構造の検査と lint は親の検証に任せる（申し送り参照） |

## 5. 対応結果

### 5.1. 実施範囲と結果

opus が訳した第 5 組の 16 件（`cli:docs/en/specdojo/` 配下）を、fable が原文（`cli:docs/ja/specdojo/` の同じ相対パス）と 1 文ずつ、表はセルごとに照合した。続けて英語だけで全文を通読し、直した文を原文と照合し直した。原文の行数は計 2,055 行、英語版は計 2,101 行（frontmatter・空行を含む）。

直したのは 13 件で、テンプレート 3 件は直しが要らなかった（下表の「直しなし」）。見出し・表の行数と列数・リンク・コードブロックは変えていない。日本語の原文、翻訳標準、用語集、用語集の完成例、構造の検査、`CHANGELOG.md`、設定は変えていない。`status` は draft のままである。

| 対象（`cli:docs/en/specdojo/` からの相対パス） | 意味・範囲などの直し | 読みやすさだけの直し |
| ---------------------------------------------- | -------------------- | -------------------- |
| `rulebooks/bes-index-rulebook.md`              | 2                    | 3                    |
| `samples/bes-index-sample.md`                  | 2                    | 0                    |
| `recipes/bps-recipe.md`                        | 1                    | 8                    |
| `rulebooks/bps-rulebook.md`                    | 1                    | 0                    |
| `samples/bps-sample.md`                        | 1                    | 0                    |
| `templates/bps-template.md`                    | 0（直しなし）        | 0                    |
| `recipes/cbt-consistency-recipe.md`            | 1                    | 5                    |
| `rulebooks/cbt-consistency-rulebook.md`        | 4                    | 2                    |
| `samples/cbt-consistency-sample.md`            | 0                    | 1                    |
| `templates/cbt-consistency-template.md`        | 0（直しなし）        | 0                    |
| `recipes/cbt-contracts-recipe.md`              | 1                    | 0                    |
| `rulebooks/cbt-contracts-rulebook.md`          | 3                    | 2                    |
| `samples/cbt-contracts-sample.md`              | 1                    | 0                    |
| `templates/cbt-contracts-template.md`          | 0（直しなし）        | 0                    |
| `recipes/cbt-policy-recipe.md`                 | 1                    | 7                    |
| `rulebooks/cbt-policy-rulebook.md`             | 1                    | 1                    |

強さ（必須・禁止・推奨・任意）と数値の食い違い、文や表の行の抜けは見つからなかった。

### 5.2. 業務イベント一覧（BES Index）の対比

| 文書と場所                      | 原文                                                   | 直す前の訳                                                                              | 直した訳                                                                                            | 種類                                                       |
| ------------------------------- | ------------------------------------------------------ | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 作成ルール「いつ」の良い例      | 店番担当が受領を確認して確定した時点                   | the shopkeeper on duty checked the receipt and finalized the checkout                   | the shopkeeper on duty confirmed receipt and finalized the checkout                                 | 意味: the receipt がレシートの確認と読める                 |
| 作成ルール「禁止事項」の 1 行目 | 網羅の基準が崩れ、範囲を誤って確定するため             | the range is finalized by mistake                                                       | the wrong range is finalized                                                                        | 意味: うっかり確定する、と読める                           |
| 完成例の冒頭                    | 「店番担当」は店番に入る店主代表と家族利用者代表を指す | means the shop representative or the family user representative who is minding the shop | refers to the shop representative and the family user representative when they are minding the shop | 範囲: 「店番に入る」が後ろの役割だけにかかると読める       |
| 完成例「未決事項」の 3 行目     | 営業延長日と月末休業日の例                             | a month whose last day is a holiday                                                     | a month whose last day is a shop holiday                                                            | 意味: 祝日と読める。帳票仕様の完成例の英語版と同じ語にした |

### 5.3. 業務プロセス仕様（BPS）の対比

| 文書と場所                            | 原文                                         | 直す前の訳                                   | 直した訳                                        | 種類                                 |
| ------------------------------------- | -------------------------------------------- | -------------------------------------------- | ----------------------------------------------- | ------------------------------------ |
| 作成レシピ「良い例 / 悪い例」前提条件 | 商品が販売中でない場合は補充不要として記録し | If the product is not on sale                | If the product is not currently being sold      | 意味: on sale は値引き販売と読める   |
| 完成例「検証・受入観点」の 1 行目     | 販売中、基準割れ、未完了依頼なし             | On sale, below the criteria                  | Currently being sold, below the criteria        | 意味: 同上                           |
| 作成ルール「全体方針」の 7 項目め     | 自文書が担う流れの入口と出口だけを記載します | write only the entrance and exit of the flow | write only the entry point and exit of the flow | 訳語: 用語集の「入口」は entry point |

### 5.4. 契約の整合性の確認（Contract-Based Testing）の対比

| 文書と場所                                  | 原文                                                   | 直す前の訳                                                  | 直した訳                                                                                | 種類                                             |
| ------------------------------------------- | ------------------------------------------------------ | ----------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------ |
| 作成レシピ「深掘り手順」の導入              | 次の順で対応のない行を探す                             | look for rows without a counterpart                         | look for rows that nothing corresponds to                                               | 意味: counterpart はこの文書で「相手」の訳語     |
| 作成ルール「全体方針」の追従対象            | 検査の道具や置き場を変えたら、結果の置き場の列を直す   | When the tools of the checks or their locations are changed | When the tools of the checks or the places where results are put are changed            | 意味: 道具の置き場と読める。原文は結果の置き場   |
| 作成ルール「位置づけ」                      | 契約一覧の行と、その正本の文書を突き合わせの対象にする | compares the rows of the contract list and the documents    | takes as the targets of its comparisons the rows of the contract list and the documents | 意味: 行と文書を互いに比べる、と読める           |
| 作成ルール「確かめ方の一覧の列」の 2 項目め | 上位の項目に下位の契約一覧の行が 1 つ以上ある          | has one or more rows in the lower-level contract list       | has one or more lower-level rows in the contract list                                   | 意味: 下位用の別の契約一覧がある、と読める       |
| 作成ルール「確かめ方の一覧の列」の 2 項目め | トレースが見るのは対応の有無だけとし                   | looks only at whether there is a corresponding test         | looks only at whether a correspondence exists                                           | 足しすぎ: 原文は対応の相手をテストに限っていない |

### 5.5. 契約一覧（Contract-Based Testing）の対比

| 文書と場所                                       | 原文                                                       | 直す前の訳                                                                                                     | 直した訳                                                                                         | 種類                                                             |
| ------------------------------------------------ | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| 作成レシピ「深掘り手順」の導入                   | 次の順で対応のない主張を探す                               | look for claims without a counterpart                                                                          | look for claims that nothing corresponds to                                                      | 意味: counterpart はこの文書で「相手」の訳語                     |
| 作成ルール「全体方針」の 3 項目め                | 正本の欄を `_UNDECIDED_` とし                              | the authoritative source column is `_UNDECIDED_`                                                               | the “Source of truth” column is `_UNDECIDED_`                                                    | 意味: 英語版の列名（Source of truth）と違い、どの列か分からない  |
| 作成ルール「位置づけ」                           | 契約の整合性の確認は本書の行を突き合わせの対象にし         | The contract consistency check compares the rows of this document                                              | The contract consistency check takes the rows of this document as the targets of its comparisons | 意味: 本書の行どうしを比べる、と読める                           |
| 作成ルール「契約一覧」の良い例と、完成例の同じ行 | 正本の方法で控えと記録を突き合わせた転記漏れが基準を満たす | The number of copying omissions, found by reconciling the paper copies with the records …, meets the criterion | The copying omissions found by reconciling the shop copies with the records … meet the criterion | 足しすぎ: 「件数」と「紙」は原文にない。控えは用語集の shop copy |

### 5.6. テスト方針（Contract-Based Testing）の対比

| 文書と場所                          | 原文                                             | 直す前の訳                                                                          | 直した訳                                                                                    | 種類                                                 |
| ----------------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| 作成レシピ「深掘り手順」の導入      | 「レビュー観点」で対応のない箇所が見つかったとき | reveals a place without a counterpart                                               | reveals a place that nothing corresponds to                                                 | 意味: counterpart はこの文書で「相手」の訳語         |
| 作成ルール「段と関門」の表の 1 行目 | 契約どうしの両立性・詳細化・版の間の後方互換     | Compatibility, refinement, and backward compatibility between versions of contracts | Compatibility and refinement between contracts, and backward compatibility between versions | 範囲: 「契約どうしの」が後方互換だけにかかると読める |

作成レシピでは、翻訳標準の「疑問詞が 3 つ以上重なる文は並べた問いに分ける」に合わせ、「段と関門」「人が確かめるもの」「提出する試験の記録」の問い 3 つを分けた（読みやすさの直しに数えた）。

### 5.7. 直さなかった判断

- バッククォートの中の値（`母集団`・`外す`・`すべて`・`自分`・`相手`・`構文` など）と節・列の名前は、英語のまま（`Population`・`Excluded`・`All`・`Own`・`Counterpart`・`Syntax` など）にした。翻訳標準の「訳さないもの」は日本語の値を残して英語の説明を添えると定めるが、これらは `specdojo test-docs` が言語ごとの名前で読む入力であり、英語の名前は `cli:src/test-docs/messages/en.ts` と一致している。日本語へ戻すと、英語の契約一覧の書き方として誤りになる。
- 契約一覧の列「正本」は `Source of truth` のままにした。用語集の `englishName` は authoritative source（別名に source of truth）だが、上と同じ道具が読む列名である。
- 契約の整合性の確認の `両立性`・`詳細化`・`後方互換`・`妥当性` と手段の値は、道具が読む値ではないが、英語版の完成例とテンプレートが英語の値で書いているため、英語のままにした。
- 「検査」を automated check と訳している箇所は残した。この 3 つの型では check が「確かめる」「確認」の訳にも使われ、automated がないと「検査で測れないもの」が読み取れない。原文の「検査」は CI で流す型検査・schema 検証・差分検査・トレースを指す。
- 見出し「レビュー観点」の `Viewpoints` は、ほかの作成レシピの英語版 34 件と同じため残した。
- 業務プロセス仕様の完成例の「未確定として戻した」の as not yet determined は、概念データフロー図の完成例の英語版（`E-01-01` の処置）と同じ言い方のため残した。
- 「稼働率」の operating rate と「停止ごと」の per stop は、英語版のほかの文書と同じ訳のため残した。
- 「段」は stage、「工程」は phase のままにした。用語集（計画）の「段」は phase だが、ここの段はテスト方針が定める別の語で、道具の列名も Stage である。
- 項目の範囲の略記 `〜` は、英語版では `to` に置き換わっている。英語の文書で範囲を書く言い方に合わせた訳で、道具はコードスパンと区切りの記号以外を認めないため、どちらでも検査にかかる。

### 5.8. 翻訳標準・用語集に足す決まりの案

2 件以上の文書にあった同じ種類の誤りから、次の案を出す（本項目では標準と用語集を変えていない）。

- 翻訳標準「強さと言い回し」の言い回しの表に足す: 「対応のない〜」は `... that nothing corresponds to` など対応が欠けていると分かる言い方にし、`without a counterpart` は使わない。`counterpart` は「相手」の訳にだけ使う（作成レシピ 4 件にあった）。
- 同じ表に足す: 「〜を突き合わせの対象にする」は `takes ... as the targets of its comparisons` とし、`compares A and B` にしない（作成ルール 2 件にあった）。
- 用語集の完成例（`gl-sample.yaml`）に足す: 「販売中」は `currently being sold`。`on sale` は値引き販売と読めるため使わない（2 件にあった）。
- 翻訳標準「訳さないもの」に足す: 道具が言語ごとの名前で読む節・列・値は、バッククォートの中でも、その言語の名前（`cli:src/test-docs/messages/en.ts` の名前）で書く。日本語のまま残して説明を添える決まりの対象から除く（契約一覧の型 4 件にあった）。
- 用語集（品質、または新しい領域）に足す: Contract-Based Testing の語（自分の契約 own contract、相手の契約 counterpart contract、段 stage、関門 gate、突き合わせ comparison、両立性 compatibility、詳細化 refinement、代役 stand-in、導通テスト smoke test、接点 interface、道筋 journey、検査 automated check、人の確認の記録 record of a human check、担保先 where it is covered）。10 件で繰り返し使うが用語集になく、今は `cli:src/test-docs/messages/en.ts` と訳文だけが訳語をそろえている。

### 5.9. 原文の側の誤りや食い違い（直していない）

- `recipes/cbt-contracts-recipe.md` の「深掘り手順」: 導入の文が 2 つ並ぶ（「内容が浅いときは、次の順で対応のない主張を探す。」と「次の順で「レビュー観点」の各観点を当てる。」）。前の文は手順の中身と合わない。英語版も 2 文のままにした。
- `rulebooks/cbt-contracts-rulebook.md` の「本文要件」の表: 「契約一覧」と「対象外と担保先」の行が「列は次の小節に従う」と書くが、すぐ次の小節は「検査の母集団の表」で、該当の小節はその後ろにある。英語版は the subsection below としている。
- `rulebooks/cbt-policy-rulebook.md` の「本文要件」の表: 「提出する試験の記録」の行は「相手・版・材料・確認者・保管」で、同じ文書の「提出する試験の記録」の節と作成レシピの「仕上げチェック」にある承認者が抜けている。
- `rulebooks/bes-index-rulebook.md` の「業務イベント一覧の列」: イベント名を「過去形の日本語名」と定める。英語で書く成果物での扱いが原文にないため、英語版も Japanese name のままにした。

### 5.10. 章の名前と、英語版がまだ無い参照先

英語版のある参照先は見出しが一致した。業務イベント仕様 作成ルールの `When a reference does not exist yet`、概念データフロー図（全体概要）の完成例の `Process areas`・`Data stores`、16 件の中で互いに挙げる章（`General policy`・`File naming and IDs`・`Recommended frontmatter`・`Content requirements`・`Exceptions and alternative paths`・`Verification and acceptance viewpoints`・`How to divide contracts`・`Stages and gates`・`What people check`・`List of checks`・`Records of human checks`・`Pairs that do not apply`・`Out of scope and where it is covered`・`Notes / future issues`・`Detailing in individual specifications`・`Unresolved matters`）である。

次の参照先は英語版がまだ無い。英訳が入ったときに、訳文で挙げている章の名前を照合する。

- `specdojo:cbt-test-code-rulebook`: `Test names and contracts`・`Records of tests performed by people`。
- `specdojo:opr-rulebook`: `Acceptance check of operations work`。
- `specdojo:clis-sample`: `Input information`・`Output information`・`Decisions on exit`・`Operations and command references`・`Representative displays and the user's next step`。
- `specdojo:cbt-policy-sample` と `specdojo:cbt-policy-template`: `How to divide contracts`・`Stages and gates`・`What people check`。
- 章の名前を挙げていないもの: `specdojo:cbt-smoke-rulebook`、`specdojo:mip-index-rulebook`、`specdojo:dmd-rulebook`、`specdojo:stsd-rulebook`、`specdojo:cdsd-rulebook`、`specdojo:ifx-api-sample`、`specdojo:ifx-cmd-sample`、`specdojo:sac-sample`、`specdojo:nfr-security-safety-sample`、`specdojo:nfr-availability-sample`、`specdojo:nfr-usability-sample`、`specdojo:opr-access-control-sample`、`specdojo:opr-monitoring-sample`、`specdojo:opr-backup-restore-sample`。

### 5.11. 検証と申し送り

- 16 件に Prettier をかけた。表の桁そろえで 3 件が整形された。
- 16 件に日本語の文字（ひらがな・カタカナ・漢字・全角の記号）が残っていないことを検索で確かめた（0 行）。
- 構造の検査（`specdojo-docs-lint translation-structure` と `cli:tests/docs/specdojo/translations.test.ts`）と Markdown の lint は、executor からは流せなかった。親の検証（`cli:test-docs`・`cli:lint-md-changed`・`cli:lint-fm-changed`）に任せる。見出し・表の行数と列数・リンク・コードブロック・`translated_from` は変えていない。
- 用語の警告の一覧は orchestrator が流して見る。
- 一時ファイルは作っていない。
- cli の作業ツリーの git の状態（ブランチと HEAD）は、executor から git を流せず確かめていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|レビューの手順の元（PJR-480W）]]
- [[prj-0001:pjr-cyhr-i18n-docs-and-kata|統括の項目（PJR-CYHR）]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:bes-index-rulebook|業務イベント一覧（BES Index）作成ルール]]
- [[specdojo:bps-rulebook|業務プロセス仕様 作成ルール]]
- [[specdojo:cbt-consistency-rulebook|契約の整合性の確認（Contract-Based Testing）作成ルール]]
- [[specdojo:cbt-contracts-rulebook|契約一覧（Contract-Based Testing）作成ルール]]
- [[specdojo:cbt-policy-rulebook|テスト方針（Contract-Based Testing）作成ルール]]
