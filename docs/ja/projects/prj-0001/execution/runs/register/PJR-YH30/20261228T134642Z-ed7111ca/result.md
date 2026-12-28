---
specdojo:
  id: prj-0001:xer-pjr-yh30-20261228t134642z-ed7111ca
  type: exec-result
  task_id: PJR-YH30
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-YH30/20261228T134642Z-ed7111ca/plan.md
  started_at: "2026-12-28T13:49:42.848Z"
  completed_at: "2026-12-28T16:42:40.932Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 負荷で揺れる 6 本のテストの理由を調べて直した。どれもテストの側の問題で、製品は確認済みのブランチ名を覚えて Git の起動を減らす 1 か所だけを変えた。CPU の負荷を掛けて 6 本を 10 回ずつ流し、860 件すべて通過した。targets の宣言は無い。確かめた成果物は個票と cli の 7 ファイル（src/shared/register-branch.ts、vitest.integration.config.ts、tests の 5 ファイル）。全件のテストと lint は未実行で、親の検証に任せる。

## 2. 変更ファイル

- `cli:src/shared/register-branch.ts`: 変更
- `cli:tests/helpers/git-environment.ts`: 変更
- `cli:tests/repo/vitest-config.test.ts`: 変更
- `cli:tests/src/exec/register-plan-escape.test.ts`: 変更
- `cli:tests/src/git/agent-file-survey.integration.test.ts`: 変更
- `cli:tests/src/register/sync-branches.integration.test.ts`: 変更
- `cli:vitest.integration.config.ts`: 変更

## 3. 申し送り

- 統合テストの実行中に、本物のプロジェクトの .git/specdojo/register-changes/prj-0001.json を更新しようとした警告が 2 回出た。テストが利用者のリポジトリに触れている疑いがあるため、別の項目での調査を勧める。
- register-pipeline-e2e-runs・register-resume-guard・watch-coexist・change-scope の統合テストは、個別に 30 秒の上限を書いており、今回の 90 秒が効かない。同じ理由で落ちたら見直す。
- register-plan-escape の失敗のときに、一時ディレクトリの親をリポジトリに見せたものは特定できていない（環境の制限で /tmp の一覧を見られなかった）。テストは影響を受けない形に直した。
- 落ちたテストだけを流し直す仕組みは、今は入れないことを推奨する。利点は、変更と関係しない失敗で run が止まらず、流し直しが短く済むこと。欠点は、変更が持ち込んだたまに起きる不具合を合格にしてしまうこと。直した後も週に 2 回以上 run を止めるなら起票する。詳細は個票の対応結果に書いた。
- 負荷の確認: 16 CPU で CPU を使い続けるプロセスを並べ、4 並列で流した。直す前は 84 件中 2 件が 30 秒で時間切れ。起動の削減と 90 秒の後は、load 52 で 5 本が 10 回とも通過し、agent-file-survey は 2 回が 300 秒で時間切れ。4 列に分けた後は、load 33 で 6 本 10 回の 860 件が通過し、load 53 で agent-file-survey の 10 回も通過（最長 53 秒）。
- 作業用のファイルが cli の worktree の tmp/yh30/ に残っている。削除が許可されなかったためで、commit の対象には入らない。worktree とともに消してよい。
- 適用外の検証: `npm run validate:history-links`（プロジェクトのリポジトリの package.json に validate:history-links の script が無い。個票の参照は wikilink だけで書いた）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-YH30` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                    | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-YH30` | `cli`      | `feature/next-0230` | `feature/load-sensitive-tests` | merged    | not applicable | `eb29e52c296d4f35851f5d6f8d9265f7fbd14aa8` | 2026-12-28T16:43:11.647Z |
| `prj-0001:PJR-YH30` | `vscode`   | `develop`           | `feature/load-sensitive-tests` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T16:43:11.647Z |

<!-- markdownlint-enable MD013 -->
