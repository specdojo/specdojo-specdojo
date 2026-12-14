---
specdojo:
  id: prj-0001:xer-pjr-7mzc-20261214t224840z-0b80143a
  type: exec-result
  task_id: PJR-7MZC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-7MZC/20261214T224840Z-0b80143a/plan.md
  started_at: "2026-12-14T22:57:28.687Z"
  completed_at: "2026-12-14T23:06:35.754Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- NFR の 8 カテゴリと index の rulebook・sample 計 18 ファイルを、サービスの品質の契約行とテストへ接続した。個票に方針・変更内容・検索結果・申し送りを記録した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/rulebooks/nfr-availability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-integrity-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-maintainability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-operations-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-performance-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-reliability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-security-safety-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/nfr-usability-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-availability-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-index-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-integrity-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-maintainability-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-operations-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-performance-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-reliability-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-security-safety-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/nfr-usability-sample.md`: 変更

## 3. 申し送り

- 完了条件に従い、run 後にオーケストレーターが変更した NFR の rulebook・sample 18 ファイルを grade する。個票の該当行は理由を記して open とした。親検証は runner が実施・記録する。
- 変更範囲は `cli:docs/ja/specdojo/rulebooks/nfr-*-rulebook.md` と `cli:docs/ja/specdojo/samples/nfr-*-sample.md` の各 9 ファイル、および docs/ja/projects/prj-0001/controls/project-register/pjr-7mzc-nfr-verify-cbt.md。カテゴリは index、reliability、availability、maintainability、integrity、security-safety、performance、operations、usability。
- 性能は既存の SAC-PERF-01 と SAC-PERF-02 の正本・テスト配置に合わせた。完成例に未掲載の契約は、本システム用の未作成の契約一覧とテストの例として区別した。要求表・判断基準・frontmatter は維持した。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script がない。）
- 適用外の検証: `npm run validate:schema:file`（変更した成果物は Markdown のみで、変更した YAML・YML ファイルがない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-7MZC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-7MZC` | `cli`      | `develop`          | `exec/prj-0001-PJR-7MZC` | merged    | not applicable | `7bbd4a770b969e16a0e059f074f2b7fc8d97ca0f` | 2026-12-14T23:07:08.932Z |
| `prj-0001:PJR-7MZC` | `vscode`   | `develop`          | `exec/prj-0001-PJR-7MZC` | unchanged | not applicable | not applicable (no changes)                | 2026-12-14T23:07:08.932Z |

<!-- markdownlint-enable MD013 -->
