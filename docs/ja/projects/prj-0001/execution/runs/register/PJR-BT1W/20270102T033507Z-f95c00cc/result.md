---
specdojo:
  id: prj-0001:xer-pjr-bt1w-20270102t033507z-f95c00cc
  type: exec-result
  task_id: PJR-BT1W
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-BT1W/20270102T033507Z-f95c00cc/plan.md
  started_at: "2027-01-02T03:35:15.436Z"
  completed_at: "2027-01-02T04:01:46.401Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- CLI に `specdojo exec records audit --base &lt;ref&gt;` を足し、基準の commit と今の内容を比べて、CLI を通さない書き換え・削除と event の無い変更を示せるようにした。prj-0001 では、2026-12-31 の統合先を基準にして違反 0 件（約 10 秒）、最初の commit を基準にして 3 件（約 28 秒）で、誤検知は無かった。足したテストは executor では流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:CHANGELOG.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/en/specdojo/references/command-reference.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/exec/records-prune.ts`: 変更
- `cli:src/register/events.ts`: 変更
- `cli:src/shared/agent-role.ts`: 変更
- `cli:tests/src/commands/agent-role-guard.test.ts`: 変更
- `cli:tests/src/shared/command-shape.snapshot.json`: 変更
- `cli:src/exec/records-audit-events.ts`: 追加
- `cli:src/exec/records-audit-history.ts`: 追加
- `cli:src/exec/records-audit-register.ts`: 追加
- `cli:src/exec/records-audit-types.ts`: 追加
- `cli:src/exec/records-audit.ts`: 追加
- `cli:tests/src/exec/records-audit.integration.test.ts`: 追加

## 3. 申し送り

- 計測用の一時ファイルが cli の tmp/bt1w/（Git の管理外）に残っている。executor の権限で rm が拒否されたため、人か runner が消す。
- PJR-56WX・PJR-6J3D・PJR-9T1P の「入力」は、過去の executor の応答の公開で event なしに変わっている。記録を補うか、そのまま認めるかを決める。
- executor が「概要」「入力」を直すと event なしの変更になる。plan の共通規約で触らないよう案内するか、公開の段で記帳するかを別の項目で検討する。
- project リポジトリにはリリースのタグが無い。リリースごとに、検査の基準にする commit を決める必要がある。
- nfr-integrity と sac-integrity の文を直す別の項目で、SAC-INT-07・SAC-INT-08 の確かめる手段に exec records audit を書くとよい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-BT1W` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch                      | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | -------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-BT1W` | `cli`      | `feature/acceptance-checks` | `feature/audit-record-integrity` | merged    | not applicable | `ac0cc9c5c20c6f508d06728469db353981e2880a` | 2027-01-02T04:02:17.868Z |
| `prj-0001:PJR-BT1W` | `vscode`   | `develop`                   | `feature/audit-record-integrity` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T04:02:17.868Z |

<!-- markdownlint-enable MD013 -->
