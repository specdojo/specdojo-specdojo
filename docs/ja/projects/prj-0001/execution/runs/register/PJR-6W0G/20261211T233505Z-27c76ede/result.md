---
specdojo:
  id: prj-0001:xer-pjr-6w0g-20261211t233505z-27c76ede
  type: exec-result
  task_id: PJR-6W0G
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-6W0G/20261211T233505Z-27c76ede/plan.md
  started_at: "2026-12-11T23:35:38.020Z"
  completed_at: "2026-12-11T23:49:55.252Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- branch-merge は routine の範囲の衝突（add/add を含む）を routine のブランチの版で解いて、解いたファイルを出力する。branch-guard --range は、routine の取り込みの merge を履歴に含まない commit の routine の範囲を違反にしない。結合テストを足し、リファレンス・CHANGELOG・個票を更新した。cli の取り込みと prj-0001 での確認（作業内容の 4）はオーケストレーターに残す。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/register/branch-commands.ts`: 変更
- `cli:src/shared/register-merge.ts`: 変更
- `cli:tests/src/register/register-routine-migration.integration.test.ts`: 追加

## 3. 申し送り

- 作業内容の 4: 取り込んだ cli で、prj-0001 の `register branch-merge` と `register branch-guard --range 306dada8..HEAD` が通ることをオーケストレーターが確かめる。branch-merge は watch-scan-20261211T150000Z.md などを routine の版で解き、`Resolved conflicts ...` の行に出すはずである。
- 境目の判定: commit の履歴に routine の取り込みの merge（2 つ目以降の親が routine のブランチ自身の commit で、1 つ目の親の祖先でないもの）がなければ、移行の前として routine の範囲を外す。取り込みがまだ一度もない間は、range の検査は routine の範囲を見ない。その間の直接の変更は `--staged` の pre-commit の検査が止める。
- 解いた merge の commit は `--no-verify` で作る（衝突のない merge と同じく pre-commit hook を通さない。prettier の `stage_fixed` が routine の版を書き換えると guard の違反になるため）。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links の script が存在しない（npm error Missing script））

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-6W0G` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------------ | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-6W0G` | `cli`      | `feature/routine-sync-migration-tolerance` | `exec/prj-0001-PJR-6W0G` | merged    | not applicable | `4c85396ebf8d7a53e3a1565ecfb87e899ef4b962` | 2026-12-11T23:56:50.745Z |
| `prj-0001:PJR-6W0G` | `vscode`   | `develop`                                  | `exec/prj-0001-PJR-6W0G` | unchanged | not applicable | not applicable (no changes)                | 2026-12-11T23:56:50.745Z |

<!-- markdownlint-enable MD013 -->
