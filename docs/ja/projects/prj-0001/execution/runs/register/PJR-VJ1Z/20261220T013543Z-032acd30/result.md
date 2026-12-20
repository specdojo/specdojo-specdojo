---
specdojo:
  id: prj-0001:xer-pjr-vj1z-20261220t013543z-032acd30
  type: exec-result
  task_id: PJR-VJ1Z
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VJ1Z/20261220T013543Z-032acd30/plan.md
  started_at: "2026-12-20T01:37:16.706Z"
  completed_at: "2026-12-20T01:42:42.251Z"
  agent: sonnet-executor
---

# Edit Result

## 1. 実施内容

- template 5 件のうち 4 件を手直しし、dct-non-functional-requirements は誤検出と minor のみのため変更していません。範囲外の指摘は個票の対応結果に記録しました。grade の再実行は統合の後にオーケストレーターが行います。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/templates/dct-external-interface-specs-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/dct-project-management-template.yaml`: 変更
- `cli:docs/ja/specdojo/templates/pjr-views-by-status-template.md`: 変更
- `cli:docs/ja/specdojo/templates/pm-decision-log-template.md`: 変更

## 3. 申し送り

- 統合の後に対象 5 件と dct-rulebook を grade し直し、verdict が pass になることを確かめて個票の対応結果に追記する（executor は grade を起動できない）。
- 状態別ビューの `local_id` を pjr-by-status から pjr-views-by-status へ統一した。これを参照するプロジェクトの dct があれば追従が要る。
- sch-milestones（small+）は sch-strategy-launch（medium+）に依存するため、small では依存先が無い。rulebook の規則どおりの記述で、validate:schema は通った。
- CHANGELOG に書く事項（区分 Changed）は個票の対応結果 5.5 に記載した。
- 適用外の検証: `npm run lint:md`（親 runner の allowlist 検査（lint-md）として実行されるため、executor では実行しない）
- 適用外の検証: `npm run lint:fm`（親 runner の allowlist 検査（lint-fm）として実行されるため、executor では実行しない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-VJ1Z` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                            | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-VJ1Z` | `cli`      | `feature/prj-0001/kata-grade-fixes-templates` | `exec/prj-0001-PJR-VJ1Z` | merged    | not applicable | `984dbf39aa36982b38811e5a8861315932594e1d` | 2026-12-20T01:51:51.696Z |
| `prj-0001:PJR-VJ1Z` | `vscode`   | `develop`                                     | `exec/prj-0001-PJR-VJ1Z` | unchanged | not applicable | not applicable (no changes)                | 2026-12-20T01:51:51.696Z |

<!-- markdownlint-enable MD013 -->
