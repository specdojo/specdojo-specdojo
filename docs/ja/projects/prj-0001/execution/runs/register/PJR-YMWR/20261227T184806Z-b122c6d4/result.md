---
specdojo:
  id: prj-0001:xer-pjr-ymwr-20261227t184806z-b122c6d4
  type: exec-result
  task_id: PJR-YMWR
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-YMWR/20261227T184806Z-b122c6d4/plan.md
  started_at: "2026-12-27T18:48:31.210Z"
  completed_at: "2026-12-27T18:58:37.811Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Dev Container の差分の比較で、provider の選んだ順を mount の並びから復元するようにした。前の版の固定の順に合わせた写しと「残す」の記録にも新しい注意を出さない。順を変えた組み合わせのテストを追加した。テストの実行は親の検証による。

## 2. 変更ファイル

- `cli:src/update/generated-drift.ts`: 変更
- `cli:tests/src/update/generated-drift.test.ts`: 変更

## 3. 申し送り

- 並びの扱い: 選んだ順を復元して比べる方法を選んだ。書き出す並びを決まった順にそろえると、選んだ順のまま導入済みのリポジトリで差分の注意が残るため。前の版の固定の順の描画とも比べ、更新済みの写しと「残す」と記録した写しに新しい注意を出さない。
- CHANGELOG に書く事項（区分: Fixed）: `init --devcontainer` で provider を `codex,claude` のような順で選ぶと、導入の直後から `.devcontainer/` のファイルに差分の注意が出る不具合を直しました。どの順で選んでも出なくなります。
- 未確認: `init` と `update --files-only` を続けて流す確かめはしていない。テストは比較の関数を対象にし、3 つ以上を選ぶ順は代表だけを確かめる。
- 使い捨てのファイル `cli:tmp/ymwr-check.ts` は、削除のコマンドが許可されず残った。中身は空にしてあり、`.gitignore` の対象で commit には入らない。worktree の片付けで消えなければ手で削除する。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links の script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-YMWR` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                                 | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-YMWR` | `cli`      | `feature/next-0230` | `feature/devcontainer-drift-provider-order` | merged    | not applicable | `75df9db07e0e142c7582683f5051cbd373810b4c` | 2026-12-27T18:59:04.240Z |
| `prj-0001:PJR-YMWR` | `vscode`   | `develop`           | `feature/devcontainer-drift-provider-order` | unchanged | not applicable | not applicable (no changes)                | 2026-12-27T18:59:04.240Z |

<!-- markdownlint-enable MD013 -->
