---
specdojo:
  id: prj-0001:pjr-rzvs-i18n-draft-review-13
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
  registered_at: "2026-12-22T22:42:31Z"
  completed_at: "2026-12-23T06:54:54Z"
  conclusion: 第 13 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-RZVS draft の英語版を別の agent がレビューする（第 13 組／18）

## 1. 概要

opus が訳した第 13 組の 16 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 13 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 16 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/rulebooks/pr-rulebook.md`
  - `cli:docs/en/specdojo/samples/pr-sample.md`
  - `cli:docs/en/specdojo/recipes/sac-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/sac-rulebook.md`
  - `cli:docs/en/specdojo/samples/sac-sample.md`
  - `cli:docs/en/specdojo/templates/sac-template.md`
  - `cli:docs/en/specdojo/recipes/stsd-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/stsd-rulebook.md`
  - `cli:docs/en/specdojo/samples/stsd-sample.md`
  - `cli:docs/en/specdojo/templates/stsd-template.md`
  - `cli:docs/en/specdojo/rulebooks/stsd-mermaid-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/sysd-rulebook.md`
  - `cli:docs/en/specdojo/rulebooks/trc-requirements-to-specs-rulebook.md`
  - `cli:docs/en/specdojo/samples/trc-requirements-to-specs-sample.md`
  - `cli:docs/en/specdojo/rulebooks/uis-rulebook.md`
  - `cli:docs/en/specdojo/samples/uis-sample.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                           | 担当 | 状態 | メモ                                                                                   |
| --- | -------------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------- |
| 1   | 16 件を原文と 1 文ずつ（表はセルごと、コードは行ごと）照合する | DEV  | done | 意味・強さ・範囲・訳語の直し 12 件を対応結果の表に記録                                 |
| 2   | 英語だけで通読し、直した差分を原文と照合し直す                 | DEV  | done | 読みやすさだけの直しは文書ごとの件数を記録                                             |
| 3   | 日本語の残り・章の名前・訳語を確かめる                         | DEV  | done | 日本語の残りは 0 行。章の名前の食い違いは対象 16 件の中にはない                        |
| 4   | 決まりの案と、原文の側の論点を書く                             | DEV  | done | 決まりの案 3 件、原文の側の論点 4 件、範囲の外との食い違い 1 件                        |
| 5   | 整形・lint・構造の検査を流す                                   | DEV  | open | 整形は実施。lint と構造の検査は親の検証に任せる（executor は同じ検査を重ねて流さない） |
| 6   | 用語の警告の一覧を流して見る                                   | DEV  | open | 完了条件のとおり orchestrator が流す                                                   |

## 5. 対応結果

### 5.1. 実施範囲と結果

opus が訳した第 13 組の 16 件を fable がレビューした。CLI の task worktree の `docs/en/` を、同じ相対パスの `docs/ja/` の原文と照合した。本文は 1 文ずつ、表はセルごと、コードブロックは訳した行ごとに照合し、その後に原文を見ずに英語だけで通読して、直した箇所を原文と照合し直した。日本語の原文、翻訳標準、用語集、完成例の用語集、構造の検査、CHANGELOG、設定は変えていない。`translated_from` の `source_hash` も、見出し・表の行数と列数・コードブロックの行数・wikilink も変えていない。

| 対象（CLI の `docs/en/specdojo/` からの相対パス） | 英語の行数 | 意味・強さ・範囲・訳語の直し | 読みやすさだけの直し |
| ------------------------------------------------- | ---------- | ---------------------------- | -------------------- |
| `rulebooks/pr-rulebook.md`                        | 98         | 0                            | 1                    |
| `samples/pr-sample.md`                            | 64         | 1                            | 2                    |
| `recipes/sac-recipe.md`                           | 117        | 0                            | 2                    |
| `rulebooks/sac-rulebook.md`                       | 119        | 1                            | 4                    |
| `samples/sac-sample.md`                           | 128        | 0                            | 0                    |
| `templates/sac-template.md`                       | 69         | 0                            | 0                    |
| `recipes/stsd-recipe.md`                          | 152        | 1                            | 5                    |
| `rulebooks/stsd-rulebook.md`                      | 195        | 1                            | 3                    |
| `samples/stsd-sample.md`                          | 93         | 3                            | 1                    |
| `templates/stsd-template.md`                      | 86         | 0                            | 0                    |
| `rulebooks/stsd-mermaid-rulebook.md`              | 132        | 0                            | 0                    |
| `rulebooks/sysd-rulebook.md`                      | 112        | 0                            | 1                    |
| `rulebooks/trc-requirements-to-specs-rulebook.md` | 137        | 0                            | 1                    |
| `samples/trc-requirements-to-specs-sample.md`     | 82         | 1                            | 0                    |
| `rulebooks/uis-rulebook.md`                       | 145        | 2                            | 1                    |
| `samples/uis-sample.md`                           | 167        | 2                            | 2                    |

