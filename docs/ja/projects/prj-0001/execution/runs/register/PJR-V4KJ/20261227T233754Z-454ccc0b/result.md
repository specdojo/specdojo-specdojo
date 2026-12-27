---
specdojo:
  id: prj-0001:xer-pjr-v4kj-20261227t233754z-454ccc0b
  type: exec-result
  task_id: PJR-V4KJ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-V4KJ/20261227T233754Z-454ccc0b/plan.md
  started_at: "2026-12-27T23:38:06.795Z"
  completed_at: "2026-12-27T23:52:08.342Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- hook の比較で、lefthook の実行ファイルのパス 2 行だけの変化を、新しいパスが agent の作業ツリーの外にあり、中身が起動前の主の作業ツリーの実体と同じときに限って止めないようにした（案 2）。ほかの変化と版の違いは今までどおり止める。実物の lefthook を使う統合テスト 14 件を足し、日英のガイドと個票を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 変更
- `cli:src/exec/agent-git-state.ts`: 変更
- `cli:src/exec/lefthook-hook-path.ts`: 追加
- `cli:tests/src/exec/agent-git-state-lefthook.integration.test.ts`: 追加

## 3. 申し送り

- lefthook の版が違う場合は、今までどおり止める。版をまたぐとパスのほかの行も変わることがあり agent の書き換えと区別できず、パスの 2 行だけの違いでも指す先の実体の中身が違い、信頼できる実体と確かめられないため。
- CHANGELOG に書く事項（不具合修正）: lefthook を使うリポジトリで run を並べると、別の作業ツリーからの hook の入れ直しを agent の変更と誤り、`agent-git-state-write`（`hooks`）で止まる問題を直しました。hook の中の lefthook の実行ファイルのパスだけが変わり、新しいパスの中身が主の作業ツリーの実行ファイルと同じで、agent の作業ツリーの外にあるときは止めません（PJR-V4KJ）。
- 誤って止まる場面が残る: 入れ直した作業ツリーが比較の前に片付いた、主の作業ツリーに lefthook が無いか版が違う、パスに空白などを含む、主の作業ツリーで動かす in-place の実行。原因を確かめて `--resume` で再開する。
- 守りの残り: agent が作業ツリーの外の書ける場所（`/tmp` など）に同じ中身の写しを同じ形のパスで置いて hook を向け直すと通り、比較の後に写しが差し替わっても検知しない。ガイドの「検知できない変更」に書いた。
- `hotfix/0.22.2` へ commit を写すときは、`cli:src/exec/agent-git-state.ts` と exec 設定ガイドが衝突しうる。周りの行に 0.22.0 より後に加わった比較（`info`・`index`・`git-dir`）がある。英語版ガイドの `source_hash` は、写した先の日本語版から計算し直す。
- 英語版ガイドの `source_hash` は、直した後の日本語版のハッシュに更新した。直す前の英語版が最新だったかは確かめていない。
- 作業用の `tmp/edit-v4kj.py`（未実行）と `tmp/catalog.log` が project の worktree に残っている。`rm` に承認が要り消せなかった。commit の対象外。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-V4KJ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-V4KJ` | `cli`      | `feature/next-0230` | `feature/parallel-run-lefthook-hook-drift` | merged    | not applicable | `cf0f1a14e1aebd6c8fe5768b4014ab602c5c45a7` | 2026-12-27T23:52:40.679Z |
| `prj-0001:PJR-V4KJ` | `vscode`   | `develop`           | `feature/parallel-run-lefthook-hook-drift` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T23:52:40.679Z |

<!-- markdownlint-enable MD013 -->
