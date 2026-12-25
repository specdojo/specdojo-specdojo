---
specdojo:
  id: prj-0001:xer-pjr-0s6x-20261225t001807z-645133d2
  type: exec-result
  task_id: PJR-0S6X
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0S6X/20261225T001807Z-645133d2/plan.md
  started_at: "2026-12-25T00:18:20.603Z"
  completed_at: "2026-12-25T00:26:48.103Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 型（`--target kata`）を名指しせずに選ぶとき、`status: deprecated` の文書（YAML を含む）を対象から外し、件数と名指しの方法を標準エラー出力に 1 行で知らせるようにした。`--path`・`--kata` の名指しと成果物の選び方は変えていない。再現するテストは直す前に 8 件落ち、直した後はファイルの 16 件がすべて通った。コマンドリファレンス（grade）は日英とも更新し、個票の作業内容と対応結果を記入した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 変更
- `cli:src/grade/command-plan.ts`: 変更
- `cli:src/grade/messages/en.ts`: 変更
- `cli:src/grade/messages/ja.ts`: 変更
- `cli:src/grade/target-discovery.ts`: 変更
- `cli:tests/src/grade/discovery-kata.test.ts`: 変更

## 3. 申し送り

- ダッシュボードの「Grade」（`cli:src/dashboard/dashboard.ts`）は保存済みの採点の結果をすべて集計し、文書の `status` を見ないため、非推奨の型が verdict 別件数・要再確認・最低スコアの 5 件・全件の表に残る。完了条件のとおり直していない。集計から外すかは別に判断する。
- 本体の開発者向けの `cli:tools/grade/run-per-document.sh` は、選択条件を付けずに型の全件を流すとき `find` で列挙するため、非推奨の型も対象に入る。選択条件を付けたときは `grade list` を使うため外れる。完了条件の外なので変えていない。
- 同じ選び方を使う内部用の `grade validate`・`grade apply` なども、名指ししなければ非推奨の型を対象にしなくなった。
- prj-0001 の採点の結果を使う `grade list --target kata --verdict needs-work` は、直した版では流していない（単体テストと、`--kind sample` の実際の型での実行で確かめた）。統合の後に流し、`atc-index-sample`・`atc-sample`・`imp-test-sample` が出ないことを確かめるとよい。
- CHANGELOG に書く事項（区分: 変更）: `grade list`・`grade run` などで型（`--target kata`）をまとめて選ぶとき、非推奨（`status: deprecated`）の文書を対象から外すようにしました。外した件数は標準エラー出力に出ます。採点するときは `--path` か `--kata` で名指ししてください（PJR-0S6X）。
- `docs:build` は、完了条件のとおり統合の後にオーケストレーターが確かめる。
- 適用外の検証: `npm run validate:history-links`（プロジェクトのリポジトリの package.json に validate:history-links の script がない。個票では Markdown リンクを使っていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-0S6X` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-0S6X` | `cli`      | `feature/post-0200-fixes-2` | `exec/prj-0001-PJR-0S6X` | merged    | not applicable | `a1f752a0cc6edc3c054c3c5ebed913bf8503e176` | 2026-12-25T00:27:29.172Z |
| `prj-0001:PJR-0S6X` | `vscode`   | `develop`                   | `exec/prj-0001-PJR-0S6X` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T00:27:29.172Z |

<!-- markdownlint-enable MD013 -->
