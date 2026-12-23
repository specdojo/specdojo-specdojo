---
specdojo:
  id: prj-0001:pjr-4dn0-i18n-draft-review-10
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
  registered_at: "2026-12-22T22:42:16Z"
  completed_at: "2026-12-23T06:53:04Z"
  conclusion: 第 10 組の英語版を Fable が原文と突き合わせて直し、feature/v0.20.0-i18n に入った。
  derived_from:
    - PJR-CYHR
---

# PJR-4DN0 draft の英語版を別の agent がレビューする（第 10 組／18）

## 1. 概要

opus が訳した第 10 組の 18 件を、fable が原文との照合と英語だけの通読で確かめて直す

## 2. 入力

- レビューの手順は PJR-480W の対応結果の「全件に使うレビュー手順案」による
- 2026-12-23 に indie が、レビューの担い手を fable にするよう依頼した

## 3. 完了条件

第 10 組の英訳（同じ番号の「英訳する」の項目）が cli の feature/v0.20.0-i18n に入った後に行う。原文は cli の日本語版の同じ相対パス。

- 次の 18 件の全文を、原文と 1 文ずつ（表はセルごと、図・コードは訳した行ごとに）照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
  - `cli:docs/en/specdojo/recipes/mtp-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/mtp-rulebook.md`
  - `cli:docs/en/specdojo/samples/mtp-sample.md`
  - `cli:docs/en/specdojo/templates/mtp-template.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-availability-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-availability-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-index-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-index-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-integrity-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-integrity-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-maintainability-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-maintainability-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-operations-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-operations-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-performance-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-performance-sample.md`
  - `cli:docs/en/specdojo/rulebooks/nfr-reliability-rulebook.md`
  - `cli:docs/en/specdojo/samples/nfr-reliability-sample.md`
- 原文を見ずに全文を英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 日本語が残っていない。名前を挙げている章が、英語版のある参照先の見出しと同じである。訳語が用語集と翻訳標準に合っている。
- 意味・強さ・範囲の誤りは、原文・直す前・直した訳を対応結果の表に書く。読みやすさだけの直しは、文書ごとの件数だけでよい。
- 2 件以上の文書にある同じ種類の誤りは、翻訳標準か用語集に足す決まりの案として書く。原文の側の誤りや食い違いは、直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。用語集の完成例 `cli:docs/ja/specdojo/samples/gl-sample.yaml` は変えない。構造の検査 `cli:tests/docs/specdojo/translations.test.ts` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。範囲の外の文書も変えない。CHANGELOG の文案は統括の項目でまとめるので要らない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。
- 整形・lint と、構造の検査が通る。流せない検査は親の検証と orchestrator に任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。用語の警告の一覧は orchestrator が流して見る。全件のテストと `docs:build` は報告の validations に載せない。

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ                                                                                   |
| --- | ---------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------- |
| 1   | 18 件を原文と 1 文ずつ照合して直す                   | DEV  | done | 1 回目の試行の直しを確かめたうえで、再開後に 18 件の全文を照合し直した                 |
| 2   | 英語だけで通読して直し、直した差分を原文と照合し直す | DEV  | done | 直した箇所は原文の同じ文に戻って確かめた                                               |
| 3   | 日本語の残り・章の名前・訳語を確かめる               | DEV  | done | 日本語の残りは 0 件。章の名前は英語版のある参照先と一致                                |
| 4   | 対応結果に誤りの表・決まりの案・原文側の一覧を書く   | DEV  | done | 本書の対応結果に記載                                                                   |
| 5   | 整形・lint・構造の検査を通す                         | DEV  | done | 整形は executor が確かめた。lint と構造の検査は親の検証に任せる（検証と申し送り 参照） |

## 5. 対応結果

### 5.1. 実施範囲と結果

