---
specdojo:
  id: prj-0001:xer-pjr-c10q-20261213t122725z-c16e4c1b
  type: exec-result
  task_id: PJR-C10Q
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-C10Q/20261213T122725Z-c16e4c1b/plan.md
  started_at: "2026-12-13T12:33:43.858Z"
  completed_at: "2026-12-13T12:41:12.149Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- cli に specdojo:cbt-contracts-rulebook（draft、grade の数え方で 2,763 字）を作り、pm-review-viewpoints.yaml の 2 つの `confirmed_default` に足し、個票の作業内容・対応結果（引き継いだ内容・引き継がなかった内容と理由）・関連ドキュメントを書いた。型の grade はオーケストレーターが行う。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/defaults/pm-review-viewpoints.yaml`: 変更
- `cli:docs/ja/specdojo/rulebooks/cbt-contracts-rulebook.md`: 追加

## 3. 申し送り

- 型の grade は executor の担当外。run の後にオーケストレーターが流す（個票の作業内容の 5 行目は open のまま）。
- `_ASSUMPTION_:` 受入のシナリオを、保証・前提と階層のどの組に置くかは rulebook で決めていない。段の列は cbt-policy の段の名前をそのまま使う。sample を作る段で迷いが出たら、cbt-policy の契約の分け方へ書き足すかを判断する。
- `_ASSUMPTION_:` 「該当なしの組」は章の名前で、新しい用語のつもりはない。grade で用語の新設と指摘されたら言い方を見直す。
- sample（`specdojo:cbt-contracts-sample`）・recipe・template は、PJR-1D7Y の schedule で作る。
- pm-review-viewpoints の生成ページ（`docs/ja/specdojo/defaults/generated/`）は git 管理外のため直していない。yaml-pages build で作り直すと反映される。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links スクリプトがない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-C10Q` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-C10Q` | `cli`      | `feature/kata`     | `exec/prj-0001-PJR-C10Q` | merged    | not applicable | `4230bbcb4b5787e4adcc9b3b8326955ccfef0840` | 2026-12-13T12:42:22.141Z |
| `prj-0001:PJR-C10Q` | `vscode`   | `develop`          | `exec/prj-0001-PJR-C10Q` | unchanged | not applicable | not applicable (no changes)                | 2026-12-13T12:42:22.141Z |

<!-- markdownlint-enable MD013 -->
