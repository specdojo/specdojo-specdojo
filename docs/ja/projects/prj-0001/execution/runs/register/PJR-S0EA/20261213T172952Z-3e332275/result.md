---
specdojo:
  id: prj-0001:xer-pjr-s0ea-20261213t172952z-3e332275
  type: exec-result
  task_id: PJR-S0EA
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-S0EA/20261213T172952Z-3e332275/plan.md
  started_at: "2026-12-13T17:29:59.211Z"
  completed_at: "2026-12-13T17:33:30.537Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- cbt-test-code の rulebook・sample・recipe・template を grade の finding とレビューの指摘に沿って直し、個票の作業内容と対応結果を更新した。4 文書の prettier と markdownlint は指摘 0 件。字数は計測できず見積もりのみ。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/cbt-test-code-recipe.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cbt-test-code-sample.md`: 変更
- `cli:docs/ja/specdojo/templates/cbt-test-code-template.md`: 変更

## 3. 申し送り

- 型の grade の再実行は run の後にオーケストレーターが行う。rulebook・sample の字数（frontmatter と表の区切り行を除き空白を除く、5,000 字以内）は sandbox で計測できず見積もり（rulebook 約 4,700 字、sample 約 2,600 字）。grade の `size_metrics` で確認すること。
- sample の `npm run check:test-placement`（`scripts/check-test-placement.ts`）と `tests/smoke/` はサンプル用に置いた仮の値。
- rulebook の it.skip の例は、ifx-cmd-sample に終了コード 3 の定義がなかったため終了コード 1（`permanent_failure`）に直した。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-S0EA` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-S0EA` | `cli`      | `develop`          | `exec/prj-0001-PJR-S0EA` | merged    | not applicable | `1af435b26a77eb2df21b3726db5e359a0d042e16` | 2026-12-13T17:40:34.815Z |
| `prj-0001:PJR-S0EA` | `vscode`   | `develop`          | `exec/prj-0001-PJR-S0EA` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T17:40:34.815Z |

<!-- markdownlint-enable MD013 -->
