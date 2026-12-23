---
specdojo:
  id: prj-0001:xer-pjr-vbkc-20261223t193827z-6da30853
  type: exec-result
  task_id: PJR-VBKC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VBKC/20261223T193827Z-6da30853/plan.md
  started_at: "2026-12-23T19:38:39.378Z"
  completed_at: "2026-12-23T19:46:45.753Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- 26 件を原文と照合し、英語版 6 件（新しい 7 件のうち 5 件と command-reference-setup.md）を直した。意味の誤り 12 か所は原文・直す前・直した訳を個票の対応結果の表に書き、原文の側の気づき 2 件は直さずに一覧に書いた。残り 20 件は直す所が無かった。日本語の原文・用語集・翻訳標準・CHANGELOG.md・保護された設定は変えていない。

## 2. 変更ファイル

- `cli:docs/en/specdojo/exec-templates/xep-cross-deliverable-check-template.md`: 変更
- `cli:docs/en/specdojo/guides/document-set-guide.md`: 変更
- `cli:docs/en/specdojo/recipes/prj-fact-ledger-recipe.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/en/specdojo/rulebooks/prj-fact-ledger-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md`: 変更

## 3. 申し送り

- cli の worktree では `git` のコマンドが許可されず流せなかった。19 件の「今回の取り込みで変わった所」は、0.19.2 の package の原文（`node_modules/specdojo/docs/ja/`）と今の原文の差分で洗い出した。取り込みの commit の差分とは突き合わせていないので、必要ならオーケストレーターが差分の範囲を確かめる。
- `cli:docs/en/specdojo/references/approach-reference.md` の「対応テンプレート」のリンクは、全行が日本語版の雛形（`docs/ja/specdojo/exec-templates/`）を指している。英語版の雛形は全件あるが、既存の行と同じ扱いなので今回は変えていない。英語版へ向けるかは別に決める。
- 原文の側の気づき（直していない）: `cli:docs/ja/specdojo/exec-templates/xep-cross-deliverable-check-template.md` の「確かめることは前の表の名前にする」は、前に表が 2 つあり、どちらを指すかが文だけでは決まらない。英語版は「確かめること」の表と明示した。
- 原文の側の気づき（直していない）: `cli:docs/ja/specdojo/samples/kinuya-accounting-prj-fact-ledger-sample.md` の F-08「売上は現金だけで、つけ（後払い）も現金で受け取る」は、F-12 の「現金売上・つけ売上」と並べると「売上は現金だけ」が受け取りの手段を指すと読み取りにくい。
- CHANGELOG に書く事項は無い（訳の言い回しの直しだけ）。
- cli 側の markdownlint・frontmatter の lint・訳の構造の検査（`test:docs`）・単体テストは executor では流していない。親の検証で確かめる。
- 一時ファイルは作っていない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-VBKC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-VBKC` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-VBKC` | merged    | not applicable | `864207821fa16b9ec2380a2b26244ef4eb4773bf` | 2026-12-23T19:47:26.014Z |
| `prj-0001:PJR-VBKC` | `vscode`   | `develop`              | `exec/prj-0001-PJR-VBKC` | unchanged | not applicable | not applicable (no changes)                | 2026-12-23T19:47:26.014Z |

<!-- markdownlint-enable MD013 -->