### 5.2. 意味・強さ・範囲・訳語の直し

| 文書・場所                                         | 原文                                                     | 直す前の訳                                                                       | 直した訳                                                                | 種類                                                                                                  |
| -------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `pr-sample` 完了事項 No.1                          | 欠品削減（月間 50% 削減）                                | a 50% reduction per month                                                        | a 50% reduction in monthly stockouts                                    | 意味: 毎月 50% ずつ減らすと読めた                                                                     |
| `sac-rulebook` 全体方針・本文要件                  | 新しい閾値や要求を SAC で確定しません／未確定の前提      | Do not finalize new thresholds／premises that are not finalized                  | Do not decide new thresholds／premises that are not decided             | 訳語: 翻訳標準の「確定」は、決定・事実には `decide` を使う                                            |
| `stsd-recipe` このレシピの使い方                   | 「レビュー観点」で目的・業務・テスト・委譲の境界を確かめ | check the boundaries of the purpose, the business, the tests, and the delegation | check the purpose, the business, the tests, and the delegation boundary | 範囲: 「境界」が 4 つすべてにかかっていた（観点は目的との対応・業務妥当性・テスト可能性・委譲の境界） |
| `stsd-rulebook` 状態一覧                           | `-` は複数行で使用できます                               | `-` can be used in multiple rows                                                 | `-` may be used in multiple rows                                        | 強さ: 許可の「できる」は `may`                                                                        |
| `stsd-sample` 状態の判定・状態一覧・T-01（4 か所） | 受入日時と数量を仕入記録へ記録                           | the receipt date and time                                                        | the acceptance date and time                                            | 意味: 「商品受領（receipt）」と「入荷受入（acceptance）」の区別が消えていた                           |
| `stsd-sample` 状態一覧 `received`                  | 検品結果が未確定の商品                                   | whose inspection result is not finalized                                         | whose inspection result is not yet determined                           | 訳語: 翻訳標準の「確定」は、事実には `determine` を使う                                               |
| `stsd-sample` T-05 の補足                          | 記録を補正してから確定する                               | corrects the records, and then finalizes them                                    | corrects the records, and then finalizes the processing                 | 意味: 確定する対象は記録ではなく販売処理（イベント「販売処理確定」）                                  |
| `trc-requirements-to-specs-sample` 目的と適用範囲  | 要求や仕様を変えるときに影響する相手を確かめる           | to check who and what are affected                                               | to check which counterparts are affected                                | 足しすぎ: 原文にない「人」を足していた                                                                |
| `uis-rulebook` 本文要件（概要の行）                | 利用環境や対象範囲を補足できる                           | can be added                                                                     | may be added                                                            | 強さ: 許可の「できる」は `may`                                                                        |
| `uis-rulebook` 記述ガイド                          | 本文要件を満たす別形式も使えます                         | can also be used                                                                 | may also be used                                                        | 強さ: 許可の「できる」は `may`                                                                        |
| `uis-sample` 操作ごとの前提と結果                  | 入力の修正、別の明細操作、追加・変更の成功のいずれかで   | another line item is operated on                                                 | another line item operation is performed                                | 意味: 「別の明細を操作したとき」と読めた（原文は「別の明細操作」）                                    |
| `uis-sample` エラー表（数量形式・範囲不正）        | 前の有効明細と集計を保持し、修正入力を残す               | the corrected input remains                                                      | the input to correct remains                                            | 意味: 「直し終えた入力」と読めた（原文は、直すための入力を残す）                                      |

### 5.3. 読みやすさだけの直しの中身

件数は「実施範囲と結果」の表のとおり。直した種類は次の 4 つである。

