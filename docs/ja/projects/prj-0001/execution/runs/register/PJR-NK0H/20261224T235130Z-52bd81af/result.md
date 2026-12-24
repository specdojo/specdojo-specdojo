---
specdojo:
  id: prj-0001:xer-pjr-nk0h-20261224t235130z-52bd81af
  type: exec-result
  task_id: PJR-NK0H
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-NK0H/20261224T235130Z-52bd81af/plan.md
  started_at: "2026-12-24T23:51:42.923Z"
  completed_at: "2026-12-24T23:58:24.013Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- command-reference-exec の日英で、`exec run --register` の段落と `exec validate` の長い文を箇条書きと表に分け、別コマンド専用のオプション 4 件を exec release・exec resume・exec unblock（新設）の節へ移した。元の事実 40 件が日本語版に残っていることを目で照合した。変更ファイル: cli:docs/ja/specdojo/references/command-reference-exec.md, cli:docs/ja/specdojo/references/command-reference.md, cli:docs/en/specdojo/references/command-reference-exec.md, cli:docs/en/specdojo/references/command-reference.md, docs/ja/projects/prj-0001/controls/project-register/pjr-nk0h-command-reference-exec-readability.md

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/en/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更

## 3. 申し送り

- 事実の確認: 日本語版の元の文を条件・既定値・終了コードなどの単位に分け、変更後の文と 1 件ずつ目で照合した。`--register` の段落 19 件、`exec validate` の段落 17 件、移したオプションの説明 4 件の合計 40 件がすべて残っている。英語版は同じ構成で書き直した。
- 実装に合わせて直した所: `exec validate` の対象外の一覧に、`cli:src/exec/validate-records.ts` の `missingRunRecords` が報告しない 2 つ（試行を別の run に分けていた旧い Job の run、result が `execution: human` で result だけがある run）を足した。
- CHANGELOG に書く事項: コマンドリファレンス（exec）で、`exec run --register` の動きと `exec validate` の対象外の条件を箇条書きと表に分け、`exec release`・`exec unblock`・`exec resume` だけのオプションを各コマンドの節へ移した。
- 統合の後に、オーケストレーターが `docs:build` と採点を確かめる。
- 作業用の `tmp/nk0h.py` と `tmp/nk0h-hash.py` は、削除が許可されず worktree に残っている。どちらも実行しておらず、commit の対象外。worktree の撤去で消える。
- 適用外の検証: `npm run validate:history-links`（個票のある project リポジトリの package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-NK0H` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-NK0H` | `cli`      | `feature/post-0200-fixes-2` | `exec/prj-0001-PJR-NK0H` | merged    | not applicable | `57025d7c9867f772c6782c3ebb22328a82e98155` | 2026-12-24T23:59:07.349Z |
| `prj-0001:PJR-NK0H` | `vscode`   | `develop`                   | `exec/prj-0001-PJR-NK0H` | unchanged | not applicable | not applicable (no changes)                | 2026-12-24T23:59:07.349Z |

<!-- markdownlint-enable MD013 -->
