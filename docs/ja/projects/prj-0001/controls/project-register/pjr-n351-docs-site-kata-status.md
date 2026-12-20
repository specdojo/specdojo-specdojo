---
specdojo:
  id: prj-0001:pjr-n351-docs-site-kata-status
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T01:14:51Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T05:10:11Z"
  conclusion: 文書サイトの型・標準・ガイドのページに status を表示し、意味の説明へリンクした。
  derived_from:
    - PJR-MDBW
---

# PJR-N351 文書サイトの型のページに status（ready・draft・deprecated）と意味を出す

## 1. 概要

文書サイトは型の status を表示しておらず、利用者は draft の型か ready の型かを見分けられない。型のページに status を出し、ready・draft・deprecated の意味（どこまで使ってよいか）を 1 か所で説明して、そこへ辿れるようにする。

## 2. 入力

- 入力元: indie が ChatGPT に文書サイト（<https://docs.specdojo.org/ja/specdojo>）を見せて得たレビュー（specdojo-kata-review-2026-12-20.md、cli develop 1b8c55b 時点）。オーケストレーターが実物と照らして対応要否を決めた（2026-12-20）。
- 今の文書サイト（packages/docs-site）のテーマに status の表示は無い（2026-12-20 に確かめた）。

## 3. 完了条件

- specdojo-cli の文書サイト（`packages/docs-site`）で、型のページ（rulebook・recipe・sample・template）と標準・ガイドのページに、frontmatter の `specdojo.status`（ready・draft・deprecated）を、本文の冒頭の近くに表示する。
- ready・draft・deprecated の意味（どこまで頼ってよいか）を 1 か所の文書に短く書き、表示からそこへ辿れるようにする。意味の文は既存の文書（ドキュメントメタ情報標準など）の定義に合わせ、新しい定義を作らない。どこに書いたかを対応結果に書く。
- status の無いページでは何も表示しない。
- 検査: cli で `npm run typecheck`、`npm run lint:ts` を通し、`npm run docs:build` は親の検証とオーケストレーターの確かめで通す。表示を確かめるテストが足せるなら足す。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（利用者に影響が無ければ『なし』）。

## 4. 作業内容

| No  | 作業                                                        | 担当     | 状態 | メモ                                                                                        |
| --- | ----------------------------------------------------------- | -------- | ---- | ------------------------------------------------------------------------------------------- |
| 1   | status の意味の節をドキュメントメタ情報標準に足す           | DEV      | done | 「status の意味」の節。既存の定義（成果物の値制約・改訂と廃止）に合わせ、新しい定義はしない |
| 2   | 文書サイトのテーマに status の表示（`DocStatus.vue`）を足す | DEV      | done | `<locale>/specdojo/` 配下で `specdojo.status` があるページだけ、本文の前に出す              |
| 3   | 表示の判定とリンク先の節を確かめる単体テストを足す          | DEV      | done | `tests/packages/docs-site/doc-status-view.test.ts`（12 件通過）                             |
| 4   | cli の `typecheck`・`lint:ts`・`docs:build` を通す          | 親の検証 | open | executor の sandbox では親の検証に回す。`docs:build` はオーケストレーターが確かめる         |

## 5. 対応結果

### 5.1. 実施内容

- status の意味は [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] の「status の意味」の節（「共通原則」の小節）に書いた。`draft`・`ready`・`deprecated` ごとに意味と頼ってよい範囲を表にし、文は同じ標準の「成果物の値制約」と「文書の改訂・廃止とライフサイクル変更管理」の定義に合わせた。
- cli の文書サイト（`packages/docs-site`）に次を足した。
  - `.vitepress/theme/doc-status-view.ts`: `specdojo.status` の読み取り（`ja/specdojo/`・`en/specdojo/` 配下のページだけ、3 つの値以外と `frontmatter_template` の中の値は読まない）、言語別の短い説明、意味の節へのアンカーの組み立て。
  - `.vitepress/theme/DocStatus.vue`: 本文の前（`doc-before`）に status の値・短い説明・「status の意味」へのリンクを出す。status の無いページでは何も出さない。`draft` は警告色、`deprecated` は危険色の線にする。
  - `.vitepress/config.mts`: `transformPageData` で `docStatus` を pageData に載せる。意味の文書の href は既存の doc id 解決で求め、解決できなければリンクを付けない。
  - `.vitepress/theme/index.ts`: `doc-before` に `DocStatus` を加える。
- テスト `tests/packages/docs-site/doc-status-view.test.ts` を足した。値ごとの読み取り、status の無いページ・対象外のページでの非表示、テンプレートの生成物の値を読まないこと、VitePress と同じアンカー規則、リンク先の見出しが標準に実在することを確かめる。

### 5.2. 残課題

- `npm run typecheck`・`npm run lint:ts`（cli）と `npm run docs:build` は、親の検証とオーケストレーターの確かめで通す。
- 英語のページ（`en/specdojo/`）のリンク先は日本語の標準の節になる。英語版の標準は無いため、今回は足していない。

### 5.3. CHANGELOG に書く事項

- 区分: Added
- 文案: 文書サイトの型（rulebook・recipe・sample・template）と標準・ガイドのページの冒頭に、文書の status（ready・draft・deprecated）と、その意味の説明（ドキュメントメタ情報標準の「status の意味」）へのリンクを表示するようにした。

オーケストレーターの確かめ（2026-12-20）: ブランチで文書サイトのビルドが成功した（dead link 0 件）。生成した HTML で、rulebook（ifx-file: ready、pm-change-request-log: deprecated）・sample（pm-risk-register: deprecated、YAML の ifx-file-sample の表示のページ: draft）・template と recipe（dmd: draft）・ガイド（kata-guide: ready）に状態の表示があり、ドキュメントメタ情報標準へのリンクが付くこと、status の無いトップページには何も出ないことを確かめた。cli の develop へ --no-ff で取り込んだ。

## 6. 関連ドキュメント

- [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]]: status の意味の正本（「status の意味」の節）。
