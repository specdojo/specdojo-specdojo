---
specdojo:
  id: prj-0001:pjr-1c91-i18n-yaml-samples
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
  registered_at: "2026-12-23T13:02:32Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-23T14:19:28Z"
  conclusion: YAML の完成例 12 件と本文の schema 3 件を英訳した
  derived_from:
    - PJR-CYHR
---

# PJR-1C91 YAML の完成例と本文の schema を英訳する

## 1. 概要

外部連携や用語集などの YAML の完成例と、文書の種類ごとの schema を英訳する

## 2. 入力

- 2026-12-23 に indie が、0.19.3 を出さずに 0.20.0 を目指し、agent への指示書も 0.20.0 で英語にすることを承認した
- きぬやの会計の人物「算野」の読みは Sanno（2026-12-23 に indie が確認）

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 次の 12 件の英語版が下のパスにある。原文は cli の日本語版の同じファイル名である。非推奨の tml-sample は訳さない。
  - `cli:docs/en/specdojo/samples/bdd-sample.yaml`
  - `cli:docs/en/specdojo/samples/dct-index-sample.yaml`
  - `cli:docs/en/specdojo/samples/dct-sample.yaml`
  - `cli:docs/en/specdojo/samples/gl-sample.yaml`
  - `cli:docs/en/specdojo/samples/ifx-api-sample.yaml`
  - `cli:docs/en/specdojo/samples/ifx-cmd-sample.yaml`
  - `cli:docs/en/specdojo/samples/ifx-file-sample.yaml`
  - `cli:docs/en/specdojo/samples/ifx-index-sample.yaml`
  - `cli:docs/en/specdojo/samples/ifx-msg-sample.yaml`
  - `cli:docs/en/specdojo/samples/job-sequence.yaml`
  - `cli:docs/en/specdojo/samples/pm-members-sample.yaml`
  - `cli:docs/en/specdojo/samples/pm-roles-sample.yaml`
- 次の 3 件の schema の英語版が下のパスにある。英語の文書の見出しで検査できる中身にし、英語版のガイド・考え方・リファレンスのうち、日本語版が通るものは英語版も通る。
  - `cli:docs/en/specdojo/schemas/v1/guide-content.schema.yaml`
  - `cli:docs/en/specdojo/schemas/v1/philosophy-content.schema.yaml`
  - `cli:docs/en/specdojo/schemas/v1/reference-content.schema.yaml`
- 訳すのは、人が読む値とコメントだけである。キー・ID・列挙値・パスの形は原文と同じで、YAML の構造（キーの並びと数）も同じである。先頭の schema の指定で検査が通る。用語集の完成例は、英語の利用者が用語集を作る手本として読めるようにし、`term`・`englishName`・`locale` の扱いを決めて理由を対応結果に書く。
- きぬやの完成例の人名・店名・用語は、先に訳した英語版の完成例と同じである（算野は Sanno）。
- 翻訳標準と用語集（場所は下の「変えない」の項目）に従い、先に訳した英語版の文書と同じ語を使う。規則の強さ・条件・例外・数値・範囲が原文と同じである。英語だけで読んで意味が通る。
- 人が読む文・表・説明・コメントに日本語が残っていない。原文の日本語をそのまま示す必要がある箇所だけは残してよく、対応結果に理由を書く。用語集に無い語は、訳した上で対応結果に一覧にする。
- 日本語の原文 `cli:docs/ja/` は変えない。用語集 `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` は変えない。翻訳標準 `cli:docs/ja/specdojo/standards/translation-standard.md` は変えない。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けば残さなかったものとみなす）。

## 4. 作業内容

| No  | 作業                | 担当 | 状態 | メモ                                                                                                |
| --- | ------------------- | ---- | ---- | --------------------------------------------------------------------------------------------------- |
| 1   | 英訳する            | DEV  | done | 完成例 12 件と本文の schema 3 件を訳した                                                            |
| 2   | schema の検査を通す | DEV  | done | YAML の schema 検査と用語集の参照検査が通った。本文の schema は見出しと導入ブロックを検索で照合した |

## 5. 対応結果

### 5.1. 実施内容

- 完了条件に挙げた完成例 12 件を `cli:docs/en/specdojo/samples/` に、本文の schema 3 件を `cli:docs/en/specdojo/schemas/v1/` に作成した。完成例の行数は 12 件とも原文と同じである。
- 本文の schema の導入ブロックは、英語版の文書の見出しに合わせた。ガイドと考え方は `Audience`・`What you will learn from this document`・`What to read next`、リファレンスは `Scope`・`What you can look up here`・`Where to find details` である。
- `cli:docs/en/specdojo/guides/quick-start-guide.md` の導入ブロックだけが `What you will learn` で、日本語版が通るのに英語版が通らないため、`What you will learn from this document` に直した。

### 5.2. 用語集の完成例の扱い

