---
specdojo:
  id: prj-0001:xer-pjr-gsef-20261214t230748z-6372eaa7
  type: exec-result
  task_id: PJR-GSEF
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GSEF/20261214T230748Z-6372eaa7/plan.md
  started_at: "2026-12-14T23:07:55.542Z"
  completed_at: "2026-12-14T23:13:03.217Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- PJR-GSEF 個票のみを編集し、生成物の3案、tagの正本の2案、推奨理由、出力の形、検査の限界、移行時の注意点を記載した。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 利用者が生成物 A／B／C、tag の正本 T1／T2、CI 証跡の形式を選択する。推奨は A＋T1（契約一覧・導通の道筋と結果を結ぶ JSON／Markdown の派生レポート、tag 書式の正本を cbt-test-code-rulebook へ移管）。
- 採択後に決定内容を記録し、個票へ実装の完了条件を追加する。今回の範囲は提案作成で、CLI の実装・型・設定の変更は未実施。
- result は編集していない。reporter／runner は個票の対応結果と本申し送りを反映し、親検証の結果を追記する。
- 適用外の検証: `npm run validate:history-links`（project の package.json に対応する script がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GSEF` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-GSEF` | `cli`      | `develop`          | `exec/prj-0001-PJR-GSEF` | unchanged | not applicable | not applicable (no changes) | 2026-12-14T23:13:33.812Z |
| `prj-0001:PJR-GSEF` | `vscode`   | `develop`          | `exec/prj-0001-PJR-GSEF` | unchanged | not applicable | not applicable (no changes) | 2026-12-14T23:13:33.812Z |

<!-- markdownlint-enable MD013 -->
