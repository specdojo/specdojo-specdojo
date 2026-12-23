---
specdojo:
  id: prj-0001:xer-pjr-d78f-20261223t180350z-3b395ea1
  type: exec-result
  task_id: PJR-D78F
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-D78F/20261223T180350Z-3b395ea1/plan.md
  started_at: "2026-12-23T18:04:35.819Z"
  completed_at: "2026-12-23T19:13:56.412Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 英訳のレビューの個票から原文の側の論点を集め、直した 71 件・直さない 22 件・indie の判断が要る 21 件に仕分けた。直したものは cli の docs/ja/specdojo と docs/en/specdojo の両方を直し、日本語版を変えた文書のうち `translated_from` を持つ 85 件の英語版で `source_hash` と `date` を更新した。個票 PJR-D78F の作業内容・対応結果・関連ドキュメントを記入した。翻訳の構造検査と古さの検査は executor では流せず、オーケストレーターに任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/exec-templates/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/guides/`: 13 件（変更 13 件）
- `cli:docs/en/specdojo/philosophy/`: 1 件（変更 1 件）
- `cli:docs/en/specdojo/recipes/`: 5 件（変更 5 件）
- `cli:docs/en/specdojo/references/`: 10 件（変更 10 件）
- `cli:docs/en/specdojo/rulebooks/`: 25 件（変更 25 件）
- `cli:docs/en/specdojo/samples/`: 28 件（変更 28 件）
- `cli:docs/en/specdojo/standards/`: 3 件（変更 3 件）
- `cli:docs/en/specdojo/templates/`: 2 件（変更 2 件）
- `cli:docs/ja/specdojo/exec-templates/`: 6 件（変更 6 件）
- `cli:docs/ja/specdojo/guides/`: 13 件（変更 13 件）
- `cli:docs/ja/specdojo/philosophy/`: 1 件（変更 1 件）
- `cli:docs/ja/specdojo/recipes/`: 5 件（変更 5 件）
- `cli:docs/ja/specdojo/references/`: 10 件（変更 10 件）
- `cli:docs/ja/specdojo/rulebooks/`: 25 件（変更 25 件）
- `cli:docs/ja/specdojo/samples/`: 28 件（変更 28 件）
- `cli:docs/ja/specdojo/standards/`: 3 件（変更 3 件）
- `cli:docs/ja/specdojo/templates/`: 5 件（変更 5 件）

## 3. 申し送り

- 統合の前に、個票の対応結果の一覧と差分を indie に見せる（個票の入力の条件）。
- cli を作業ディレクトリにして、翻訳の構造検査（`node packages/docs-lint/bin/specdojo-docs-lint.js translation-structure 'docs/en/specdojo/**/*.md'`）と `specdojo index stale-translations` を流す。executor では前者に承認が要り、後者は cli を作業ディレクトリにできないため流せなかった。日英の見出し・表・コードブロック・wikilink の行数は grep で突き合わせ、直した文書に差がないことを確かめた。
- project の側から cli の vitest を起動すると、`translation-structure.test.ts` の 2 件と docs のテストの一部が失敗する。確認した範囲では cli の相対パスを解決できないことが原因で、`translation-staleness.test.ts` は通った。cli で流す親の test:unit・test:docs の結果で確かめる。
- indie の判断が要る 21 件（J1〜J21）は、個票の「indie の判断が要るもの」に選択肢とお勧めを書いた。例: ACD-D05 と品質計画・pm-plan の食い違い、cdt-sample と gl-sample の「取扱区分」、maintenance の再評価を誰が確かめるか。
- 英語で書く場合の決まりは、文書の言語（`kata_locale`・`output_locale`）で読み替える共通の決まりを 1 か所に置く案 A をお勧めとして、個票に 1 つにまとめた。
- CHANGELOG に書く事項: 型の文書とガイドの章名・参照先・表記の誤りを日英で直したこと、exec 設定・登録簿・Routine・Job の run ID の説明を実装に合わせたこと、`prj-charter-template` の常設の「認可条件」の行をなくしたこと。用語集の案は「対象者」の語義の追加で、翻訳標準の案はない。
- 範囲の外: quick-start-guide の英語版は `source_hash` が今の原文と違い、見出し・表などの行数も 2 行少ない。この作業では触っていない。英語版だけの食い違い（RZVS の trc の訳語、YQZP の opr の章名の訳、SJ4Y の表示名）も直していない。
- 消せなかった一時ファイル: project の作業ディレクトリの `tmp/d78f/t.mjs`（commit の対象外）。削除のコマンドに承認が要った。
- 適用外の検証: `npm run validate:history-links`（project の package.json にこの script がない。個票は wikilink だけで書いた）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-D78F` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-D78F` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-D78F` | merged    | not applicable | `f7310db46b89f5a95e4b90170249416eecd2fcad` | 2026-12-23T19:14:24.978Z |
| `prj-0001:PJR-D78F` | `vscode`   | `develop`              | `exec/prj-0001-PJR-D78F` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T19:14:24.978Z |

<!-- markdownlint-enable MD013 -->
