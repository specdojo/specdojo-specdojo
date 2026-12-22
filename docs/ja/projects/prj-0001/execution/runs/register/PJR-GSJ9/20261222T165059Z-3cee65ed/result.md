---
specdojo:
  id: prj-0001:xer-pjr-gsj9-20261222t165059z-3cee65ed
  type: exec-result
  task_id: PJR-GSJ9
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-GSJ9/20261222T165059Z-3cee65ed/plan.md
  started_at: "2026-12-22T16:51:12.257Z"
  completed_at: "2026-12-22T17:02:37.778Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 第 3 組の 5 件の英語版を status: draft で cli:docs/en/specdojo/guides/ に作り、個票の作業内容・対応結果・関連ドキュメントを更新した。整形と markdownlint は通った。translation-structure は executor の権限で起動できず、構造の検査は親の検証（cli:test-docs）に任せる。用語の warning は未確認。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/kata-guide.md`: 追加
- `cli:docs/en/specdojo/guides/orchestrator-operation-guide.md`: 追加
- `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`: 追加
- `cli:docs/en/specdojo/guides/practice-system-composition-guide.md`: 追加
- `cli:docs/en/specdojo/guides/review-guide.md`: 追加

## 3. 申し送り

- 構造の検査: `specdojo-docs-lint translation-structure` は executor の権限で起動できなかった。見出しと表の行の総数・リンク先・コードブロックの行数は原文と照らして一致した。error の有無は親の検証（`cli:test-docs`）で確かめる。用語の warning は見ていないため、レビューで確かめる。
- 日本語を残した箇所: `plan-result-lifecycle-guide.md` の `共通規約`（3 か所）。CLI が plan に書き、読むときに照らす固定の文字列のため。初出に英語の意味を添えた。
- 用語集に無い語と訳・場所は、個票の対応結果の「用語集に無い語」に一覧にした（marker、stop record、origin、move aside、common conventions、instructions for improvement、size metric、family など）。
- 英語版がまだ無い参照先の章の名前は仮の訳で、個票の対応結果の「英語版がまだ無い参照先の章」に一覧にした。参照先を訳すときに見出しをこれに合わせるか、参照の側を直す。
- 「評価結果」と「予約の列」は用語集のとおり evaluation record・exec queue と訳した。先に訳した `exec-operation-guide.md` は evaluation results・scheduled queue としている。そろえるかどうかはレビューか統括で決める。
- 英語版の `quick-start-guide.md` は、今回訳した `orchestrator-operation-guide` と `plan-result-lifecycle-guide` へのリンクに「(Japanese)」を付けたままである。範囲の外のため直していない。
- 作業用の `tmp/gl.mjs` が project の task worktree に残っている。削除が権限で止まり消せなかった。`tmp/` は commit の対象外で、worktree を片付けると消える。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` の script がなく、実行すると Missing script になる。cli には script があるが、cli 側で履歴蓄積ファイルを変えていない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-GSJ9` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-GSJ9` | `cli`      | `feature/v0.20.0-i18n` | `exec/prj-0001-PJR-GSJ9` | merged    | not applicable | `7690a45fd30b69a368bed090683f5c3ba6c08989` | 2026-12-22T17:03:18.429Z |
| `prj-0001:PJR-GSJ9` | `vscode`   | `develop`              | `exec/prj-0001-PJR-GSJ9` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T17:03:18.429Z |

<!-- markdownlint-enable MD013 -->
