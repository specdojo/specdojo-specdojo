---
specdojo:
  id: prj-0001:xer-pjr-bayz-20261217t234245z-2caa93a5
  type: exec-result
  task_id: PJR-BAYZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BAYZ/20261217T234245Z-2caa93a5/plan.md
  started_at: "2026-12-17T23:42:54.688Z"
  completed_at: "2026-12-17T23:52:13.869Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- cli の grade に --doc-type と --standard-changed を足し、カタログからの自動の選び方（deliverable）で SpecDojo のメタ情報を持たない文書を警告して飛ばすようにした。--path で明示した文書は今のとおり止まり、kata の既定の選び方は変えていない。grade apply は guide などで `source_hashes` に authoring-standard を記録する。単体テストとコマンドリファレンスの grade の節を更新し、個票に実施内容・定期の採点の定義案・CHANGELOG に書く事項を書いた。実物のカタログでの確認は未実施（sandbox で CLI の実行に承認が要った）。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/grade/command-apply.ts`: 変更
- `cli:src/grade/command-inspect.ts`: 変更
- `cli:src/grade/command-plan.ts`: 変更
- `cli:src/grade/command-run.ts`: 変更
- `cli:src/grade/command-shared.ts`: 変更
- `cli:src/grade/core.ts`: 変更
- `cli:src/grade/target-discovery.ts`: 変更
- `cli:src/grade/targets.ts`: 変更
- `cli:tests/src/grade/triggers.test.ts`: 変更

## 3. 申し送り

- オーケストレーター: 実物のカタログで `grade list --target deliverable --project prj-0001 --doc-type guide,standard,reference,philosophy --changed-only` と `grade list --target deliverable --project prj-0001 --standard-changed` を流して確かめる。executor の sandbox では tsx での CLI の実行に承認が要り、流していない。今ある採点結果には `authoring-standard` の記録がないため、初回の `--standard-changed` は対象の種類の採点済みの文書をすべて選ぶ。
- オーケストレーター: 差分を読み、cli の develop へ取り込む（個票の作業内容 No 2、状態 open）。
- 利用者の判断: 個票の「定期の採点に入れる定義の案」（`job-grade-deliverable` に入力 `doc_types`・`standard_changed` を足し、routine `rtn-grade-framework-docs` を `enabled: false` で足す案）を入れるかと、時刻・評価者・1 回の上限を決める。job と routine のファイルは変えていない。
- CHANGELOG に書く事項（Added 2 件・Fixed 1 件）は、個票の「CHANGELOG に書く事項」に区分と行の文案を書いた。CHANGELOG.md は変えていない。
- 適用外の検証: `npm run validate:history-links`（プロジェクトの package.json に validate:history-links の script がない）
- 人の確認が必要: `specdojo grade list --target deliverable --project prj-0001 --doc-type guide,standard,reference,philosophy --changed-only`（実物のカタログで、選ばれる文書とメタ情報のない文書を飛ばす警告をオーケストレーターが確かめる（sandbox では CLI の実行に承認が要った））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-BAYZ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                   | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-BAYZ` | `cli`      | `feature/prj-0001/grade-select-docs` | `exec/prj-0001-PJR-BAYZ` | merged    | not applicable | `3ded0a8a984a5f2bb86a2e219d2d42c07a7adc68` | 2026-12-18T00:00:19.612Z |
| `prj-0001:PJR-BAYZ` | `vscode`   | `develop`                            | `exec/prj-0001-PJR-BAYZ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-18T00:00:19.612Z |

<!-- markdownlint-enable MD013 -->
