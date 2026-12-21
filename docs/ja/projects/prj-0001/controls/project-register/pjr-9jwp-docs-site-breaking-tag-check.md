---
specdojo:
  id: prj-0001:pjr-9jwp-docs-site-breaking-tag-check
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-21T13:26:48Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T21:00:37Z"
  conclusion: 文書サイトの組み立てを止める HTML のタグを、MD063 として lint で見つけられるようにした。
  derived_from:
    - PJR-R9DV
---

# PJR-9JWP 地の文のタグの形が文書サイトの組み立てを止めるのに、commit の前に見つからない

## 1. 課題内容

個票の地の文の山括弧の語が閉じていない HTML タグと読まれ、projects.specdojo.org の組み立てが 12/20 から止まっていた。lint では見つからない

## 2. 入力

- 観測: 2026-12-20〜21 の Publish project documents site（run 50623806377・50684676243・50685598702・50721945765）が、PJR-2SHA の個票の `<repo>:` で「Element is missing end tag」となり失敗した。PJR-ANGJ にも同じ形があった。どちらもオーケストレーターの確かめの記録で、commit の検査は通っていた
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 影響範囲

| 観点         | 影響                                                                  |
| ------------ | --------------------------------------------------------------------- |
| スコープ     | docs-lint の規則、配布する pre-commit の入口、`result` の書く前の検査 |
| スケジュール | 影響なし。効くのは次のリリースを導入した後                            |
| コスト       | commit の待ちが約 30 ms 増える                                        |
| 品質         | 文書サイトの組み立てを止める書き方を commit の前に止める              |
| 関係者       | docs-lint を導入し、配布の pre-commit を使う利用者                    |

## 4. 対応方針

| 項目     | 内容                                                             |
| -------- | ---------------------------------------------------------------- |
| 原因     | 入力のとおり                                                     |
| 対応策   | 完了条件の範囲で executor が案を比べて決め、理由を対応結果に書く |
| 依存事項 | なし                                                             |
| 完了条件 | 下の一覧                                                         |

完了条件:

- 文書サイトの組み立てを止める書き方（地の文の `<repo>` のような、閉じていないタグと読まれる形）を、commit の前に見つける。見つけたファイル・行と、コードで囲む直し方を示す。
- 判定は、文書サイトと同じ読み方（Markdown を HTML にして Vue のテンプレートとして読む）か、それと食い違わない規則で行う。インラインコード・コードブロック・HTML のコメント・自動リンク（`<https://...>`）・正しく閉じた HTML は通す。
- 置き場は、いまの docs-lint・`lint:md` の仕組みの中から選び、理由を対応結果に書く。登録簿の個票の commit と、利用者のリポジトリでも効く。変わったファイルだけを調べるときに、commit の待ちを目立って増やさない（増えた時間を対応結果に書く）。
- prj-0001 の文書（`docs/ja/projects/prj-0001/controls` など、文書サイトに載るもの）と cli の `docs/` を全件流し、誤って止めるものが無いことを確かめる。件数を対応結果に書く。
- 参考: オーケストレーターが使った確かめ方は、`markdown-it`（`html: true`）で HTML にし、コードを `v-pre` で囲んで `@vue/compiler-dom` の `parse` に渡すもの。1,864 ファイルを約 6 秒で読み、止まる 2 件を見つけた。
- `package.json`・`lefthook.yml`・workflow など保護された設定の変更が要るときは変えず、案を対応結果と報告の `handoff` に書く。
- テストで、止める形と通す形の境目を確かめる。関係する説明の文書を直す。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 5. 対応結果

### 5.1. 解決内容

- docs-lint に markdownlint の独自の規則 `MD063`（`no-unbalanced-html-tags`）を足した。ファイル・行・該当のタグと、コードの書式で囲む直し方を示す。
- 判定は、VitePress が使う HTML の切り出し方で Markdown を読み直し、Vue と同じ数え方でタグの開始と閉じをそろえて見る。
- 配布する pre-commit の雛形（`cli:templates/lefthook/tools/specdojo-pre-commit.mjs`）は、`@specdojo/docs-lint` があれば `specdojo-docs-lint markdownlint` を使う。無ければ今までどおり `markdownlint-cli` を直接使う。
- `result` の書く前の検査も、導入した `@specdojo/docs-lint` の独自の規則を読む。hook と同じ規則で、書く前に見つけるため。
- docs-lint の README、文書編集ガイド、コマンドリファレンス、exec 運用ガイドを直した。

### 5.2. 置き場の理由

- 既にある remark の規則（`no-unescaped-angle-placeholder`）は `lint:fm` で動き、commit の hook からは呼ばれない。実在する HTML の名前は、閉じていなくても通す。
- markdownlint の規則なら、`lint:md`・`lint:md:changed`・cli の hook に、保護された設定を変えずに入る。
- `@vue/compiler-dom` を呼ぶ案は、docs-lint の `package.json` に依存を足す必要があるため採らなかった。代わりに、テストで同じ例を本物の VitePress と Vue にも渡し、判定が一致することを確かめる。

### 5.3. 確認結果

- 全件: prj-0001 のリポジトリの `docs/` 9,176 件（うち実行記録の配下 6,968 件）と cli の `docs/` 666 件で、誤って止めるものは 0 件。本物の VitePress と Vue の結果とすべて一致した。
- 修正前の PJR-2SHA（98 行目）と PJR-ANGJ（81 行目）の個票を、どちらも `MD063` で見つけた。
- 時間（5 回の中央値。`markdownlint-cli` の直接実行 → 新しい入口）: 1 件 116 → 145 ms、20 件 145 → 178 ms、200 件 462 → 612 ms。
- `{{ }}` の中身と、属性の誤りは対象にしていない。

### 5.4. 申し送り

- このリポジトリで効くのは、新しい `specdojo` と `@specdojo/docs-lint` をリリースして導入し、`tools/specdojo-pre-commit.mjs` を配布物から更新した後になる。このファイルは配布の写しなので、ここでは直していない。
- リリースでは `cli:packages/docs-lint/package.json` の版を上げる（保護された設定のため変えていない）。
- `@specdojo/docs-lint` を入れていない利用者の hook では、`MD063` は動かない。
- 新しい hook では、`lint:md` だけにあった `MD061` と `MD062` も commit の時に効く。

CHANGELOG に書く事項:

- docs-lint に `MD063`（`no-unbalanced-html-tags`）を足し、文書サイトの組み立てを止める HTML のタグを `lint:md` で見つける。
- 配布する pre-commit は、`@specdojo/docs-lint` があれば独自の規則（`MD061`・`MD062`・`MD063`）も流す。効かせるには `tools/specdojo-pre-commit.mjs` を更新する。

## 6. 関連ドキュメント

- [[prj-0001:pjr-r9dv-after-0-19-1-followup|PJR-R9DV]]
- [[prj-0001:pjr-zpt3-lint-docs-site-breaking-markdown|PJR-ZPT3（MD062 の追加）]]
- [[specdojo:docs-editing-guide|文書編集ガイド]]
