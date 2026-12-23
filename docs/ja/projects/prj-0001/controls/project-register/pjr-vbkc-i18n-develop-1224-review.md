---
specdojo:
  id: prj-0001:pjr-vbkc-i18n-develop-1224-review
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-23T18:29:23Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-23T19:48:41Z"
  conclusion: develop から取り込んだ文書の英訳 26 件をレビューし、意味の誤り 12 か所と読みにくい文を直した
  derived_from:
    - PJR-CYHR
  depends_on:
    - PJR-MJH6
---

# PJR-VBKC develop から取り込んだ文書の英訳をレビューする

## 1. 概要

訳した agent と別の agent が、原文との照合と英語だけの通し読みをする

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 26 件を対象にする。新しい 7 件は全文、残りは今回の取り込みで変わった所を見る。
  - `cli:docs/en/specdojo/exec-templates/xep-cross-deliverable-check-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-cross-deliverable-check-template.md`
  - `cli:docs/en/specdojo/guides/document-set-guide.md`
  - `cli:docs/en/specdojo/recipes/prj-fact-ledger-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/prj-fact-ledger-rulebook.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md`
  - `cli:docs/en/specdojo/templates/prj-fact-ledger-template.md`
  - `cli:docs/en/specdojo/defaults/pm-review-viewpoints.yaml`
  - `cli:docs/en/specdojo/guides/civic-tech-starter-guide.md`
  - `cli:docs/en/specdojo/guides/exec-config-guide.md`
  - `cli:docs/en/specdojo/guides/exec-operation-guide.md`
  - `cli:docs/en/specdojo/guides/kata-guide.md`
  - `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`
  - `cli:docs/en/specdojo/guides/register-operation-guide.md`
  - `cli:docs/en/specdojo/guides/ryu-guide.md`
  - `cli:docs/en/specdojo/guides/schedule-design-guide.md`
  - `cli:docs/en/specdojo/guides/specdojo-overview-guide.md`
  - `cli:docs/en/specdojo/guides/use-case-guide.md`
  - `cli:docs/en/specdojo/index.md`
  - `cli:docs/en/specdojo/references/approach-reference.md`
  - `cli:docs/en/specdojo/references/command-reference-grade.md`
  - `cli:docs/en/specdojo/references/command-reference-register.md`
  - `cli:docs/en/specdojo/references/command-reference-setup.md`
  - `cli:docs/en/specdojo/references/deliverables-reference.md`
  - `cli:docs/en/specdojo/references/directory-layout-reference.md`
  - `cli:docs/en/specdojo/standards/id-and-file-naming-standard.md`
- 原文と 1 文ずつ照合し、主体・動作・強さ・条件・例外・数値・範囲の食い違いと、抜け・足しすぎを直してある。
- 原文を見ずに英語だけで読み、意味が取れない・取り違える箇所を直し、直した差分を原文と照合し直してある。
- 意味の誤りは、原文・直す前・直した訳を対応結果の表に書く。原文の側の誤りは直さずに一覧に書く。
- 日本語の原文 `cli:docs/ja/` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                               | 担当     | 状態 | メモ                                                                    |
| --- | -------------------------------------------------- | -------- | ---- | ----------------------------------------------------------------------- |
| 1   | 新しい 7 件を、原文と 1 文ずつ照合する             | executor | done | 5 件を直した。雛形の result と template は直す所が無かった              |
| 2   | 残り 19 件の、今回の取り込みで変わった所を照合する | executor | done | 変わった所は 0.19.2 の package の原文との差分で洗い出した。1 件を直した |
| 3   | 英語だけで通し読みし、直した差分を原文と照合し直す | executor | done | 新しい 7 件は全文、19 件は変わった段落を読んだ                          |
| 4   | 参照している章名が英語版に実在するかを確かめる     | executor | done | 新しいガイドと変わった所の章名の参照は、すべて英語版の見出しと一致した  |
| 5   | 整形する                                           | executor | done | 直した 6 件に Prettier をかけた。lint と単体テストは親の検証で確かめる  |

## 5. 対応結果

### 5.1. 実施内容

- 26 件を見て、英語版 6 件を直した。日本語の原文、用語集、翻訳標準、`CHANGELOG.md`、保護された設定は変えていない。
- 直した 6 件は次のとおり。
  - `cli:docs/en/specdojo/exec-templates/xep-cross-deliverable-check-template.md`
  - `cli:docs/en/specdojo/guides/document-set-guide.md`
  - `cli:docs/en/specdojo/recipes/prj-fact-ledger-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/prj-fact-ledger-rulebook.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md`
  - `cli:docs/en/specdojo/references/command-reference-setup.md`
- 残り 20 件は、照合と通し読みで直す所が無かった。`cli:docs/en/specdojo/defaults/pm-review-viewpoints.yaml` は、原文で変わったのが rulebook の一覧 2 行だけで、英語版に対応する行が無いことを確かめた。
- 見出しの数、表の行の数、差し込みの目印、frontmatter の `translated_from` は変えていない。

### 5.2. 意味の誤りを直した所

