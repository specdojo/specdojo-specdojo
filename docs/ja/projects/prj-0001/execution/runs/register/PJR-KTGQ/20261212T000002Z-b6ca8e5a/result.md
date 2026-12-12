---
specdojo:
  id: prj-0001:xer-pjr-ktgq-20261212t000002z-b6ca8e5a
  type: exec-result
  task_id: PJR-KTGQ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-KTGQ/20261212T000002Z-b6ca8e5a/plan.md
  started_at: "2026-12-12T00:00:11.729Z"
  completed_at: "2026-12-12T00:04:21.452Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- 生成物の 5 区画（execution/generated・schedule/generated・010-deliverables-catalog/generated・routines/generated・jobs/generated）もサイドバーで一覧への入口にまとめ、一覧のページ生成・テスト・CHANGELOG・個票を更新した。単体テストと型チェックは Bash の承認が通らず実行しておらず、親の検証に任せる。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:packages/docs-site/.vitepress/section-entry-pages.ts`: 変更
- `cli:tests/packages/docs-site/section-entry-pages.test.ts`: 変更

## 3. 申し送り

- 作業 3（取り込んだ docs-site で prj-0001 を手元で組み立て、個票のページ pjr-56gf が 100 KB 未満か測る）はオーケストレーターの担当。
- 生成物の区画の一覧は組み立て時のステージングにあるページから作る。YAML の表示のページがその後に生成される場合、一覧に載らない可能性があるため、手元の組み立てで入口から開けるか確認が必要。
- 単体テスト・typecheck・lint-ts は executor では実行できず、親の検証で確認する。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-KTGQ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                           | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-KTGQ` | `cli`      | `feature/docs-site-sidebar-entry-pages-only` | `exec/prj-0001-PJR-KTGQ` | merged    | not applicable | `5ed27d5b2c37e1dce1a36af467bcd9d0fae8cbf4` | 2026-12-12T00:11:36.476Z |
| `prj-0001:PJR-KTGQ` | `vscode`   | `develop`                                    | `exec/prj-0001-PJR-KTGQ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-12T00:11:36.476Z |

<!-- markdownlint-enable MD013 -->
