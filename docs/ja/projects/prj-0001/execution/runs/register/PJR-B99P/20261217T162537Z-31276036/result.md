---
specdojo:
  id: prj-0001:xer-pjr-b99p-20261217t162537z-31276036
  type: exec-result
  task_id: PJR-B99P
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-B99P/20261217T162537Z-31276036/plan.md
  started_at: "2026-12-17T16:25:45.438Z"
  completed_at: "2026-12-17T16:40:01.221Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `exec-operation-guide` の `grade run` の止まり方と、`sysd-orchestrator-agent-settings` の「npm スクリプト」を実装に合わせ、個票の作業内容と対応結果を更新した。変更ファイルは cli:docs/ja/specdojo/guides/exec-operation-guide.md、cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md、docs/ja/projects/prj-0001/controls/project-register/pjr-b99p-docs-implementation-mismatch-rest.md の 3 件。

## 2. 変更ファイル

- `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更

## 3. 申し送り

- 完了条件は `:work` 付きのスクリプトを本体のリポジトリだけにあるものの例に挙げるが、今は specdojo-specdojo・specdojo-cli・specdojo-vscode のどの `package.json` にもない（`orch:qwen`・`orch:gemma` も同じ）。実物に合わせて一覧から外し、残っている `tools/worktree/open-agent-worktree.sh` を直接使う説明に替えた。
- 対象外で見つけた誤り（直していない。起票するかは人が決める）: `sysd-orchestrator-agent-settings` の「起動方法」の agy の段落は「SpecDojo から agy を起動する経路と scaffold の選択肢は復元せず」と書くが、実装には `orchestrator launch --provider antigravity` と `config scaffold --provider antigravity` がある。同じ文書の「保守」の末尾とも食い違う。
- 対象外で見つけた誤り（直していない。起票するかは人が決める）: `sysd-antigravity-agent-settings` は `orch:agy`・`orch:agy-neon` が `.agents/specdojo-orchestrator.agent.md` の本文を渡すと書くが、scaffold のスクリプトが渡すのは `.specdojo/antigravity/orchestrator.md` で、`.agents/` の本文を渡すのは本体のプロジェクトリポジトリの `orch:agy` だけである。
- CHANGELOG に書く事項の文案（「変更」の節）: 実行運用ガイドの `grade run` の止め方の説明を実装に合わせました。`exec stop --grade` と予約の列への `exec stop --queue` は、評価中の文書の終わりを待たずに agent を中断し、評価を終えた文書の分を取り込んで止まります。動作は変わりません（PJR-B99P）。`sysd-orchestrator-agent-settings` は npm package に含まれない設計書のため、CHANGELOG には書かない。
- 作業用の `tmp/edit.py`（実行していない編集用スクリプト）は、削除の許可が得られず worktree に残った。commit の対象外で、worktree とともに消してよい。
- 適用外の検証: `npm run validate:history-links`（個票があるプロジェクトリポジトリの `package.json` に `validate:history-links` script がない。個票では Markdown リンクを使わず wikilink で参照している）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-B99P` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                    | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-B99P` | `cli`      | `feature/prj-0001/docs-mismatch-rest` | `exec/prj-0001-PJR-B99P` | merged    | not applicable | `0cdcce59584ee4fe8afa42d7c1d0884ad7e8128c` | 2026-12-17T16:40:33.489Z |
| `prj-0001:PJR-B99P` | `vscode`   | `develop`                             | `exec/prj-0001-PJR-B99P` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T16:40:33.489Z |

<!-- markdownlint-enable MD013 -->
