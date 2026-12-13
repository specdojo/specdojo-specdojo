---
specdojo:
  id: prj-0001:xer-pjr-6m34-20261213t125043z-97a3ce2d
  type: exec-result
  task_id: PJR-6M34
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-6M34/20261213T125043Z-97a3ce2d/plan.md
  started_at: "2026-12-13T12:50:50.961Z"
  completed_at: "2026-12-13T12:59:47.579Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- cli に cbt-test-code-rulebook（specdojo:cbt-test-code-rulebook、draft、4,163 字）を作り、pm-review-viewpoints.yaml の `confirmed_default` 2 か所に足し、個票の作業内容・対応結果・関連ドキュメントを更新した。親の検証と型の grade は run 後に親の runner とオーケストレーターが行う。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/defaults/pm-review-viewpoints.yaml`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-test-code-rulebook.md`: 追加

## 3. 申し送り

- 型の grade は run の後にオーケストレーターが流す（executor は行わない）。sample（specdojo:cbt-test-code-sample）・recipe・template は後の schedule（PJR-1D7Y）で作る。
- `_ASSUMPTION_:` 成果物の型の範囲を、cbt-smoke と同じくすべての段のテストコードに共通の書き方とした（smoke に固有の環境とデータは cbt-smoke に従う）。段ごとに型を分けたい場合は sample の段の前に見直す。
- 大きさは grade の数え方（frontmatter と表の区切り行を除き、空白を除く）で 4,163 字。
- 今の工程別の型から引き継いだ内容と、引き継がなかった内容とその理由は、個票の対応結果に書いた。
- `docs/**/generated/` は git 管理外。`pm-review-viewpoints` の表示のページが古いまま lint で問題になるときは yaml-pages を作り直す。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links スクリプトが定義されていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-6M34` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-6M34` | `cli`      | `feature/kata`     | `exec/prj-0001-PJR-6M34` | merged    | not applicable | `f4be94150bed75ffde0635abcb7974de5c72480b` | 2026-12-13T13:00:25.857Z |
| `prj-0001:PJR-6M34` | `vscode`   | `develop`          | `exec/prj-0001-PJR-6M34` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T13:00:25.857Z |

<!-- markdownlint-enable MD013 -->
