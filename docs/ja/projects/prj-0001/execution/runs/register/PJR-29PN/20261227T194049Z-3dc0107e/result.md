---
specdojo:
  id: prj-0001:xer-pjr-29pn-20261227t194049z-3dc0107e
  type: exec-result
  task_id: PJR-29PN
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-29PN/20261227T194049Z-3dc0107e/plan.md
  started_at: "2026-12-27T19:41:00.140Z"
  completed_at: "2026-12-27T19:56:25.326Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `.github/hooks/` と、5 つの agent が hook・許可・起動するコマンドを読む場所のうち漏れていたものを保護の対象に足し、保護するディレクトリとその親をリンクに替えた場合も止めるようにした。テストと日英の exec設定ガイドも直した。追加したテストは executor では実行しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:src/exec/agent-protected-config.ts`: 変更
- `cli:src/exec/antigravity-session.ts`: 変更
- `cli:tests/src/exec/agent-protected-config.test.ts`: 変更
- `cli:tests/src/exec/antigravity-session.test.ts`: 変更
- `cli:tests/src/shared/provider-scaffold.test.ts`: 変更

## 3. 申し送り

- 追加・変更したテストは executor では実行していない。親の検証（cli の test:unit・test:integration・typecheck・lint:ts）の結果で確かめる。
- 保護された設定の変更の案: `cli:templates/claude/settings.edit.json` と導入済みのリポジトリの `.specdojo/claude/settings.edit.json` の `permissions.deny` に、足した 10 のディレクトリと 11 のファイルの `Edit(...)` を足す。差分は個票の対応結果「配布する許可の設定の変更の案」にある。足したら `cli:tests/src/shared/provider-scaffold.test.ts` の `runnerOnly` と `runnerOnlyDirectories` から同じ名前を消す。
- CHANGELOG に書く事項（区分: 修正）の文案は個票の対応結果にある。`CHANGELOG.md` は変えていない。
- `_ASSUMPTION_:` `.agents/sidecars/` と `.agents/workflows.json` は、公式の文書で作業ツリーから読むとの明記が弱く、安全な側に倒して足した。
- 残る注意: 保護するディレクトリが前からリンクのとき、リンク先のファイルの変化を見つけないことがある（今までの対象も同じ）。`AGENTS.override.md`・`CLAUDE.local.md` と下の階層の `AGENTS.md`・`CLAUDE.md` は指示だけのファイルで範囲の外のため足していない。守るかは別に決める。
- 残る注意: `.mcp.json` などの差分は止めた記録に残る。認証情報の既知の形は伏せるが、独自の名前の `env` の値は伏せない（`opencode.json` と同じ）。
- 作業用の `tmp/apply.py` が project の worktree に残っている（削除に承認が要るため）。commit の対象外で、消してよい。
- 適用外の検証: `npm run validate:history-links`（project の `package.json` に `validate:history-links` の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-29PN` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                            | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | -------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-29PN` | `cli`      | `feature/next-0230` | `feature/guard-agent-hook-directories` | merged    | not applicable | `ad04c56d04c872fee179a027240e9e2da9a17777` | 2026-12-27T19:57:09.686Z |
| `prj-0001:PJR-29PN` | `vscode`   | `develop`           | `feature/guard-agent-hook-directories` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T19:57:09.686Z |

<!-- markdownlint-enable MD013 -->
