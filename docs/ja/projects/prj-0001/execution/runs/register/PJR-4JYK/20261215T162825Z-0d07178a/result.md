---
specdojo:
  id: prj-0001:xer-pjr-4jyk-20261215t162825z-0d07178a
  type: exec-result
  task_id: PJR-4JYK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4JYK/20261215T162825Z-0d07178a/plan.md
  started_at: "2026-12-15T16:28:33.252Z"
  completed_at: "2026-12-15T16:35:14.613Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 共通の手順の正本を opr-sample に決め、opr-index-sample を要点と参照先を示す入口に改めた。opr-index-sample の major 7 件と opr-sample の major 1 件に対応し、アカウントの実施者と権限区分、再実行の上限、復元の完了条件を 2 つの sample で揃えた。解消の確認は run の後の grade の再実行で行う。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/samples/opr-index-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/opr-sample.md`: 変更

## 3. 申し送り

- 共通の手順の正本は `opr-sample` とした。理由は、分冊 7 つの sample がすべて `opr-sample` を共通規約として参照していることと、アカウントと復元演習の実施者の食い違いが `opr-index-sample` の側だけにあったことである。
- 型の grade の再実行は、run の後にオーケストレーターが行う。個票の作業内容 No 3 は、この理由を書いて `open` のまま残した。
- 対象外のため直していない: `opr-batch-sample` は再実行の上限を「1 日 2 回」と書いている。回数は同じだが、「同じ取得日につき」に揃えると読み違えがなくなる。扱いはオーケストレーターが決める。
- 対象外のため直していない: `opr-incident-sample`・`opr-change-sample`・`opr-monitoring-sample` は `DEV` の権限を「管理者の権限」とだけ書いている。特に `opr-change-sample` では `DEV` が適用後の確認で本番に記録するが、`opd-access-control-sample` は緊急権限を除き `DEV` に記録の変更を許していない。扱いはオーケストレーターが決める。
- `opr-sample` の minor の F001・F003（未決事項の決定者・期限、ready にする前の確認者）は、決定者と期限の根拠が文書にないため直していない。
- 一時ファイル `tmp/e.py` を作ったが、実行も削除も承認が要るため使わずに残っている。`tmp/` 配下のため commit の対象外である。不要なので削除してよい。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-4JYK` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch               | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-4JYK` | `cli`      | `feature/opr-sample-consistency` | `exec/prj-0001-PJR-4JYK` | merged    | not applicable | `a4651410ce866c864f93a79114e36d6c5f6f3e21` | 2026-12-15T16:35:46.648Z |
| `prj-0001:PJR-4JYK` | `vscode`   | `develop`                        | `exec/prj-0001-PJR-4JYK` | unchanged | not applicable | not applicable (no changes)                | 2026-12-15T16:35:46.648Z |

<!-- markdownlint-enable MD013 -->
