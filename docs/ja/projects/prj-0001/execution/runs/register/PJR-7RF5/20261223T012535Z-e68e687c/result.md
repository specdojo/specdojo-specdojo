---
specdojo:
  id: prj-0001:xer-pjr-7rf5-20261223t012535z-e68e687c
  type: exec-result
  task_id: PJR-7RF5
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-7RF5/20261223T012535Z-e68e687c/plan.md
  started_at: "2026-12-23T01:25:46.120Z"
  completed_at: "2026-12-23T01:38:21.043Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 7 組の 17 件を原文と 1 文ずつ照合し、英語だけで通読して 14 件に計 40 か所の直しを入れた（意味・強さ・範囲・主体・足しすぎ・章の名前 14、読みやすさ 26）。3 件は直しなし。対比の表・直さなかった判断・決まりの案・原文の側の一覧を個票の対応結果に記載した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/cnd-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdr-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cdsd-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/clis-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cnd-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cop-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/cdr-sample.md`: 変更
- `cli:docs/en/specdojo/samples/cdsd-sample.md`: 変更
- `cli:docs/en/specdojo/samples/clis-sample.md`: 変更
- `cli:docs/en/specdojo/samples/cnd-sample.md`: 変更
- `cli:docs/en/specdojo/samples/cop-index-sample.md`: 変更
- `cli:docs/en/specdojo/samples/cop-sample.md`: 変更
- `cli:docs/en/specdojo/templates/cdfd-uc-template.md`: 変更
- `cli:docs/en/specdojo/templates/cdr-template.md`: 変更

## 3. 申し送り

- Markdown lint と構造の検査（`cli:tests/docs/specdojo/translations.test.ts`、`translation-structure`）は executor からは流していない。親の検証の `cli:lint-md-changed` と `cli:test-docs` に任せる。用語の警告の一覧は orchestrator が流して見る。個票の作業内容 5 行目はこの理由で `open` のまま残した。
- 日本語が残るのは 2 か所で、どちらも値として残した: `cli:docs/en/specdojo/samples/cdr-sample.md` の `顧客台帳.つけ上限`（英語の説明つき）と、`cli:docs/en/specdojo/rulebooks/clis-rulebook.md` のリンク `specdojo:command-reference-exec#_1-実行する` のアンカー。後者は `command-reference-exec` の英語版を足す時に英語の見出しのアンカーへ直す。
- 章の名前の食い違いを 1 件直した: `cli:docs/en/specdojo/templates/cdfd-uc-template.md` の “Choosing how to draw” を、英語版の `cdfd-uc-rulebook` の見出し “Choosing the drawing style” に合わせた（2 か所）。訳した組が違う型の間で起きるので、ほかの組でも同じ確認が要る。
- 決まりの案（翻訳標準・用語集は変えていない）: (1) 修飾語と並びが重なる句のかかり先を確かめる 1 行を翻訳標準の「強さと言い回し」に足す（4 件にあった）。(2) 完成例の用語集 `gl-sample.yaml` に「店の連絡用グループチャット」を足す（`cop-sample`・`cop-index-sample` で「店内の連絡用」と訳され、店外への連絡の記述と矛盾した）。(3) 引用符の中の章の名前が同じ型の rulebook・template・sample の見出しに無いことを、構造の検査の warning にする。(4) 「〜不能」「〜不可」を impossible の直訳にしないことを「よく使う言い回し」に足す（`clis-rulebook`・`cnd-sample`）。詳細は個票の「翻訳標準・用語集に足す決まりの案」。
- 原文の側の食い違い 7 件（直していない）を個票の「原文の側の誤り・食い違い」に書いた。主なもの: `cdsd-rulebook` と `cnd-mermaid-rulebook` に日本語の成果物を前提にした規則がある、`cop-rulebook` の frontmatter に `recipe`・`template` の宣言が無い、`cop-rulebook` と `cop-index-rulebook` で同じ章の見出しの区切りが違う、`cnd-rulebook` の見出し「検証・承認前の確認」が 2 通りに読める。
- 一時ファイルは作っていない。
- 適用外の検証: `npm run validate:history-links`（実行すると Missing script: "validate:history-links" になり、このリポジトリには script が定義されていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-7RF5` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-7RF5` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-7RF5` | merged    | not applicable | `0dd08c271b58fdf41b9fffee451a1a5825935a47` | 2026-12-23T01:39:02.968Z |
| `prj-0001:PJR-7RF5` | `vscode`   | `develop`              | `exec/prj-0001-PJR-7RF5` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T01:39:02.968Z |

<!-- markdownlint-enable MD013 -->