| 文書           | 原文                                                     | 直す前                                                                            | 直した訳                                                                                         |
| -------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 雛形（plan）   | 登録簿の項目では、個票の対応結果にも同じ行を残す         | also leave the same lines in the response results of the ticket                   | also leave the same lines in the Results section of the ticket                                   |
| ガイド         | まず 5 件を起票してよろしいですか？                      | May I file the first 5 items?                                                     | May I file these 5 items first?                                                                  |
| ガイド         | 本文と照らして正しい指摘                                 | a finding that is correct against the body                                        | a finding that the body shows to be correct                                                      |
| ガイド         | 「それもやるのか」という食い違いが出た                   | A misunderstanding of the kind “Are we doing that too?” arose                     | A disagreement of the kind “Are we doing that too?” arose                                        |
| recipe         | 持つものと持たないものを、隣のシステムと相手に書く       | write what they hold and do not hold in the neighboring systems and parties       | write what they hold and do not hold in “Neighboring systems and parties”                        |
| recipe         | 途中を飛ばして、初めからその状態で作った場合はどうか     | What if a step is skipped and it is created in that status from the beginning?    | What if the statuses in between are skipped and it is created in that status from the beginning? |
| recipe         | 利用者数・件数・頻度                                     | the number of users, count, and frequency                                         | the number of users, the number of items, and the frequency                                      |
| rulebook       | すでに決まっていて動かせないこと                         | something that is already decided and cannot be moved                             | something that is already decided and cannot be changed                                          |
| rulebook       | 出どころにあたれば、ほかの人も同じことを確かめられる事柄 | A matter that other people can also confirm to be the same by going to the source | A matter that other people can also confirm, with the same result, by going to the source        |
| sample（F-08） | つけ（後払い）も現金で受け取る                           | sales on credit (deferred payment) are also received in cash                      | payments for sales on credit (deferred payment) are also received in cash                        |
| sample（F-14） | 取り込むたびに新しい仕訳として登録し                     | Registers new journal entries at every import                                     | Registers the entries as new journal entries at every import                                     |
| sample（F-20） | 2025 年分の決算書の科目                                  | the accounts in the annual accounts for 2025                                      | the accounts in the financial statements for 2025                                                |

「個票の対応結果」は、先に訳した `cli:docs/en/specdojo/exec-templates/xep-register-template.md` の語に合わせた。「決算書」は、同じ sample の F-04 とほかのきぬやの例の語（financial statements）に合わせた。「決算」（annual accounts）は変えていない。

### 5.3. 読みやすさだけを直した所

- 雛形（plan）: 「前の表の名前」を、the first table から the table under “What to confirm” にした。
- ガイド: 「原稿」を manuscripts から source files に、「場合分け」を cases から case distinctions にした。
- recipe: 章の名前を引用符で囲んだ（手順 1・2・8 と「題材の範囲」のコツ）。「含めないものは、誰が代わりに行うか」の語順、表の「作る文書の見込み」「連携先の公開資料」「確かめた方法で数えた数」、「前後関係の循環」の言い回しを直した。
- `command-reference-setup.md`: `--kata-locale` と `--output-locale` の説明に、設定のどのキーへ書くか（written to）を補った。

### 5.4. 原文の側で気づいた所（直していない）

- `cli:docs/ja/specdojo/exec-templates/xep-cross-deliverable-check-template.md` の「確かめることは前の表の名前にする」は、前に表が 2 つあり、どちらを指すかが文だけでは決まらない。英語版は「確かめること」の表と明示した。
- `cli:docs/ja/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md` の F-08「売上は現金だけで、つけ（後払い）も現金で受け取る」は、F-12 の「現金売上・つけ売上」と並べると、「売上は現金だけ」が受け取りの手段を指すと読み取りにくい。

### 5.5. CHANGELOG に書く事項

- なし。訳の言い回しの直しだけで、利用者に見える内容の追加や変更は無い。

### 5.6. 申し送り

- cli の worktree で `git` を流せなかったため、変わった所は 0.19.2 の package の原文（`node_modules/specdojo/docs/ja/`）との差分で洗い出した。取り込みの commit の差分とは突き合わせていない。
- `cli:docs/en/specdojo/references/approach-reference.md` の「対応テンプレート」のリンクは、全行が日本語版の雛形（`docs/ja/specdojo/exec-templates/`）を指す。英語版の雛形は全件あるが、既存の行と同じ扱いなので今回は変えていない。英語版へ向けるかは別に決める。
- markdownlint、frontmatter の lint、訳の構造の検査、単体テストは親の検証で確かめる。
- 一時ファイルは作っていない。

## 6. 関連ドキュメント

- 起票元: `PJR-CYHR`
- 先行: `PJR-MJH6`
- 根拠: [[specdojo:translation-standard]]
- 影響先: [[specdojo:document-set-guide]]、[[specdojo:prj-fact-ledger-rulebook]]、[[specdojo:prj-fact-ledger-recipe]]、[[specdojo:kinuya-accounting-prj-fact-ledger-sample]]、[[specdojo:command-reference-setup]]
