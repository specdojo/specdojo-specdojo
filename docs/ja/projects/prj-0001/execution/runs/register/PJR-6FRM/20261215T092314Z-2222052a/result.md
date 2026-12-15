---
specdojo:
  id: prj-0001:xer-pjr-6frm-20261215t092314z-2222052a
  type: exec-result
  task_id: PJR-6FRM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-6FRM/20261215T092314Z-2222052a/plan.md
  started_at: "2026-12-15T09:23:23.416Z"
  completed_at: "2026-12-15T09:36:44.149Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-6FRM の設計（設定、表の読み方、収集一覧、版のそろえ方、照合と診断、出力、`--check`、再利用する部品、実装の 5 段、受入の例 10 件、利用者の判断 7 件）が個票の対応結果に揃い、完了条件を満たすことを確かめた。今回の変更は個票の「検証と残っていること」の更新だけで、CLI の実装・型・設定は変えていない。

## 2. 変更ファイル

- なし

## 3. 申し送り

- D1 `_UNDECIDED_:` 旧形式を終える版と告知。推奨は、段 5 を出す版で非推奨の案内を出し、外すのは 2 つ以上後のマイナー版。段 5 の前に決める。
- D2 `_UNDECIDED_:` `test-docs collect` と `test-docs stamp` を足すか。推奨は足すこと。段 2 の前に決める。
- D3 `_UNDECIDED_:` vitest の JSON レポートも読むか。推奨は、初めは JUnit だけとし `retry` を 0 にする運用。段 4 の前に決める。
- D4 `_UNDECIDED_:` `cbt-smoke-rulebook` の「テストの置き場」に最上位の `describe` の名前を必須と書き足すか。推奨は書き足すこと。段 3 の前に決める。
- D5 `_UNDECIDED_:` CI の成果物の保存期間とリリースの証跡の残し方。推奨は、通常は CI の既定、リリースに使った run だけ配置の記録と同じ場所へ残すこと。段 5 の前に決める。
- D6 `_UNDECIDED_:` 夜間やリリース前だけ流すテストを commit ごとのレポートに合わせるか。推奨は合わせず、run ごとに 1 つのレポートを作ること。段 4 の前に決める。
- D7 `_UNDECIDED_:` 検査不能を終了コード 2 に分けるか。推奨は分けること。段 1 の前に決める。
- `_ASSUMPTION_:` vitest の Node API `collect` が skip・todo も返ることは型定義で見ただけで、実行しては確かめていない。Playwright の `--list --reporter=json` も未導入のため実測していない。どちらも実装の段 2 の最初に確かめる。
- `cli` の worktree に前回の試行の `tmp/cbt-probe/`（`a.test.ts`・`collect.mjs`・`vitest.config.ts`）が残っている。`.gitignore` の対象で commit に入らず、テストと lint の対象範囲の外にある。worktree を片付けるときに消す。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-6FRM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-6FRM` | `cli`      | `develop`          | `exec/prj-0001-PJR-6FRM` | unchanged | not applicable | not applicable (no changes) | 2026-12-15T09:37:15.473Z |
| `prj-0001:PJR-6FRM` | `vscode`   | `develop`          | `exec/prj-0001-PJR-6FRM` | unchanged | not applicable | not applicable (no changes) | 2026-12-15T09:37:15.473Z |

<!-- markdownlint-enable MD013 -->
