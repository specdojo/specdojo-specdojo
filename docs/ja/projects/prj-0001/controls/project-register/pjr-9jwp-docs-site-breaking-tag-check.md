---
specdojo:
  id: prj-0001:pjr-9jwp-docs-site-breaking-tag-check
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-21T13:26:48Z"
  due_on: "2026-12-26"
  block_reason: "executor reported incomplete: docs-lint に MD063（no-unbalanced-html-tags）を追加し、配布する pre-commit の雛形、result の書く前の検査、テスト、説明の文書、個票を更新した。docs/ の全 9,842 件で誤検出は 0 件、修正前の PJR-2SHA と PJR-ANGJ は検出した。executor の権限で…"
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

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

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

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
