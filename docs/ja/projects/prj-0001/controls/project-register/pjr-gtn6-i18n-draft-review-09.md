---
specdojo:
  id: prj-0001:pjr-gtn6-i18n-draft-review-09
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
  registered_at: "2026-12-22T22:42:11Z"
  completed_at: "2026-12-23T06:52:25Z"
  conclusion: 第 09 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-GTN6 draft の英語版を別の agent がレビューする（第 9 組／18）

## 1. 概要

opus が訳した第 9 組の 14 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 9 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 14 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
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
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ                                                          |
| --- | ---------------------------------------------------- | ---- | ---- | ------------------------------------------------------------- |
| 1   | 14 件を原文と 1 文ずつ照合して直す                   | DEV  | done | 表はセルごとに照合した。図・コードブロックは対象に無い        |
| 2   | 英語だけで通読して直し、直した差分を原文と照合し直す | DEV  | done | 直した箇所はすべて原文の該当箇所へ戻って確かめた              |
| 3   | 日本語の残り・章名・訳語を確かめる                   | DEV  | done | 日本語はバッククォート内の値だけ。章名の食い違い 1 件を直した |
| 4   | 対比の表・決まりの案・原文の側の論点を対応結果に書く | DEV  | done | -                                                             |
| 5   | 整形する。構造の検査と lint は親の検証に任せる       | DEV  | done | Prettier は実行済み。流せなかった検査は「検証と申し送り」     |

## 5. 対応結果

### 5.1. 実施範囲と結果

opus が訳した第 9 組の 14 件（英語 1,758 行）を、fable が原文と 1 文ずつ（表はセルごとに）照合し、原文を見ずに英語だけでも通読した。13 件を直し、`samples/mm-sample.md` は直す所が無かった。数値・日付・ID・コマンド・パス・表の行数と列数・見出しの数は変えていない。行数は 14 件とも直す前と同じである。日本語の原文、翻訳標準、用語集、構造の検査、`CHANGELOG.md`、設定は変えていない。

日本語が残るのは、バッククォートの中の値（`要`・`否`・`高`・`中`・`低`・`実施`・`代替`・`見送り`・`受入`・`条件付き受入`）だけで、どれも英語の説明が添えてある。

### 5.2. 意味・強さ・範囲と訳語の直し

パスは `cli:docs/en/specdojo/` からの相対パスである。

| 文書・場所                                                                                                                | 原文                                     | 直す前の訳                                                          | 直した訳                                                                         | 種類                                                        |
| ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `rulebooks/imp-business-rulebook.md` 影響分析サマリ                                                                       | 同じ影響度で順位を分ける場合の理由       | the reason when you rank items with the same degree of impact       | the reason when you give different ranks to items with the same degree of impact | 意味（順位を分けることが落ちていた）                        |
| `rulebooks/imp-business-rulebook.md` 対応方針の良い例                                                                     | レジ担当全員が訓練を受けた               | everyone in charge of the register has been trained                 | everyone in charge of the cash register has been trained                         | 意味（登録簿の register と読める）                          |
| `rulebooks/imp-data-rulebook.md` 本文要件・影響分析サマリ、`rulebooks/imp-operations-rulebook.md` 影響分析サマリ          | 案件の境界値                             | the boundary values of the project                                  | the boundary values of the case                                                  | 範囲（プロジェクト全体の値と読める）                        |
| `rulebooks/imp-interface-rulebook.md` 影響分析サマリ                                                                      | 案件の業務名                             | the names of the business operations of the project                 | the names of the business operations in the case                                 | 範囲（同上）                                                |
| `rulebooks/imp-operations-rulebook.md` 全体方針                                                                           | 別の作成手順・雛形は不要                 | no separate writing procedure or skeleton is needed                 | no separate recipe or template is needed                                         | 意味・訳語（雛形は template。skeleton は骨組みの訳）        |
| `samples/imp-business-sample.md`・`imp-data-sample.md`・`imp-interface-sample.md`・`imp-operations-sample.md` の計 8 か所 | 決定記録 `PJR-B4D1` など                 | decision ticket                                                     | decision record                                                                  | 訳語（用語集の注記は、一件の個票を decision record とする） |
| `samples/imp-data-sample.md` 対応方針                                                                                     | 確かめること（列名）                     | What to confirm                                                     | What to check                                                                    | 訳語                                                        |
| `rulebooks/mip-index-rulebook.md`・`templates/mip-index-template.md`・`samples/mip-index-sample.md` 移行対象一覧          | 補足（列名）                             | Supplement                                                          | Notes                                                                            | 訳語（補足は備考の別名）                                    |
| `rulebooks/mip-index-rulebook.md` 体制・役割の悪い例                                                                      | 関係者で協議して判断する                 | The people concerned discuss and decide                             | The stakeholders discuss and decide                                              | 訳語                                                        |
| `rulebooks/mip-index-rulebook.md` 導入文、`recipes/mip-index-recipe.md` の 6 か所                                         | 移行の範囲、移す範囲、範囲の境目         | range                                                               | scope                                                                            | 訳語（移行のスコープを指す）                                |
| `samples/mip-index-sample.md` 体制・役割                                                                                  | 聞き取った困りごとは週末に店主代表へ伝え | Tells the shop representative the difficulties heard at the weekend | At the weekend, tells the shop representative the difficulties heard about       | 範囲（週末が「聞いた」に係る読みを防ぐ）                    |
| `recipes/mip-index-recipe.md` 各章の書き方の最初の見出し                                                                  | 移行の背景/目的、前提・制約              | Background and purpose of the migration, premises and constraints   | Background / purpose of the migration, premises and constraints                  | 章名（作成ルール・テンプレートの見出しと同じにした）        |
| `samples/imp-operations-sample.md` 未解決事項、`rulebooks/mm-rulebook.md` 全体方針                                        | 初動を引き継ぐ相手、個票へ確実に引き継ぐ | hands over、hand them over                                          | hands off、hand them off                                                         | 訳語（引き継ぎは handoff、引渡しが handover）               |

