---
specdojo:
  id: prj-0001:xer-pjr-b5sk-20261223t011650z-70dce1de
  type: exec-result
  task_id: PJR-B5SK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-B5SK/20261223T011650Z-70dce1de/plan.md
  started_at: "2026-12-23T01:18:22.943Z"
  completed_at: "2026-12-23T01:30:50.289Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 第 8 組の 15 件を英訳し、個票の作業内容と対応結果を更新した。整形と、grep による見出し・表・wikilink の数の照合は通った。構造の検査の合否は親の cli:test-docs で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/dmd-recipe.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cpd-mermaid-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/cxd-mermaid-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/dct-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/dmd-index-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/dmd-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/dss-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/gl-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/ifx-api-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/ifx-cmd-rulebook.md`: 追加
- `cli:docs/en/specdojo/rulebooks/ifx-msg-rulebook.md`: 追加
- `cli:docs/en/specdojo/samples/dmd-index-sample.md`: 追加
- `cli:docs/en/specdojo/samples/dmd-sample.md`: 追加
- `cli:docs/en/specdojo/samples/dss-sample.md`: 追加
- `cli:docs/en/specdojo/templates/dmd-template.md`: 追加

## 3. 申し送り

- 構造の検査 `translations.test.ts` は、project の作業ディレクトリから流すと用語集の相対パスを解決できず失敗し、訳の合否は出ていない。親の `cli:test-docs` の結果で確かめる。用語の警告の一覧は orchestrator が流して見る。
- 残した日本語は 2 ファイルだけである。`gl-rulebook.md` の記述例 3 行（`locale: ja` の用語集に書く値の例）と、`ifx-cmd-rulebook.md` の `コマンド`（`interfaces[].kind` に書く値）で、どちらも英語の説明を添えた。
- 用語集に無い語と訳は個票の対応結果の表にまとめた。主なものは、件数照合 = count comparison、重要値照合 = key value comparison、許容差 = tolerance、洗い替え = full replacement、判定計画 = assessment plan、部品 = component、基準版 = baseline version。繰り返し使う語は用語集への追加を検討する。
- 英語版がまだ無い参照先の章は次のとおり。参照先を訳すときに同じ文字列にそろえる。`mip-index-rulebook` の “Migrations that do not create downstream deliverables”、`command-reference-deliverables` の “catalog / deliverable” と “trace”、`dct-index` の “Common rules”。
- `dmd-rulebook.md` と `dmd-index-rulebook.md` は原文の H1 が同じ「データ移行設計 作成ルール」のため、英語版の H1 も同じになった。区別するなら原文を先に直す。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-B5SK` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-B5SK` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-B5SK` | merged    | not applicable | `3bd7ccae768eca1865af2d79049c594696dc6925` | 2026-12-23T01:31:32.347Z |
| `prj-0001:PJR-B5SK` | `vscode`   | `develop`              | `exec/prj-0001-PJR-B5SK` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T01:31:32.347Z |

<!-- markdownlint-enable MD013 -->
