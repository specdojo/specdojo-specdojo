---
specdojo:
  id: prj-0001:xer-pjr-ek56-20261217t121202z-e5bfcd27
  type: exec-result
  task_id: PJR-EK56
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-EK56/20261217T121202Z-e5bfcd27/plan.md
  started_at: "2026-12-17T12:12:13.206Z"
  completed_at: "2026-12-17T12:21:51.606Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 標準とガイドを、保護の例外を置かない方式にそろえた。標準は統合・保護・sync の決まりをサービス名に依存しない言葉で書き、サーバー側の強制を必須条件にした。ガイドは bypass actor の記述を外し、`develop` から切った feature の上で exec を流して Pull Request で統合する手順と、sync の取り込みの節を足した。採点の major 5 件と minor 15 件に対応した。手順は実装を読んで確かめ、通しの実行はしていない。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/branch-workflow-guide.md`: 変更
- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 変更

## 3. 申し送り

- 作業 3（標準とガイドの採点のやり直し、差分の確認、`develop` への取り込み）は executor が実行できないため open のまま残した。
- 手順は `src/exec/run/`・`src/exec/repo-integration.ts`・`src/shared/register-merge.ts`・`src/git/guarded-push.ts` を読んで確かめた。一時リポジトリでの試行は権限で実行できず、実際のリモートと agent を使った通しの実行はしていない。試行用の `tmp/ek56/trial.sh` が worktree に残っている（commit 対象外）。
- 判断が要る点: `--post-review`（`run.register_post_review`）は Pull Request の統合より前に項目を `done` にし得る。Schedule のタスクの `complete` も feature への統合の直後に共有され、他の利用者の手元で後続タスクが先に実行できる状態になり得る。ガイドには注意として書いた。実装で変えるかを決める。
- `--integration-branch` は register の worktree 実行だけで使える。Schedule のタスクではプロダクトの統合先を実行ごとに変えられないため、ガイドでは `branch-only` を案内した。
- 例外を置かない決定と両立しないため、ガイドの緊急時に管理者の bypass で merge する手順を外し、承認を待つ形にした。標準の「未 push の commit がない」も、sync とリモートの取り込みの merge だけを許す条件に変えた。確認してほしい。
- ほかの文書の食い違い（未修正）: `exec-worktree-guide` の「標準手順」、`register-operation-guide` の「専用ブランチへの同期（v0.10.0）」と「専用ブランチを `register_sync` から `sync` へ移し替える」、オーケストレーターの本文（`cli:templates/` の各環境と `.agents/` などの写し）、`specdojo-exec-in-session` の skill、`pm-orchestrator-playbook` の `handoff` の記帳。詳細は個票の対応結果にある。
- CHANGELOG に書く事項（区分: 変更）: Git ブランチ運用標準とブランチワークフローガイドを、保護の例外を置かない方式にそろえました。複数人で運用する統合ブランチと `main` は、直接の push の禁止・作成者以外の承認・検査の合格をサーバー側で強制します。`exec` の成果は `develop` から切った feature の上で実行し、Pull Request で統合します。専用の GitHub App や service account を bypass actor にする手順は廃止しました。設定済みの場合は bypass の登録を外してください。プロダクトリポジトリの `develop` 1 本は推奨とし、プロダクト側の決まりがあればそれに従います（PJR-EK56）。
- `sync` の自動の取り込みを `exec run --register --worktree` 以外へ広げる作業は別の項目で行い、標準とガイドの該当箇所もそこで直す。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script がない）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-EK56` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-EK56` | `cli`      | `feature/prj-0001/branch-protection-docs` | `exec/prj-0001-PJR-EK56` | merged    | not applicable | `64e784191dd972c4d7875ffab178512aa37544d6` | 2026-12-17T12:22:26.146Z |
| `prj-0001:PJR-EK56` | `vscode`   | `develop`                                 | `exec/prj-0001-PJR-EK56` | unchanged | not applicable | not applicable (no changes)                | 2026-12-17T12:22:26.146Z |

<!-- markdownlint-enable MD013 -->