opus が訳した第 10 組の 18 件を fable がレビューした。1 回目の試行は利用上限で止まり、直しだけが 17 件に入っていた。再開後に、残っていた直しの一覧（`tmp/pjr-4dn0/apply.py`）と今の英語版を突き合わせ、18 件の全文を原文と 1 文ずつ（表はセルごと）照合し直し、英語だけでも通読した。追加で直した箇所は、原文の同じ文に戻って意味が変わっていないことを確かめた。

- 18 件のうち 17 件を直した。`templates/mtp-template.md` は照合と通読で直す箇所がなく、変えていない。
- 日本語の文字は 18 件に残っていない（かな・漢字・全角記号の検索で 0 件）。
- 名前を挙げている章は、英語版のある参照先の見出しと一致した（`nfr-index-rulebook` の “Links to related documents”、`cbt-policy-rulebook` の “What people check”、`opr-incident-sample` の “Decisions on stopping, switching, and rollback”、同じ文書の中の章）。
- 日本語の原文・翻訳標準・用語集・用語集の完成例・構造の検査・`CHANGELOG.md`・保護された設定・範囲の外の文書は変えていない。`status` は draft のままである。
- executor は cli の worktree で `git diff` を使えなかった（許可されていないコマンド）。直す前の訳は、1 回目の試行の直しの一覧と、再開後に読んだ本文から書いた。件数は直した箇所の数であり、差分の行数ではない。

### 5.2. 意味・強さ・範囲の誤り

パスは `cli:docs/en/specdojo/` からの相対で示す。

