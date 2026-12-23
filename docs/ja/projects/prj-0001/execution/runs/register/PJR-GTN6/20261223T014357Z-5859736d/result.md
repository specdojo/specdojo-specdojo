---
specdojo:
  id: prj-0001:xer-pjr-gtn6-20261223t014357z-5859736d
  type: exec-result
  task_id: PJR-GTN6
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GTN6/20261223T014357Z-5859736d/plan.md
  started_at: "2026-12-23T01:44:08.287Z"
  completed_at: "2026-12-23T01:54:49.216Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 第 9 組の英語版 14 件を原文と 1 文ずつ照合し、英語だけでも通読して 13 件を直した（mm-sample は変更なし）。意味・範囲・訳語の直しの対比、決まりの案、原文の側の論点を個票の対応結果に書いた。構造の検査は sandbox で流せず、親の検証に任せる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/recipes/mip-index-recipe.md`: 変更
- `cli:docs/en/specdojo/rulebooks/imp-business-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/imp-data-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/imp-interface-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/imp-operations-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/mip-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/mm-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/imp-business-sample.md`: 変更
- `cli:docs/en/specdojo/samples/imp-data-sample.md`: 変更
- `cli:docs/en/specdojo/samples/imp-interface-sample.md`: 変更
- `cli:docs/en/specdojo/samples/imp-operations-sample.md`: 変更
- `cli:docs/en/specdojo/samples/mip-index-sample.md`: 変更
- `cli:docs/en/specdojo/templates/mip-index-template.md`: 変更

## 3. 申し送り

- 構造の検査（`specdojo-docs-lint translation-structure`）は executor の sandbox で許可されず流していない。親の検証の `cli:test-docs` で確かめる。変えたのは見出しの文字列 1 件と本文・表のセルの文字列だけで、見出しの数、表の行数と列数、コードブロック、リンク、行数は変えていない。
- cli の英語版 14 件の markdownlint は親の検証 `cli:lint-md-changed` と重なるため流していない。Prettier は project 側の `npx prettier --write` で 14 件に流した（project と cli の指定はどちらも `^3.10.1`）。
- 用語の警告の一覧は orchestrator が流して確かめる。判断の材料: 「締め処理の帳票」「日次締め帳票」の closing report、移行計画の「完了条件」の completion condition、作成レシピの見出し「レビュー観点」の Viewpoints、議事録の「担当者」の Person in charge は、理由を個票の対応結果に書いたうえで残した。
- 翻訳標準・用語集に足す決まりの案（標準と用語集は変えていない）: (1) 一件の個票を指す「決定記録」は decision record とし decision ticket を使わない。(2) 「案件」は case と訳し project にしない（用語集に語が無い）。(3) 列名の「補足」は備考の別名として Notes と訳す。(4) 「引き継ぐ」は hand off、「引き渡す」は hand over と訳し分ける。(5) 「委譲先の文書」は the document delegated to のように任せる先だと分かる形にする。(6) 移行・変更の対象を指す「範囲」は scope とする。
- 範囲の外に decision ticket が残る: `cli:docs/en/specdojo/guides/register-operation-guide.md`（2 か所）、`cli:docs/en/specdojo/rulebooks/cop-rulebook.md`、`cli:docs/en/specdojo/samples/cop-sample.md`。原文が「決定記録」か「決定の個票」かを確かめて直すかを決める必要がある。本タスクでは変えていない。
- 原文の側の誤り・食い違い（直していない）: `imp-data-rulebook.md` 位置づけの「反映先」の並びがそろっていない。同じ文書の影響分析サマリの「中」が「不整合が必要」と読める。`imp-operations-rulebook.md` の対応方針の必須の列に「完了条件」が無いが、完成例の表には列がある。`mip-index-template.md` と `mip-index-sample.md` で、体制・役割の表の列、カットオーバーの表の最後の列名、ハイパーケアの表の項目名、`mtp-index` の名前（移行テスト計画と移行リハーサル計画）が違う。
- 英語版の無い参照先は `ifx-index-sample`・`ifx-msg-sample`・`ifx-cmd-sample`（YAML の完成例）の 3 件で、wikilink の表示名は英訳が入った時に照合し直す。
- CHANGELOG の文案は完了条件のとおり書いていない。一時ファイルは作っていない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script が無い（実行すると Missing script になる））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GTN6` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-GTN6` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-GTN6` | merged    | not applicable | `e67c785ff25260d808558b40166767040b4d3319` | 2026-12-23T01:55:27.657Z |
| `prj-0001:PJR-GTN6` | `vscode`   | `develop`              | `exec/prj-0001-PJR-GTN6` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T01:55:27.657Z |

<!-- markdownlint-enable MD013 -->
