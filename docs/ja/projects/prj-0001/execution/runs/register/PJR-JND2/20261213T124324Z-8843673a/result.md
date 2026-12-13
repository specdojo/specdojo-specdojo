---
specdojo:
  id: prj-0001:xer-pjr-jnd2-20261213t124324z-8843673a
  type: exec-result
  task_id: PJR-JND2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-JND2/20261213T124324Z-8843673a/plan.md
  started_at: "2026-12-13T12:43:32.715Z"
  completed_at: "2026-12-13T12:48:35.096Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- cli に specdojo:cbt-smoke-rulebook（status: draft、sample は specdojo:cbt-smoke-sample、recipe・template は undecided）を新規作成し、pm-review-viewpoints.yaml の `confirmed_default` 2 か所に登録した。個票の作業内容・対応結果（引き継いだ内容／引き継がなかった内容と理由）・関連ドキュメントを記入した。型の grade はオーケストレーターの担当として open のまま残した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/defaults/pm-review-viewpoints.yaml`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-smoke-rulebook.md`: 追加

## 3. 申し送り

- 型の grade は run の後にオーケストレーターが流す（個票の作業内容 No.5 は open）。sample（specdojo:cbt-smoke-sample）・recipe・template は PJR-1D7Y の schedule で作る。
- cli の docs/ja/specdojo/defaults/generated/pm-review-viewpoints.md は git 管理外の生成物のため直していない。表示を合わせるには yaml-pages を作り直す。
- project の `node_modules/specdojo` には cbt の型がまだ無いため、個票では cbt の rulebook をリンクではなくバッククォートで参照した。cli の版を取り込んだ後に wikilink へ直せる。
- rulebook の字数は、空白・frontmatter・表の区切り行を除いて約 3,300 字（上限 5,000 字。tr と wc で数えた概算）。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links スクリプトが無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-JND2` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-JND2` | `cli`      | `feature/kata`     | `exec/prj-0001-PJR-JND2` | merged    | not applicable | `d1686160f3627cebf725b68dd0caccb3453a5e8a` | 2026-12-13T12:49:10.763Z |
| `prj-0001:PJR-JND2` | `vscode`   | `develop`          | `exec/prj-0001-PJR-JND2` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T12:49:10.763Z |

<!-- markdownlint-enable MD013 -->