| 文書・場所                                                                                                                                                    | 原文                                                        | 直す前の訳                                                                                                          | 直した訳                                                                                                           | 種類                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `samples/nfr-availability-sample.md` 可用性要件一覧 `nfr-avl-003`                                                                                             | 復元で失う障害前の当日の取引                                | The transactions of the day before the failure that are lost by the restoration                                     | The transactions made on the day of the failure before it occurred, which are lost by the restoration              | 意味: 「障害の前日の取引」と読めた                                 |
| `samples/nfr-availability-sample.md` 可用性要件一覧 `nfr-avl-004`                                                                                             | 紙の販売控えを店頭に常備する                                | The paper shop copy forms are always kept in the shop                                                               | Paper shop copies of the sale are always kept on hand in the shop                                                  | 足しすぎ: 原文に無い forms                                         |
| `rulebooks/nfr-availability-rulebook.md` 適用範囲・除外条件の良い例                                                                                           | 計画停止は閉店後に限り稼働率から除く                        | Planned stops are excluded from the operating rate only after the close of business.                                | Planned stops are excluded from the operating rate only when they take place after the close of business.          | 条件: 除く時点の条件に読めた                                       |
| `rulebooks/mtp-rulebook.md` 全体方針                                                                                                                          | ウェーブ分割・責任分界・対象の独立性が高い場合に限り        | only when the division into waves, the demarcation of responsibilities, or the independence of the target is strong | only when there is a division into waves or a demarcation of responsibilities, or the target is highly independent | 条件: 「高い」が 3 つすべてに係っていた                            |
| `rulebooks/mtp-rulebook.md` 分冊の悪い例、`rulebooks/nfr-performance-rulebook.md` 未決事項の悪い例                                                            | 言い直す。／確定基準として書く。                            | Restate, in a separate volume, …／Write an undetermined peak condition as …                                         | Restating in a separate volume …／Writing an undetermined peak condition as …                                      | 強さ: 悪い例が命令形で、規則に読めた                               |
| `samples/mtp-sample.md` リハーサル回数とスケジュール・結果報告フォーマット・GO/NO-GO判断プロセス（4 か所）                                                    | 切替日を確定する、確定するか延期する                        | determines or postpones it／is determined／determines the switchover day                                            | either confirms it or postpones it／is confirmed／confirms the switchover day                                      | 動作: 仮置きの日を確定することが読み取れなかった                   |
| `samples/nfr-index-sample.md` カテゴリ一覧（本文と列名）                                                                                                      | 本システムで守ること                                        | what this system protects                                                                                           | what this system ensures                                                                                           | 意味: 満たす品質であり、保護の対象ではない                         |
| `rulebooks/nfr-integrity-rulebook.md` 測定・検証方法                                                                                                          | 改ざん検知の要件は少なくとも 1 件を試験で判定し             | Judge at least 1 requirement on the detection of tampering with a test                                              | Judge at least 1 of the requirements on the detection of tampering by a test                                       | 意味: 「試験の改ざん」と読めた                                     |
| `rulebooks/nfr-maintainability-rulebook.md` 保守性要件一覧の良い例、`samples/nfr-maintainability-sample.md` `nfr-mnt-001`                                     | 各障害で最大 15 分以内／各 P1 障害で最大 30 分以内          | Within 15 minutes at most for each failure／Within 30 minutes at most for each P1 failure                           | Maximum of 15 minutes or less for each failure／Maximum of 30 minutes or less for each P1 failure                  | 意味: 集計方法の「最大」が落ちていた                               |
| `rulebooks/nfr-maintainability-rulebook.md` 測定・検証方法の悪い例                                                                                            | Role code ではなく                                          | they are not a single Role code                                                                                     | they are not Role codes                                                                                            | 足しすぎ: 原文に無い single                                        |
| `rulebooks/nfr-maintainability-rulebook.md` 概要の良い例                                                                                                      | 店主不在の日も                                              | the shop owner                                                                                                      | the shop representative                                                                                            | 訳語: 用語集の完成例の「店主代表」（別名 店主）                    |
| `samples/nfr-operations-sample.md` 概要・運用要件一覧・測定・検証方法（4 か所）                                                                               | 戻せず／戻せること／戻す                                    | cannot be returned／can be returned／is returned／return                                                            | cannot be restored／can be restored／is restored／restore                                                          | 動作: 返却に読めた                                                 |
| `samples/nfr-operations-sample.md` 運用要件一覧 `nfr-ops-004`                                                                                                 | 休業日の失敗は翌営業日に確認し                              | A failure on a closed day is found on the next business day                                                         | A failure on a closed day is checked on the next business day                                                      | 動作: 確認が発見になっていた                                       |
| `rulebooks/nfr-performance-rulebook.md` 未決事項                                                                                                              | 管理台帳の区分・担当・判断時期の列は設けない                | Do not set the columns of a management ledger, such as category, owner, and decision timing.                        | Do not add the columns of a management ledger (category, owner, and decision timing).                              | 範囲: 原文に無い「など」                                           |
| `samples/nfr-reliability-sample.md` 信頼性要件一覧 `nfr-rel-003`                                                                                              | アプリが営業中に異常終了しない                              | during business                                                                                                     | during business hours                                                                                              | 意味: 営業時間中であることが落ちていた                             |
| `samples/nfr-reliability-sample.md` 測定・検証方法 `nfr-rel-002`                                                                                              | その間に会計とつけを各 10 件確定して                        | 10 checkouts and 10 sales on credit are finalized each time                                                         | 10 checkouts and 10 sales on credit are finalized                                                                  | 足しすぎ: 切るたびに、は原文に無い                                 |
| `samples/nfr-reliability-sample.md` 信頼性要件一覧 `nfr-rel-002`                                                                                              | 会計・つけの処理件数                                        | checkout and credit processings                                                                                     | checkout and sale-on-credit processings                                                                            | 訳語: 「つけ」は sale on credit                                    |
| `samples/nfr-availability-sample.md`・`samples/nfr-operations-sample.md`・`samples/nfr-performance-sample.md`・`samples/nfr-integrity-sample.md`（計 6 か所） | 前提条件 ACD-A02／通信断の前提（ACD-A02）／前提条件 ACD-D03 | premise ACD-A02／The premise of losses of communication (ACD-A02)／premise ACD-D03                                  | assumption ACD-A02／The assumption about losses of communication (ACD-A02)／assumption ACD-D03                     | 訳語: 参照先の英語版の章 “Assumptions” の項目である                |
| 作成ルール 8 件と `recipes/mtp-recipe.md`（計 14 か所）                                                                                                       | 言い直さない                                                | do not rephrase                                                                                                     | do not restate                                                                                                     | 意味: 言い換えの禁止に読めた。原文は同じ内容をもう一度書かないこと |