- 場所・時点の句の係り先が紛れる語順を直した（`pr-rulebook` の「報告を書く前に登録簿へ起票し」、`uis-rulebook` の「店頭で…登録し」、`stsd-recipe` の「図から…探し」、`stsd-rulebook` の「図から直下の表で」、`sac-rulebook` の「判定方法の観測先で」「本文で求めず」）。
- 主語のない文、主語と動詞が合わない文を直した（`stsd-sample` の目的、`sac-rulebook` の本文要件の表と良い例、`stsd-rulebook` の「同じ遷移元から同じイベントで分岐する場合」、`stsd-recipe` の状態変更イベントの行）。
- 「戻す」「復帰」を `returned`・`a return` にしていた箇所を、同じ文書の「返品（return）」と紛れない `moved back`・`a recovery` にした（`stsd-recipe` の 3 か所）。
- 不自然な言い回しを直した（`pr-sample` の `tells people in the shop about`・`is not ready for`、`sac-recipe` の `place it under a heading`・`really remain after`、`stsd-rulebook` の `the status list of the business`、`sysd-rulebook` の `is scattered`、`trc-requirements-to-specs-rulebook` の `if there is a type that stops`、`uis-sample` の `the shopkeeper changes` と認証失効の行）。

変えなかった箇所と理由は次のとおり。

- 「影響度」の `influence`、「対応方針」の `response`、「要求」の `need`、「停止範囲」の `stopping range`、「レビュー観点」の `viewpoint`、「成立条件」の `condition that must hold` は、用語集の `englishName` のとおりである。
- 「店主」の `shop representative` は、`gl-sample.yaml` の「店主代表」の `aliases` に当たる。
- `trc-requirements-to-specs-sample` の生成される文（`Trace premises`・`Spec range`・`How to declare a relation`・`Generated by`・`No spec satisfies this requirement` など）は、`cli:src/trace/messages/en.ts` の出力と同じ文字列であり、変えていない。
- バッククォートの中の、成果物の章の名前・列の名前・区分の値（`None`・`Risk`・`Start`・`End`・`When the event occurs`・画面の名前など）は、英語の成果物に書く文字列として訳されており、日本語を残さない完了条件に合うため変えていない。
- 「前提状態」の `initial state` は、操作の前の状態として意味が合うため変えていない。

### 5.4. 日本語の残り・章の名前・訳語

- 16 件とも、ひらがな・カタカナ・漢字を含む行は 0 行である。
- 本文で名前を挙げている章は、参照先の英語版の見出しと照合した。`sac-recipe` の “Information to collect”・“Overall procedure”・“Overview”・“Acceptance criteria”・“Notes / future issues”、`stsd-recipe`・`stsd-rulebook`・`stsd-template`・`stsd-mermaid-rulebook` の “Purpose”・“Scope of application”・“Determining the status”・“Status list”・“Status transitions”・“Unresolved matters”・“File naming and IDs”・“Splitting the diagram”・“Judging completion”・“Writing each section”・“Going deeper”・“Viewpoints”・“Final checks”、`trc-requirements-to-specs-rulebook` の “How to write the mapping”・“Judging the satisfaction status”、`uis-rulebook`・`uis-sample` の “Validation”・“Error display and the user's next action”・“Operations”・“Transitions”・“States and whether operations are possible”・“Example for checking the displayed values” は一致した。
- `trc-requirements-to-specs-rulebook` の本文要件の章の名前と標準列は、完成例と `trace specs` の英語の出力の見出し・列の名前と一致した。
- wikilink の参照先 16 件のうち 15 件は英語版がある。`trc-requirements-to-specs-rulebook` が参照する [[specdojo:command-reference-deliverables]] は英語版がまだ無く、名前を挙げている `trace specs` の節は、英語版ができたときに照合し直す。
- 完成例の業務の語（店番担当・店主代表・家族利用者代表・来店客・つけ残高・会計確定・販売記録・仕入記録・商品台帳・売場棚・欠品・記録漏れなど）は `gl-sample.yaml` と用語集の訳に合っている。

### 5.5. 翻訳標準か用語集に足す決まりの案

2 件以上の文書にあった同じ種類の誤りから、次の案を出す。本タスクでは翻訳標準も用語集も変えていない。

