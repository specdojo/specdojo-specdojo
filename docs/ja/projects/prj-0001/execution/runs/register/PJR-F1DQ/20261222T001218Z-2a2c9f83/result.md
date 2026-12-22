---
specdojo:
  id: prj-0001:xer-pjr-f1dq-20261222t001218z-2a2c9f83
  type: exec-result
  task_id: PJR-F1DQ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-F1DQ/20261222T001218Z-2a2c9f83/plan.md
  started_at: "2026-12-22T00:12:32.531Z"
  completed_at: "2026-12-22T02:00:28.948Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `output_locale` を `en` にすると、`exec refresh` と `exec claim` が作るガントチャートと進捗サマリーが英語になる。対象のコマンドの画面の表示はもともと英語で、両方の設定で日本語が出ないことをテストで固定した。日本語の出力は変更前の期待値と一致する。前回の実行が残した一時ファイル `cli:tests/tools/zz-list-tmp.test.ts` は権限がなく削除できず、何も検査しない中身に替えた。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: 変更
- `cli:src/exec/commands.ts`: 変更
- `cli:src/exec/core.ts`: 変更
- `cli:src/exec/schedule/gantt-chart-render.ts`: 変更
- `cli:src/exec/schedule/gantt-chart-scope.ts`: 変更
- `cli:src/exec/schedule/progress.ts`: 変更
- `cli:src/exec/schedule/schedule.ts`: 変更
- `cli:src/exec/messages/en.ts`: 追加
- `cli:src/exec/messages/index.ts`: 追加
- `cli:src/exec/messages/ja.ts`: 追加
- `cli:tests/fixtures/exec-records-locale/en-charts.snap`: 追加
- `cli:tests/fixtures/exec-records-locale/en-progress.snap`: 追加
- `cli:tests/fixtures/exec-records-locale/ja-charts.snap`: 追加
- `cli:tests/fixtures/exec-records-locale/ja-progress.snap`: 追加
- `cli:tests/fixtures/exec-records-locale/screen.snap`: 追加
- `cli:tests/src/exec/exec-records-locale.test.ts`: 追加
- `cli:tests/tools/zz-list-tmp.test.ts`: 追加

## 3. 申し送り

- `cli:tests/tools/zz-list-tmp.test.ts` を人かオーケストレーターが削除する。前回の実行が作った一時ファイルで、成果物ではない。executor の権限では削除できなかったため、skip だけの中身に替えた。個票の作業内容の 6 行目は、このため `open` のまま残した。
- project の worktree の `tmp/f1dq/literals.txt` と `tmp/f1dq/edit.py` も、同じ理由で削除できなかった。`tmp/` は commit の対象外。
- 移し終えたファイルは `cli:src/exec/schedule/progress.ts`、`cli:src/exec/schedule/gantt-chart-scope.ts`、`cli:src/exec/schedule/gantt-chart-render.ts`。次の項目に残るファイルと、agent への指示として外した範囲は、個票の対応結果に一覧で書いた。
- 言語の設定の名前は、PJR-E83H の決定まで `output_locale` のままとした。
- CHANGELOG に書く事項（追加）: 設定の `output_locale` を `en` にすると、`specdojo exec refresh` と `specdojo exec claim` が作るガントチャートの題・表の列・進捗サマリーも英語で書きます。設定していない場合の出力は変わりません（PJR-F1DQ）。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-F1DQ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-F1DQ` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-F1DQ` | merged    | not applicable | `5f10f9ffec57e9241556255763819a92eb6778a6` | 2026-12-22T02:01:18.356Z |
| `prj-0001:PJR-F1DQ` | `vscode`   | `develop`              | `exec/prj-0001-PJR-F1DQ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T02:01:18.356Z |

<!-- markdownlint-enable MD013 -->