### 5.3. 読みやすさだけの直し（件数）

| 文書                                        | 件数 | 主な内容                                                               |
| ------------------------------------------- | ---- | ---------------------------------------------------------------------- |
| `recipes/mtp-recipe.md`                     | 1    | 対応のない行                                                           |
| `rulebooks/mtp-rulebook.md`                 | 1    | 本書固有の追従対象                                                     |
| `samples/mtp-sample.md`                     | 4    | 概要の 1 文目、1 分以内、所要時間の超過、原因が未解決の差異            |
| `templates/mtp-template.md`                 | 0    | -                                                                      |
| `rulebooks/nfr-availability-rulebook.md`    | 5    | 停止の量、一意に判定、仮置き、推測で確定しない                         |
| `samples/nfr-availability-sample.md`        | 5    | 停止に含める（3 セル）、手順の模擬、人による確認の記録先               |
| `rulebooks/nfr-index-rulebook.md`           | 5    | 論点として判断、受入条件の文、仮置きと明示、一意に辿れる（2 か所）     |
| `samples/nfr-index-sample.md`               | 0    | -                                                                      |
| `rulebooks/nfr-integrity-rulebook.md`       | 1    | 一意に判定                                                             |
| `samples/nfr-integrity-sample.md`           | 1    | 人による確認の記録先                                                   |
| `rulebooks/nfr-maintainability-rulebook.md` | 7    | 推測で埋めない、論点として判断、一意に判定（3 か所）、仮置き、所要時間 |
| `samples/nfr-maintainability-sample.md`     | 4    | 登録簿の decision（2 か所）、人による確認の記録先、参照先の表示名      |
| `rulebooks/nfr-operations-rulebook.md`      | 5    | 一意に判断（3 か所）、仮置き（2 か所）                                 |
| `samples/nfr-operations-sample.md`          | 2    | 人による確認の記録先、前日の閉店時点                                   |
| `rulebooks/nfr-performance-rulebook.md`     | 3    | 一意に判定、仮置き、推測で確定しない                                   |
| `samples/nfr-performance-sample.md`         | 1    | 1 分以内に収まれば                                                     |
| `rulebooks/nfr-reliability-rulebook.md`     | 3    | 停止の量、論点として判断、一意に判定                                   |
| `samples/nfr-reliability-sample.md`         | 2    | 停止の量、人による確認の記録先                                         |

### 5.4. 翻訳標準・用語集に足す決まりの案

2 件以上の文書にあった同じ種類の誤りから、次を案とする。本タスクでは翻訳標準と用語集を変えていない。

- 「言い直さない」は `do not restate` とし、`rephrase` を使わない（9 件）。翻訳標準の「よく使う言い回し」に足す。
- 「一意に判定できる」「一意に決まる」は `unambiguously` とし、`uniquely` は ID や値が重ならないことにだけ使う（7 件）。
- 「バッククォートで仮置きする」は `put a placeholder in backticks` とする。`place … provisionally` は置き場の話に読めるため使わない（4 件）。
- 良い例・悪い例が行為を表すときは動名詞か引用で書き、命令形にしない。命令形の悪い例は規則に読める（2 件）。
- 基準に付く「最大」「平均」は集計方法なので、`at most` に置き換えず `maximum`・`average` を残す（2 件）。
- 完成例の ACD の項目を指す「前提条件」「前提」は、参照先の英語版の章に合わせて `assumption` とする。用語集の「前提」（premise）との使い分けを、用語集の完成例か翻訳標準に書く（4 件）。
- データを「戻す」は `restore`、手順を「切り戻す」は `roll back` とし、`return` を使わない（先行のレビュー PJR-480W の Register Operation Guide と同じ種類）。
- 「停止」は、時間の長さを言うときは `downtime`、出来事を言うときは `stop` とする（3 件）。