読みやすさだけの直しの件数は次のとおり。

| 文書                                   | 件数 | 主な内容                                                             |
| -------------------------------------- | ---- | -------------------------------------------------------------------- |
| `rulebooks/imp-data-rulebook.md`       | 1    | 「合意を残す」を record the agreement に                             |
| `samples/imp-data-sample.md`           | 1    | 「狙い」を、事実の文に読めない命令形に                               |
| `rulebooks/imp-interface-rulebook.md`  | 2    | 「合意を残す」、禁止事項の理由の文                                   |
| `samples/imp-interface-sample.md`      | 1    | 「狙い」                                                             |
| `rulebooks/imp-operations-rulebook.md` | 3    | 委譲先の文書を the documents delegated to に                         |
| `samples/imp-operations-sample.md`     | 2    | 前提とする判定の文の主語、委譲先の文書                               |
| `recipes/mip-index-recipe.md`          | 1    | 導入文                                                               |
| `templates/mip-index-template.md`      | 1    | 箇条書きを指す row を line に                                        |
| `samples/mip-index-sample.md`          | 1    | by after the close of business を no later than after … に           |
| `rulebooks/mm-rulebook.md`             | 3    | 言い直さないを restate に（2 か所）、記載レベルを Level of detail に |

直さなかった判断は次のとおり。

- 「締め処理の帳票」「日次締め帳票」の closing report（データの作成ルールと完成例、I/F の完成例）: 帳票仕様の成果物ではなく締めの出力を指し、business document では読めないため残した。用語の警告に出たときの判断の材料とする。
- 移行計画の「成果物/完了条件」「完了条件」の completion condition: フェーズと当日のイベントの条件で、タスク・成果物の完了条件ではないため残した。作成ルール・テンプレート・完成例で同じ語である。
- 作成レシピの見出し「レビュー観点」の Viewpoints: 英語版のある作成レシピ 40 件が同じ見出しのため残した。
- 議事録の「担当者」の Person in charge: 用語集の別名であり、作成ルールと完成例で同じため残した。
- 影響調査の「影響範囲」の range of impact: 意味は取り違えないため残した。

### 5.3. 章名の照合

- 影響調査の作成ルール 4 件が挙げる `Change requests and impact analysis` は、英語版の [[specdojo:pjr-rulebook]] の見出しと同じである。
- 移行計画の作成ルールが挙げる `Position in the documentation`・`Conditions for not creating a verification plan` は、英語版の [[specdojo:dmd-rulebook]] の見出しと同じである。`Verification method`・`Migration procedure` は原文と同じく見出しの括弧の前までを挙げている。
- 影響調査の作成ルールの本文要件の見出しと完成例の見出し、移行計画の作成ルール・テンプレート・完成例の見出しは、それぞれ同じである。作成レシピの 1 件は上の表のとおり直した。
- wikilink の表示名は、英語版のある参照先（作成ルール 4 件、標準 2 件、影響調査の完成例 3 件）の表題と同じである。完成例の表示名は、原文と同じく表題から Sample を除いた形である。
- 英語版の無い参照先は `ifx-index-sample`・`ifx-msg-sample`・`ifx-cmd-sample`（YAML の完成例）の 3 件で、表示名は英訳が入った時に照合し直す。

