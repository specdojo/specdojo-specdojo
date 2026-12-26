---
specdojo:
  id: prj-0001:xer-pjr-9qks-20261225t232543z-a227c741
  type: exec-result
  task_id: PJR-9QKS
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-9QKS/20261225T232543Z-a227c741/plan.md
  started_at: "2026-12-25T23:26:00.003Z"
  completed_at: "2026-12-26T00:14:01.183Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 週報の 3 つの決定と、記録が読めないときの扱いを設計 3 件に反映した。Job の定義の差分案、`grade-stale` の確認結果、ファイル名をそろえる案は個票に書いた。再開後は、仮の週報が無くなったことを確かめ、個票の「残ること」から該当の項目を消し、作業内容をすべて `done` にした。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/030-business-model/bps-reporting-consistency-delegation.md`: 変更
- `cli:docs/ja/product/010-business-specs/040-user-interface-model/bds-progress-report.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-job-execution.md`: 変更

## 3. 申し送り

- 保護された設定の変更案: `docs/ja/projects/prj-0001/jobs/job-weekly-report.yaml` に、agent の指名（`sonnet-executor`・`sonnet-reporter`）、統合前の review（`opus-review-executor`・`sonnet-reporter`）、記録が読めないときに `incomplete` で終える指示、登録簿の件数と主な項目の置き場所、採点の結果が無いことを理由に `grade-stale` としない review への指示を足す。`git apply` に渡せる差分は個票 PJR-9QKS の「Job の定義の差分の案」にある。利用者の承認を得て適用する。
- 案を適用した後、過ぎた週で 1 回流し、review の判定と統合を確かめる。壊れた記録で `incomplete` になるかも確かめる。どちらも実際の agent が要るため未確認である。
- review を付けた Job が失敗すると、Run は古い commit の worktree に残り、再実行もその worktree を使うため、直した記録が見えない。帳票仕様では、worktree を破棄してから再実行するとした。コードを読んだ判断で、試していない。
- 週報のファイル名の形は、カタログを rulebook に合わせるのがお勧め。`dct-project-management.yaml` の `instance_id_pattern` を `pr-{yyyy}-{mm}-{dd}-{nn}` に、`note` を報告期間の終了日と連番の説明に変える。`cli` の `dct-project-management-template.yaml` と `dct-rulebook` の例も日英で直す。今回は案だけで変えていない。
- `_ASSUMPTION_:` 件数は「完了事項」の表の前に置き、完了は `done`・`decided`、保留は `waiting`・`deferred` とし、`rejected` は数えない。主な項目は期間内に状態が変わったものに限る。`noop` で報告が無い週は手で報告を作る。違う場合は帳票仕様を直す。
- PM が週報を確認する経路は未決のまま。統合前の review は agent の判定なので、`bps-reporting-consistency-delegation` の未決事項に残した。定期起動の有効化（PJR-3TMC）の前に決める。
- worktree の `tmp/9qks/` に確認用の 2 ファイル（`check.ts`・`job-weekly-report.yaml`）が残っている。commit の対象外で、worktree の撤去とともに消えてよい。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-9QKS` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch      | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ----------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-9QKS` | `cli`      | `feature/day-1226-docs` | `exec/prj-0001-PJR-9QKS` | merged    | not applicable | `8f025f3ce57b27e53dad9dd5d82ca65d991ad053` | 2026-12-26T00:15:24.102Z |
| `prj-0001:PJR-9QKS` | `vscode`   | `develop`               | `exec/prj-0001-PJR-9QKS` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T00:15:24.102Z |

<!-- markdownlint-enable MD013 -->