| 項目          | 決めたこと                                           | 理由                                                                                                          |
| ------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `locale`      | `en`                                                 | 定義を書いた言語を示す項目のため                                                                              |
| `term`        | 原文の `englishName` と同じ英語の見出し語            | 利用者が目にする正式名称であり、英語の利用者は英語の語で引くため                                              |
| `englishName` | 原文の値のまま残し、`term` と同じ値にする            | キーの数を原文とそろえるため。英語だけの用語集では任意の項目であり、省いてもよい                              |
| `aliases`     | 日本語の別名は英語の別名に置き換え、英語の別名は残す | 日本語の表記ゆれは英語の読み手の役に立たないため。`tab`、`reorder level` などは今回選んだ語である             |
| 用語 ID       | 原文と同じ                                           | 完了条件に従った。英語の用語集ルールブックは、訳版の新しい ID に `-en` を付けると定めており、この例とは異なる |

### 5.3. 原文のまま残した日本語と、訳で判断したこと

- `ifx-index-sample.yaml` の `kind: コマンド` と `format: その他` は、schema の列挙値である。`ifx-file-sample.yaml` の `method: ローカルファイルシステム` は、ルールブックが定める値である。3 か所とも値を残し、行末に英語のコメントを添えた。
- `pm-members-sample.yaml` の「第三者レビュー担当」は、`nickname` の `peer-reviewer` と、先に訳した完成例に合わせて `Peer reviewer` とした。
- 本文の schema の `require_english_name` は `true` のままにした。英語版は H1 が英語名を兼ねて英語名の行を省くため、H1 の直後の英文で条件を満たす。この読み方をコメントに 1 行足した。
- 本文の schema のコメントにある規約の正本は、英語版の規約（`docs/en/` の同じファイル名）を指すようにした。
- 今回の 15 件に「算野」などの人名は出てこない。

### 5.4. 用語集に無い語の訳

| 原文                 | 訳                                   |
| -------------------- | ------------------------------------ |
| 標準販売価格         | standard selling price               |
| 販売単価             | sales unit price                     |
| 預かり金             | cash received                        |
| 商品マスタ           | product master                       |
| 税区分               | tax category                         |
| 重複排除             | duplicate elimination                |
| 受付照会             | query of the acceptance status       |
| 受付状態             | acceptance status                    |
| 本部売上受付         | headquarters sales acceptance        |
| 一見客               | walk-in customer                     |
| 二重登録・二重印字   | double registration・double printing |
| 棚卸し               | stocktaking                          |
| 退避（破損ファイル） | back up                              |
| 実機確認             | check on an actual device            |
| 外部結合テスト       | external integration test            |
| 店番（をする）       | mind the shop・shopkeeping           |
| 専門支援             | specialist support                   |
| うまか棒 たこ焼き味  | Umakabo Takoyaki Flavor              |
| きなこ棒             | kinako stick                         |

### 5.5. 検証

- `npm run validate:schema:yaml`（cli）: 終了コード 0。schema を持つ英語版の完成例 9 件は `valid`、外部連携の API・ファイル・メッセージの 3 件は原文と同じく schema の対象外である。
- `npm run validate:schema:glossary`（cli）: エラーなし。
- Prettier の整形の確認: 違反なし。
- 本文の schema: 英語版のガイド 30 件・考え方 2 件・リファレンス 6 件で、導入ブロックの見出しと順序、本文の水平線の有無、H1 の直後の行を検索で確かめた。検査の道具では流していない。
- キーと値の全件の機械比較は、許可されていないコマンドのため流していない。用語集とファイル連携の 2 件は原文との差分を取り、訳した行だけが違うことを見た（用語集は差分の一部）。

### 5.6. 申し送り

- `cli:.remarkrc.yaml` は日本語版の本文の schema だけを読み込む。英語版も `npm run lint:fm` で検査するには、`docs/en/` の schema と対象の文書の組を 3 つ足す必要がある。設定の変更は完了条件に無いため行っていない。足した後に、英語版が通ることを検査で確かめる。
- 英語版のガイド・考え方・リファレンスの記述標準と `docs-editing-guide` は、`docs/ja/` の本文の schema へリンクしている。英語版へ向けるかを別に決める。
- `gl-sample.yaml` では、`tm-sales-credit-sale` の別名 `sale on credit` が `tm-accounts-receivable` の `term` と同じになる。原文の値を保ったが、英語の手本としては紛らわしいため、原文の別名を見直す候補とする。
- 一時ファイル `tmp/check-1c91.mjs`（project の worktree）は、削除のコマンドが許可されず残っている。commit の対象外である。
- 全件のテストと `docs:build` は、親の検証とオーケストレーターに任せる。
- CHANGELOG に書く事項: YAML の完成例 12 件と、ガイド・考え方・リファレンスの本文の schema 3 件の英語版を追加した。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:gl-rulebook|用語集 作成ルール]]
- [[specdojo:sample-authoring-standard|Sample 記述標準]]