### 5.4. 翻訳標準・用語集に足す決まりの案

2 件以上の文書にあった同じ種類の誤りである。標準と用語集は変えていない。

- 「決定記録」が一件の個票を指すときは decision record とし、decision ticket は使わない（完成例 4 件）。用語集の注記にはあるが、翻訳標準の言い回しの表に足すと見落としにくい。範囲の外では `guides/register-operation-guide.md`（2 か所）・`rulebooks/cop-rulebook.md`・`samples/cop-sample.md` に decision ticket があり、原文が「決定記録」か「決定の個票」かを確かめる必要がある。
- 「案件」は case と訳し、project にしない（作成ルール 3 件）。影響調査は「プロジェクト全体」と「個別の変更要求」を分けるため、project では範囲を取り違える。用語集に語が無いので足す。
- 表の列名の「補足」は、備考の別名として Notes と訳す（移行計画の 3 件）。Supplement は使わない。
- 「引き継ぐ」は hand off、「引き渡す」は hand over と訳し分ける（2 件）。用語集のとおりだが、動詞の形で取り違えやすい。
- 「委譲先の文書」は the document delegated to のように、任せる先だと分かる形にする（2 件）。the delegated document は、文書そのものが委譲されたと読める。
- 移行・変更の対象を指す「範囲」は scope とする（2 件）。range は数値の幅に読める。

### 5.5. 原文の側の誤り・食い違い（直していない）

- `rulebooks/imp-data-rulebook.md` 位置づけの「反映先」: 「I/F・テスト・運用への波及の詳細は I/F 仕様、テストは契約一覧、運用設計へ委ね」と、テストだけ「テストは」が付き並びがそろっていない。訳は領域ごとの対応として読んだ。
- `rulebooks/imp-data-rulebook.md` 影響分析サマリの「中」: 「補正で解消できる不整合、移行手順、または利用者の操作変更が必要」は、不整合が必要と読める。
- `rulebooks/imp-operations-rulebook.md` と完成例: 作成ルールの対応方針の必須の列に「完了条件」が無いが、完成例の対応方針の表には「完了条件」の列がある。
- `templates/mip-index-template.md` と `samples/mip-index-sample.md`: 体制・役割の表の列（テンプレートは 役割・担当・移行での分担、完成例は 役割・担当・責務・連絡/判断）、カットオーバーの表の最後の列名（括弧書きの有無）、ハイパーケアの表の項目名（監視期間と期間、窓口/SLA目安と窓口/SLA、旧システムと旧ノート）が違う。
- `templates/mip-index-template.md` と `samples/mip-index-sample.md`: `mtp-index` の名前が「移行テスト計画」と「移行リハーサル計画」で違う。

### 5.6. 検証と申し送り

- 14 件を `npx prettier --write` で整形した（8 件は表の幅がそろい、6 件は変更なし）。project 側の `npx` から流した。project と cli の `package.json` の Prettier の指定は同じ `^3.10.1` である。
- 構造の検査（`specdojo-docs-lint translation-structure`）は、executor の sandbox で許可されず流していない。cli の markdownlint は親の検証と重なるため流していない。親の検証の `cli:test-docs`・`cli:lint-md-changed` に任せる。見出しの文字列・表のセルの文字列だけを変え、見出しの数、表の行数と列数、コードブロック、リンクは変えていない。
- 用語の警告の一覧は orchestrator が流して確かめる。
- 一時ファイルは作っていない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-480w-i18n-cross-agent-review|直した英語版を、訳した agent と別の種類の agent がレビューする]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:imp-business-rulebook|影響調査（業務）作成ルール]]
- [[specdojo:imp-data-rulebook|影響調査（データ）作成ルール]]
- [[specdojo:imp-interface-rulebook|影響調査（I/F）作成ルール]]
- [[specdojo:imp-operations-rulebook|影響調査（運用）作成ルール]]
- [[specdojo:mip-index-rulebook|移行計画 作成ルール]]
- [[specdojo:mm-rulebook|議事録 作成ルール]]
