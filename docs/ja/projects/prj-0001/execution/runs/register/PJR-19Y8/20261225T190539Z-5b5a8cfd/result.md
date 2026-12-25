---
specdojo:
  id: prj-0001:xer-pjr-19y8-20261225t190539z-5b5a8cfd
  type: exec-result
  task_id: PJR-19Y8
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-19Y8/20261225T190539Z-5b5a8cfd/plan.md
  started_at: "2026-12-25T19:06:15.325Z"
  completed_at: "2026-12-25T19:22:27.947Z"
  agent: fable-executor
---

# Edit Result

## 1. 実施内容

- リファレンス・ガイド・package の README と 0.21.0 の実装・`--help` を照らし、食い違い 16 件（確かめたもの 9 件、読んで推測したもの 7 件）を個票 PJR-19Y8 の対応結果に表でまとめた。重いものは見つからなかった。変更したのは個票だけである。

## 2. 変更ファイル

- なし

## 3. 申し送り

- 読んで推測した B-01〜B-07 は再現が未実施である。個票の「読んで推測したもの」の表にある手順と期待する結果で、オーケストレーターが確かめる。
- 採る指摘の起票が要る。中の重さは A-01（`grade validate`・`grade plan` が `--kata` を無視する）、A-04（`update --help` に本体のオプションと `[stable]` の印が出ない）、B-01（`specdojo-docs-site generate` が利用リポジトリで起動できない）、B-02（`--reference-per-kind` の比べる先が `docs/ja/specdojo/` に固定）、B-03（`--kata` の run に `--limit` が効かない）の 5 件である。
- 見ていない範囲: `grade apply` の変換と点の計算、前回の指摘の扱い、`catalog validate`・`catalog rewrite-repo-paths`・`catalog scaffold` の中身、文書サイトの `.vitepress/` の実装、`docs-lint` の `translation-structure`・`mermaid`・`d2`、英語版の文書。別の監査の項目にする。
- 個票の作業内容の行 2（直して、テストと文書をそろえる）は、完了条件が「調べるだけ」のため `open` のまま理由をメモに書いた。
- 完了条件の仮説は立てていない。個票の完了条件をそのまま基準にした。
- 開いている登録簿の項目の題と照らし、同じ指摘を扱う項目はなかった。A-09（task worktree で `grade validate` が記録の `path` の違いで全件エラーになる）だけ、PJR-B8M4 と原因の形が似る。
- 作業用の `tmp/audit-19y8/helps.sh` が残っている。sandbox で削除が承認されなかった。`tmp/` は commit の対象外である。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script がない。個票に Markdown リンクは書いていない）
- 適用外の検証: `npm run typecheck`（変更したのは個票の Markdown だけで、`src/`・`tests/`・`tools/` を変えていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-19Y8` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot             | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | --------------------------- | ------------------------ |
| `prj-0001:PJR-19Y8` | `cli`      | `feature/night-1226-audit` | `exec/prj-0001-PJR-19Y8` | unchanged | not applicable | not applicable (no changes) | 2026-12-25T19:23:47.243Z |
| `prj-0001:PJR-19Y8` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-19Y8` | unchanged | not applicable | not applicable (no changes) | 2026-12-25T19:23:47.243Z |

<!-- markdownlint-enable MD013 -->
