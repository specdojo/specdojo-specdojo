---
specdojo:
  id: prj-0001:xer-pjr-3wfm-20261222t140138z-9553f6cf
  type: exec-result
  task_id: PJR-3WFM
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3WFM/20261222T140138Z-9553f6cf/plan.md
  started_at: "2026-12-22T14:01:49.956Z"
  completed_at: "2026-12-22T14:08:10.861Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `gitResult` と `gitResultAsync` が git に `LANGUAGE=C` を渡すようにし、表示が英語以外の環境でも一時的な失敗を再試行するようにした。模擬の git を使う単体テストを足し、再試行の 2 件が直す前に落ち、直した後に通ることを確かめた。変更ファイルは `cli:src/shared/git.ts`、`cli:tests/src/shared/git.test.ts`、個票 PJR-3WFM。

## 2. 変更ファイル

- `cli:src/shared/git.ts`: 変更
- `cli:tests/src/shared/git.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（区分: 不具合修正）: git の表示が英語以外の環境で、git の一時的な失敗（dubious ownership・not a git repository）を見分けられず、再試行せずに失敗する問題を直しました。SpecDojo が再試行付きで起動する git の表示は英語になります。日本語のファイル名などの文字の扱いは変わりません（PJR-3WFM）。
- 調査の結果: `isGitDubiousOwnership`・`isGitNotRepositoryWithGitMetadata`・`transientGitFailureReason` を使うのに `gitResult`・`gitResultAsync` を通らない git の起動は `cli:src` に無い（`src/exec/worktree.ts` は再公開のみ）。
- 残る影響: `LANGUAGE=C` は git が起動する hook にも引き継がれるため、`LANGUAGE` に従う hook の表示は英語になる。`LC_ALL`・`LC_CTYPE`・`LANG` は変わらない。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-3WFM` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                              | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-3WFM` | `cli`      | `feature/prj-0001/git-transient-failure-locale` | `exec/prj-0001-PJR-3WFM` | merged    | not applicable | `e76b41b0fe66b0804b9222adc2d20d86351cf6b5` | 2026-12-22T14:09:08.278Z |
| `prj-0001:PJR-3WFM` | `vscode`   | `develop`                                       | `exec/prj-0001-PJR-3WFM` | unchanged | not applicable | not applicable (no changes)                | 2026-12-22T14:09:08.278Z |

<!-- markdownlint-enable MD013 -->