- 許可の「〜できる」「〜も使えます」「補足できる」が `can` になっていた（`stsd-rulebook`・`uis-rulebook`）。翻訳標準の「強さと言い回し」は `may` と定めているが、例が「〜してよい、〜できる（許可）」だけである。規則の文で、書き手に選択を許す「使えます」「置けます」「補足できる」は `may`、仕組みの能力（コマンドで変えられる、など）は `can` という見分け方の例を、同じ表に足す案。
- 事実・値の「確定」「未確定」が `finalize` になっていた（`sac-rulebook`・`stsd-sample`）。翻訳標準の「訳語」はすでに訳し分けを定めているため、決まりは足さず、「閾値・基準・結果・前提の確定は `decide` か `determine`」の例を足す案。
- 場所・時点の句（「〜で」「〜の前に」「〜から」）を目的語の後ろに置き、直前の名詞にかかって読める文が 5 件の文書にあった（`pr-rulebook`・`uis-rulebook`・`stsd-recipe`・`stsd-rulebook`・`sac-rulebook`）。翻訳標準の「文体」に、「動作にかかる場所・時点の句は、文の先頭か動詞の直後に置く」を足す案。

第 12 組の案（「戻す」を目的語のない `return` にしない）は、`stsd-recipe` にも当たった。返品を扱う文書では、状態を戻す意味の語に `return` を使わないことを、同じ案に含めるとよい。

### 5.6. 原文の側の論点（直していない）

- `stsd-rulebook` のファイル命名・ID規則と状態一覧の列、`stsd-mermaid-rulebook` のファイル命名・ID規則の「状態名は…日本語の名詞句」は、言語を日本語に限った書き方である。英語版は原文のとおり `Japanese noun phrases` とし、英語の完成例の状態名は英語である。
- `stsd-rulebook` の状態遷移の「遷移元の欄には該当する状態名を「、」ですべて並べ」は、区切りの文字を日本語の読点に限っている。英語版は `separated by commas` とした。
- `stsd-recipe` の良い例と `stsd-mermaid-rulebook` の例は、不合格の条件を「数量違いまたは品質不良」とし、完成例は「過剰納品分または品質不良」としている。例の間で条件の語がそろっていない。
- `trc-requirements-to-specs-rulebook` の本文要件の表は、必須の列を `必須` と書き、ほかの作成ルールは `○` と書く。英語版も `Required` と `Yes` に分かれている。

### 5.7. 範囲の外との食い違い（直していない）

- `trc-requirements-to-specs-rulebook` は、章の名前「対応の書き方」「生成の手段」「仕様の抽出範囲」を “How to write the mapping”・“Means of generation”・`extraction range of the specifications` と訳している。`trace specs` の英語の出力（`cli:src/trace/messages/en.ts`）は、同じ原文の語を `How to declare a relation`・`Generated by`・`Spec range` としており、完成例の「トレース対象の前提」の行の名前が、作成ルールの語と違う。日本語では同じ語である。統括の項目で、作成ルールの訳と出力の文のどちらにそろえるかを決める対象にする。

### 5.8. 検証と申し送り

- 整形: 直した 12 件に `npx prettier --write` を流した。5 件は表の幅がそろい、7 件は変更なし。個票も整形した。
- Markdown lint と構造の検査（`translation-structure`、`cli:tests/docs/specdojo/translations.test.ts`）は、親の検証（`cli:lint-md-changed`・`cli:lint-fm-changed`・`cli:test-docs`）に任せる。
- 用語の警告の一覧は、完了条件のとおり orchestrator が流して見る。
- CLI の worktree の `git status`・`git diff` は executor に許可がなく、差分の一覧は出していない。変更したファイルは「実施範囲と結果」の表で直しの件数が 1 以上の 12 件である。
- 一時ファイルは作っていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|レビュー手順の正本（全件に使うレビュー手順案）]]
- [[prj-0001:pjr-cyhr-i18n-docs-and-kata|統括の項目]]
- [[prj-0001:pjr-yqzp-i18n-draft-review-12|第 12 組のレビュー（決まりの案の続き）]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:sac-rulebook|システム受入条件仕様（SAC）作成ルール]]
- [[specdojo:stsd-rulebook|ステータス定義（STSD）作成ルール]]
- [[specdojo:trc-requirements-to-specs-rulebook|トレーサビリティ（要求→仕様）作成ルール]]
- [[specdojo:uis-rulebook|画面仕様（UIS）作成ルール]]
