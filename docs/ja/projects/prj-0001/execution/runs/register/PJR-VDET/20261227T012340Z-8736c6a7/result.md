---
specdojo:
  id: prj-0001:xer-pjr-vdet-20261227t012340z-8736c6a7
  type: exec-result
  task_id: PJR-VDET
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-VDET/20261227T012340Z-8736c6a7/plan.md
  started_at: "2026-12-27T01:23:50.158Z"
  completed_at: "2026-12-27T01:40:08.227Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 送信せずに範囲だけを示す `specdojo push-range` を追加した。`guarded-push --dry-run` と同じ処理を使い、送信に進めないことをテストで固定した。日英の文書を更新し、保護された本文と設定の雛形は差分の案を個票の対応結果に書いた。主な変更: `cli:src/git/guarded-push.ts`、`cli:src/commands/guarded-push.ts`、`cli:src/commands/cli-program.ts`、`cli:src/shared/command-stability.ts`、関連テスト 3 件とコマンドの形のスナップショット、日英の文書 5 組、日本語の製品文書 3 件、個票。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/en/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/references/command-reference.md`: 変更
- `cli:docs/en/specdojo/standards/git-branching-standard.md`: 変更
- `cli:docs/ja/product/010-business-specs/050-system-functions/sf-index.md`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml`: 変更
- `cli:docs/ja/product/090-operations/opr-docs-site-publishing.md`: 変更
- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/orchestrator-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 変更
- `cli:src/commands/cli-program.ts`: 変更
- `cli:src/commands/guarded-push.ts`: 変更
- `cli:src/git/guarded-push.ts`: 変更
- `cli:src/shared/command-stability.ts`: 変更
- `cli:tests/src/commands/agent-role-guard.test.ts`: 変更
- `cli:tests/src/git/guarded-push.integration.test.ts`: 変更
- `cli:tests/src/git/guarded-push.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更

## 3. 申し送り

- オーケストレーターの本文の案（未反映・要承認）: `cli:.github/agents/specdojo-orchestrator.md` の「自分の push」の項を次のように変える。(1)「先に同じ引数で `--dry-run` を流して…承認を得てから通常実行する」を「先に同じ引数で `npx specdojo push-range` を流して範囲と件数を示し、その送信ごとに承認を得てから、表示された `Tip` の SHA を `--expect` に付けて `guarded-push` を実行する」にする。(2)「`guarded-push --dry-run` は単独のコマンドで流し…」を「範囲の表示には `guarded-push --dry-run` ではなく `push-range` を使う。`guarded-push` は単独のコマンドで流し、ほかの操作と混ぜない」にする。(3) 送信直前の確認を `push-range --expect &lt;Tip の SHA&gt;` にする。(4) プロダクトリポジトリの項の `--dry-run` を `push-range --repo &lt;name&gt;` にする。反映の後に `npm run orchestrator:sync` で写しを作り直す。全文の差分は個票の「オーケストレーターの本文の差分の案（未反映）」にある。
- claude の雛形の案（未反映・要承認）: `cli:templates/claude/settings.orchestrator.json` の `permissions.allow` に `Bash(specdojo push-range:*)` と `Bash(npx specdojo push-range:*)` を足す。`guarded-push` の ask と `git push` の deny は変えない。
- antigravity の雛形の案（未反映・要承認）: `cli:templates/antigravity/settings.orchestrator.json` の `permissions.allow` に `command(specdojo push-range)` と `command(npx specdojo push-range)` を足す。
- codex と opencode の雛形の案（未反映・要承認）: `cli:templates/codex/rules/specdojo.rules` に `push-range` だけを `decision = "allow"` とする `prefix_rule` を 2 つ足す。`cli:templates/opencode/agents/specdojo-orchestrator.md` の `permission.bash` の末尾に `specdojo push-range*`・`npx specdojo push-range*`・`./node_modules/.bin/specdojo push-range*` の allow を足す（最後に合った規則が使われるため末尾に置く）。全文は個票の「配布する設定の雛形の差分の案（未反映）」にある。
- 本文と雛形の案は `push-range` を含む版と同じリリースに入れる。先に本文だけを反映すると、古い CLI で不明なコマンドになる。運用メモ `pm-orchestrator-playbook` は、導入済みの 0.21.0 に `push-range` が無いため変えていない。版を上げるときに直す。`AGENTS.md`・`CLAUDE.md`・`.github/copilot-instructions.md`・skill `prj-0001-release` の `--dry-run` の記述も任意で替えられる。
- 案の設定で許可を聞かれないことは、保護された設定を変えられないため実機では確かめていない。雛形の反映の後に、`push-range` は聞かれず `guarded-push` は聞かれることを確かめる。
- CHANGELOG に書く事項: 追加「`specdojo push-range` を足しました。`guarded-push` が送るブランチ・remote・commit の範囲・件数・先端を、送信せずに表示します。`guarded-push --dry-run` と同じ結果で、`guarded-push` を必ず聞く権限の設定のまま、範囲の表示だけを許可できます（PJR-VDET）。」。雛形の案を反映した場合は移行の注意「範囲の表示で許可を聞かれないようにするには、`npx specdojo update --files-only` で差分を確かめ、オーケストレーター用の設定と指示を更新してください（PJR-VDET）。」も書く。
- 名前の候補と選んだ理由、agent の環境で拒む理由などの判断は、個票の対応結果に書いた。
- プロジェクトの worktree の `tmp/` に、使わなかった編集用スクリプト `edit_src.py`・`edit_tests.py`・`edit_docs.py` が残っている。削除に承認が要るため消せなかった。commit の対象外。
- 適用外の検証: `npm run validate:history-links`（個票があるプロジェクトリポジトリの `package.json` に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-VDET` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-VDET` | `cli`      | `feature/push-preview-1227` | `exec/prj-0001-PJR-VDET` | merged    | not applicable | `3c2722722365e25c7e8a14fc7d816ffb0fa9a6aa` | 2026-12-27T01:41:01.362Z |
| `prj-0001:PJR-VDET` | `vscode`   | `develop`                   | `exec/prj-0001-PJR-VDET` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T01:41:01.362Z |

<!-- markdownlint-enable MD013 -->
