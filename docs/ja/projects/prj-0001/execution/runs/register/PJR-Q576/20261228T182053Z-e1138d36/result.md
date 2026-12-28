---
specdojo:
  id: prj-0001:xer-pjr-q576-20261228t182053z-e1138d36
  type: exec-result
  task_id: PJR-Q576
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-Q576/20261228T182053Z-e1138d36/plan.md
  started_at: "2026-12-28T18:21:08.200Z"
  completed_at: "2026-12-28T18:34:14.912Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- CI 検査待機の再試行と取り消し判定を修正し、回帰テスト・日英文書・連携仕様・個票を更新した。全件テストと lint は指定された親検証に委ねる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:src/git/github-checks.ts`: 変更
- `cli:tests/src/git/github-checks.test.ts`: 変更

## 3. 申し送り

- 変更ファイル：cli:src/git/github-checks.ts、cli:tests/src/git/github-checks.test.ts、cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml、cli:docs/ja/specdojo/references/command-reference-orchestrator.md、cli:docs/en/specdojo/references/command-reference-orchestrator.md、project の個票 pjr-q576-wait-checks-transient-and-cancelled.md。result は編集していない。
- 判定方針：同じ SHA の別ブランチの検査も残す。同じ workflow ID・ブランチの最新実行が、より大きい run number で成功した場合だけ、古い cancelled と対応する check suite の cancelled check run を除外する。単独の取り消しと Runner の割り当て失敗を含む実際の失敗は維持する。
- CHANGELOG に書く事項：wait-checks と guarded-push --wait-checks が一時的な通信失敗を再試行し、同じ workflow・ブランチの新しい成功実行に置き換えられた古い取り消しで失敗しなくなった。認証エラー・単独の取り消し・実際の検査失敗は引き続き停止する。
- カタログ検証は終了コード 0。設定のプロダクト参照先と worktree の配置が異なるため、`based_on` の参照文書を見つけられない警告が出た。設定変更は行っていない。全件テスト・lint・型検査は親 runner が実行する。
- 適用外の検証: `npm run validate:history-links`（個票を変更した project リポジトリの package.json に validate:history-links script がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-Q576` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                   | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | --------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-Q576` | `cli`      | `feature/next-0230` | `feature/wait-checks-transient-and-cancelled` | merged    | not applicable | `e5ca3467f2dbabcda8cedeee1524d64d5eb91403` | 2026-12-28T18:34:50.169Z |
| `prj-0001:PJR-Q576` | `vscode`   | `develop`           | `feature/wait-checks-transient-and-cancelled` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T18:34:50.169Z |

<!-- markdownlint-enable MD013 -->