### 5.5. 原文の側の誤り・食い違い（直していない）

- `samples/nfr-integrity-sample.md` 適用範囲・前提条件: 「前提条件 ACD-D03」とあるが、ACD-D03 は依存関係の項目である（`samples/nfr-reliability-sample.md` は「依存関係 ACD-D03」）。
- `samples/nfr-integrity-sample.md` 関連ドキュメント導線: 「契約とテスト」の行だけ、列（文書／確かめる内容／必須・任意）と中身がずれている。必須・任意の値が無い。
- `samples/nfr-integrity-sample.md`・`samples/nfr-maintainability-sample.md`・`samples/nfr-reliability-sample.md` 関連ドキュメント導線: 「人による確認は「測定・検証方法」の記録先」とあるが、これらの「測定・検証方法」の表に記録先の列が無い（`samples/nfr-availability-sample.md` にはある）。
- `rulebooks/nfr-integrity-rulebook.md` の UNDECIDED は「sample は 5 章に揃っている」、`rulebooks/nfr-operations-rulebook.md` と `rulebooks/nfr-performance-rulebook.md` は「揃っていない」とするが、今の完成例は本文要件の章と一致している。
- `rulebooks/nfr-maintainability-rulebook.md` 禁止事項は「停止許容時間」、位置づけは「停止許容」と書き分けている。訳は原文どおりにした。
- 同じ参照先の表示名が完成例ごとに違う（「運用方針・設計: 監視」と「運用方針・設計（監視）」、「前提・制約・依存」と「前提・制約・依存関係」）。訳も原文どおり書き分けた。
- 型のタイトルの区切りが組によって違う。この組は原文の「非機能要件 / 可用性」に合わせて `Non-Functional Requirements / Availability Rulebook` だが、別の組の `nfr-security-safety-rulebook`・`nfr-usability-rulebook` の英語版は `Non-Functional Requirements: …` である。統括の項目でそろえるか判断する。

### 5.6. 検証と申し送り

- 整形: 18 件に `npx prettier --check` を流し、すべて通った。
- Markdown と frontmatter の lint、構造の検査（`cli:tests/docs/specdojo/translations.test.ts`）は親の検証（`cli:lint-md-changed`・`cli:lint-fm-changed`・`cli:test-docs`）に任せる。`translation-structure` の単体の実行と用語の警告の一覧は、executor に許可されたコマンドに無いため流していない。orchestrator が流して見る。
- 見出し・表の行数と列数・コードブロック・wikilink の ID は変えていない。`source_hash` も変えていない。
- 一時ファイル `tmp/pjr-4dn0/apply.py`（project の worktree、commit の対象外）は 1 回目の試行が残したもので、削除のコマンドが許可されていないため消せなかった。orchestrator が消す。
- 残課題: 「翻訳標準・用語集に足す決まりの案」と「原文の側の誤り・食い違い」の採否は統括の項目（PJR-CYHR）で判断する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c73q-i18n-draft-translate-10|PJR-C73Q draft の文書と型を英訳する（第 10 組／18）]]
- [[prj-0001:pjr-480w-i18n-cross-agent-review|PJR-480W 直した英語版を、訳した agent と別の種類の agent がレビューする]]
- [[prj-0001:pjr-cyhr-i18n-docs-and-kata|PJR-CYHR SpecDojo の文書と型を英語化する（英語版 第 2 段）]]
- [[specdojo:translation-standard|翻訳標準]]
