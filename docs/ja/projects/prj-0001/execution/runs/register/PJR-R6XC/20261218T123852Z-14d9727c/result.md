---
specdojo:
  id: prj-0001:xer-pjr-r6xc-20261218t123852z-14d9727c
  type: exec-result
  task_id: PJR-R6XC
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-R6XC/20261218T123852Z-14d9727c/plan.md
  started_at: "2026-12-18T12:39:01.193Z"
  completed_at: "2026-12-18T12:46:11.078Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:test-docs"
---

# Edit Result

## 1. 実施内容

- 全体概要ガイドほか 5 文書から SpecDojo Unit という言い方をなくし、プロジェクトリポジトリ（`&lt;app&gt;-specdojo`）でプロジェクトドキュメントと型をまとめて管理する表現に改めた（3 回目の実行）。
- ID が一意である範囲は `specdojo index build` の実装（`collectDocIndex`・`collectRepoDocIndexes`・`resolveDocIdPath`）と突き合わせ、意味を変えずに書き直した。
- 個票の作業内容と対応結果を更新した。作業内容 4（文面を indie が確かめる）は人の確認のため `open` のまま。
- runner の `npm run test:docs`（cli）が失敗した。`tests/src/exec/run-records.test.ts:90` で、`docs/ja/specdojo/guides/` のガイドから `execution/` の ```text ブロックが見つからず`expect(block).toBeDefined()` が落ちた。外した章に置かれていたブロックが原因とみられるが、evidence だけでは断定できない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/docs-structure-guide.md`: Unit という言い方をプロジェクトリポジトリの表現に改め、表を整形した。
- `cli:docs/ja/specdojo/guides/schedule-design-guide.md`: 全体概要ガイドから外した内容分類軸と実行管理軸の説明を受け入れた。
- `cli:docs/ja/specdojo/guides/specdojo-overview-guide.md`: SpecDojo Unit の記述を、プロジェクトリポジトリでプロジェクトドキュメントと型をまとめて管理する表現に置き換えた。構成図の「要求」の枠を左から右にした。「成果物カタログ・Schedule・実行管理の関係」の章を外して案内の段落を置き、その章へのリンクを張り替えた。
- `cli:docs/ja/specdojo/references/directory-layout-reference.md`: Unit の言い方をプロジェクトリポジトリ中心の表現に直した。
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: Unit の言い方をプロジェクトリポジトリの表現に直した。
- `cli:docs/ja/specdojo/standards/id-and-file-naming-standard.md`: 横断の識別の表記 `&lt;unit-id&gt;/&lt;document-id&gt;` を、実装の修飾（ID 自身の `&lt;project-id&gt;:`・`&lt;authority&gt;:` と、参照の `&lt;repo&gt;:&lt;id&gt;`）に置き換えた。例は、別リポジトリ構成の 3 つの `docs/` ルートに替えた。

## 3. 申し送り

- runner の `npm run test:docs`（cli）が失敗している。`tests/src/exec/run-records.test.ts:90` の `block` が undefined だった。外した章に置かれていた `execution/` の ```text ブロックが原因の可能性がある。人または親 runner が確認して直す必要がある。
- 3回目で直した箇所の一覧、ID の一意性と実装の突き合わせ、外した章の内容の行き先は、個票の対応結果「3 回目の実行で直したこと」に記録した。
- 判断: ID 標準の横断の識別の表記 `&lt;unit-id&gt;/&lt;document-id&gt;` を、実装の修飾（ID 自身の `&lt;project-id&gt;:`・`&lt;authority&gt;:` と、参照の `&lt;repo&gt;:&lt;id&gt;`）に置き換えた。「ルートを表す名前と ID を組み合わせ、通常の文書内では ID に含めない」という決まりの意味は保ったと判断した。表記も決まりの一部とみなすなら indie の確認で戻す。
- 判断: ID 標準の例をモノレポの入れ子の `docs/` から、別リポジトリ構成の 3 つの `docs/` ルートに替えた。`collectRepoDocIndexes` は宣言したリポジトリ直下の `docs/` だけを集めるため。
- 移し先が必要だったのは内容分類軸と実行管理軸だけで、plan・result・実行記録の置き場ほかはすべて plan/result ライフサイクルガイドなどに既にあった。外した章へのリンクは全体概要ガイドの 1 か所だけで、張り替えた。
- 作業内容 4（文面を indie が確かめる）は人の確認のため open のまま。
- 対象外に Unit の言い方が残る: Quick Start ガイドとユースケース別ガイドの「Detached Unit」、`sf-rulebook`、`sysd-critical-flows`、`cli:src/docs/doc-index.ts` のコメント。言い換えるなら別の項目で扱う。
- 英語版（`docs/en/`）は変えておらず、日本語版と食い違う。
- `npm run validate:history-links` はプロジェクトリポジトリに script がなく、`npx specdojo-docs-lint history-links` の実行も sandbox で許可されなかった。個票に Markdown リンクと素の URL がないことは grep で確かめた。親 runner または人が実行して確かめる。
- 適用外の検証: `npm run validate:history-links`（変更した履歴ファイル（個票）はプロジェクトリポジトリにあり、そこの package.json に validate:history-links の script がない。cli リポジトリには script があるが、cli で履歴ファイルは変えていない）

## 4. 進め方

個票の完了条件に沿い、全体概要ガイドの古い Unit 記述と基本的な流れを今の仕組みに合わせた。philosophy の 2 文書と実装を突き合わせ、関連 5 文書を同じ表現にそろえた。markdownlint と prettier は変更ファイルで通り、runner の lint 系と `validate:schema` も通った。ただし `test:docs` は失敗している。
