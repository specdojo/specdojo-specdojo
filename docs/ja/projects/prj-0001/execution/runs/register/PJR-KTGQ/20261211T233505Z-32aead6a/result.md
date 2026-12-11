---
specdojo:
  id: prj-0001:xer-pjr-ktgq-20261211t233505z-32aead6a
  type: exec-result
  task_id: PJR-KTGQ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-KTGQ/20261211T233505Z-32aead6a/plan.md
  started_at: "2026-12-11T23:37:12.930Z"
  completed_at: "2026-12-11T23:42:12.819Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- projects の範囲で grade の結果と報告の区画をサイドバーの入口 1 件にまとめ、一覧のページを組み立てで作る処理を追加した。単体テスト（docs-site 全 228 件）は通過、CHANGELOG と個票も更新した。個票のページが 100 KB 未満になったかは未確認で、オーケストレーターの手元の組み立てで確かめる。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:packages/docs-site/.vitepress/config.mts`: 変更
- `cli:packages/docs-site/.vitepress/kata-staging.ts`: 変更
- `cli:packages/docs-site/.vitepress/section-entry-pages.ts`: 追加
- `cli:tests/packages/docs-site/section-entry-pages.test.ts`: 追加

## 3. 申し送り

- 作業 3: 取り込んだ docs-site で prj-0001 を手元で組み立て、個票のページ（pjr-56gf）が 100 KB 未満か確かめる（オーケストレーターの担当）。
- 100 KB 未満に届かなければ、schedule/generated・execution/generated などの区画を collapseSectionItems の `SECTION_ENTRY_DIRS` に足し、まとめた区画と理由を個票の対応結果に書く。
- grade の結果の .yaml は一覧のページに載せていない（YAML の表示ページは別の仕組みで生成されるため）。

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
| `prj-0001:PJR-KTGQ` | `cli`      | `feature/docs-site-sidebar-entry-pages-only` | `exec/prj-0001-PJR-KTGQ` | merged    | not applicable | `9a74b96bf8a37e820dfc0f486568e2b097bc9eb2` | 2026-12-11T23:49:45.413Z |
| `prj-0001:PJR-KTGQ` | `vscode`   | `develop`                                    | `exec/prj-0001-PJR-KTGQ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-11T23:49:45.413Z |

<!-- markdownlint-enable MD013 -->
