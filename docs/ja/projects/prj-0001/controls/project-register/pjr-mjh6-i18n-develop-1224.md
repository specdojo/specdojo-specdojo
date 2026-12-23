---
specdojo:
  id: prj-0001:pjr-mjh6-i18n-develop-1224
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-23T18:28:59Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-23T19:36:45Z"
  conclusion: 新しい 7 件を英訳し、変わった 18 件の訳を合わせ、英語のサイトに文書のメニューを付けた
  derived_from:
    - PJR-CYHR
---

# PJR-MJH6 develop から取り込んだ文書の変更を英語版に合わせる

## 1. 概要

文書の一式を作るガイドと事実の台帳の型などを英訳し、変わった文書の訳を合わせる

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。develop から取り込んだ変更を英語版に合わせる。

- 次の新しい 7 件の英語版がある。雛形の見出しは `cli:src/shared/document-headings.ts` の表の語に従い、差し込みの目印の数と綴りは原文と同じにする。
  - `cli:docs/en/specdojo/exec-templates/xep-cross-deliverable-check-template.md`
  - `cli:docs/en/specdojo/exec-templates/xer-cross-deliverable-check-template.md`
  - `cli:docs/en/specdojo/guides/document-set-guide.md`
  - `cli:docs/en/specdojo/recipes/prj-fact-ledger-recipe.md`
  - `cli:docs/en/specdojo/rulebooks/prj-fact-ledger-rulebook.md`
  - `cli:docs/en/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md`
  - `cli:docs/en/specdojo/templates/prj-fact-ledger-template.md`
- 次の 19 件の英語版が、今の原文と同じ内容になっている。原文で変わった所だけを直し、ほかの訳は変えない。変わった所は、英語版の `source_hash` と原文を比べるか、原文と英語版を章ごとに照らして見つける。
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
- frontmatter の `translated_from` は今の原文に合わせてある。`index stale-translations` で、上の文書が古いと出ない。
- 新しいガイドを英語のサイトのメニューからも開ける。メニューの設定は `cli:packages/docs-site/.vitepress/sidebar-config.ts` である。
- ガイド「文書の一式を作る」の「作る文書を選ぶ」に、`catalog scaffold --size small` が最小の構成と同じ組を作ることを、日本語版と英語版の両方に 1〜2 文で足す。この 1 件だけは日本語版 `cli:docs/ja/specdojo/guides/document-set-guide.md` を変えてよい。
- 用語は用語集の `englishName` と、先に訳した英語版の語に合わせる。用語集に無い語は対応結果に一覧で書く。
- ほかの日本語の原文は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                                            | 担当     | 状態 | メモ                                                      |
| --- | --------------------------------------------------------------- | -------- | ---- | --------------------------------------------------------- |
| 1   | 原文の変わった所を、0.19.2 の package の原文との差分で洗い出す  | executor | done | 英語版の該当行と照らし、未反映の分だけを直した            |
| 2   | 日本語版のガイドに `catalog scaffold --size small` の説明を足す | executor | done | `作る文書を選ぶ` に 2 文                                  |
| 3   | 新しい 7 件の英語版を作る                                       | executor | done | 見出し・表の行・差し込みの目印の数は原文と同じ            |
| 4   | 19 件の英語版を今の原文に合わせる                               | executor | done | 18 件を変更。`pm-review-viewpoints.yaml` は変更不要だった |
| 5   | 英語のサイトのメニューを作り、新しいガイドを載せる              | executor | done | テストを 3 件追加。実行は親の検証に任せた                 |

## 5. 対応結果

### 5.1. 実施内容

- 新しい 7 件の英語版を作った。雛形の見出しは `cli:src/shared/document-headings.ts` の語に合わせた。
- 19 件のうち 18 件に原文の変更を反映し、`translated_from` を今の原文に合わせた。
- `cli:docs/en/specdojo/defaults/pm-review-viewpoints.yaml` は変えていない。このファイルは観点の `title` と `check` だけを持つ。原文で変わったのは判定に使う rulebook の一覧（`specdojo:prj-fact-ledger-rulebook` の追加 2 か所）だけで、英語版に対応する行が無い。
- 日本語版と英語版の「文書の一式を作る」ガイドに、`catalog scaffold --size small` で最小の構成と同じ組のカタログを作れることと、ビジネスルールは画面に示されるコマンドで足すことを書いた。
- 英語のサイトには SpecDojo の文書のメニューが 1 つも無かった。そのため、ガイド 1 件だけでなく、英語版のあるガイド・リファレンス・考え方・標準を、日本語のメニューと同じ並びで出すようにした（`cli:packages/docs-site/.vitepress/sidebar-config.ts` と `config.mts`）。表示名は英語版の H1 から作り、英語版の無いページは出さない。型の文書（rulebook・recipe・sample・template）は載せていない。

### 5.2. 確かめたこと

- `index stale-translations` で、この個票の文書は古いと出ない。exec-templates の 2 件は、ほかの英語の雛形と同じく `translated_from` を持たないため `missing-translated-from` と出る。
- 新しい 7 件の見出しの数・表の行の数・差し込みの目印は、原文と同じである。
- 文書サイトの型検査が通る。
- 訳の構造の検査、lint、単体テストは親の検証で確かめる。

### 5.3. 用語集に無く、今回決めた語

| 日本語                                        | 英語                                             |
| --------------------------------------------- | ------------------------------------------------ |
| 事実の台帳                                    | Fact Ledger                                      |
| 文書の一式                                    | set of documents                                 |
| 題材                                          | subject                                          |
| 出どころ                                      | source                                           |
| 足りない事実                                  | missing facts                                    |
| 隣のシステムと相手                            | neighboring systems and parties                  |
| 対象の種類と状態                              | kinds and statuses of items                      |
| 仕事の区別（一度きり・くり返し）              | classification of work (once only / recurring)   |
| 条件と例外                                    | conditions and exceptions                        |
| 記録だけ・仮置き                              | record only / provisional                        |
| `question`（仮置き）・`question`（待つ）      | `question` (provisional) / `question` (wait)     |
| 突き合わせ                                    | cross-check                                      |
| 食い違い                                      | inconsistency                                    |
| 通し読み                                      | read-through                                     |
| 周回                                          | cycle                                            |
| 追跡先                                        | tracked in                                       |
| 要再確認（grade の `recheck`）                | recheck needed                                   |
| 直した・対象外に直す先・`question` 候補（印） | Fixed / Fix outside targets / question candidate |

### 5.4. CHANGELOG に書く事項

- 英語版に、文書の一式を作るガイド、事実の台帳の型（rulebook・recipe・sample・template）、`cross-deliverable-check` の plan と result の雛形を追加した。
- 文書サイトの英語版に、SpecDojo の文書のメニューを追加した。
- 文書の一式を作るガイドに、`catalog scaffold --size small` の説明を追加した。

### 5.5. 残ること

- `cli:docs/en/specdojo/guides/quick-start-guide.md` は古い訳と出る（2026-12-04 の訳）。この個票の対象に無いため、変えていない。
- 英語のメニューの表示は、サイトのビルドで確かめていない。

## 6. 関連ドキュメント

- 起票元: `PJR-CYHR`
- 根拠: [[specdojo:translation-standard]]
- 影響先: [[specdojo:document-set-guide]]、[[specdojo:prj-fact-ledger-rulebook]]
