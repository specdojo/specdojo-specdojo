---
specdojo:
  id: prj-0001:xer-pjr-30pq-20261218t225013z-d1c690e2
  type: exec-result
  task_id: PJR-30PQ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-30PQ/20261218T225013Z-d1c690e2/plan.md
  started_at: "2026-12-18T22:50:21.603Z"
  completed_at: "2026-12-18T23:13:30.575Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- 版・ビルド更新の検出、カーソルを保持する監視再起動、待ち受けでの単発通知、任意の agent 再起動を実装。テスト、コマンド文書、個票を更新した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference.md`: 変更
- `cli:src/commands/orchestrator.ts`: 変更
- `cli:src/orchestrator/attach-watch-process.ts`: 変更
- `cli:src/orchestrator/attach-watch.ts`: 変更
- `cli:src/orchestrator/attach.ts`: 変更
- `cli:tests/src/orchestrator/attach.test.ts`: 変更
- `cli:src/orchestrator/attach-version.ts`: 追加
- `cli:tests/src/orchestrator/attach-version.test.ts`: 追加
- `cli:tests/src/orchestrator/attach-watch.test.ts`: 追加

## 3. 申し送り

- CHANGELOG 文案: orchestrator attach が specdojo の版更新・同じ版番号でのビルド更新を検出し、既読カーソルと会話を保って監視を再起動する。待ち受けに更新前後の版と指示本文の更新条件を1回通知する。Claude・OpenCode では --restart-on-update により待ち受け時だけ agent を --continue で再起動できる。
- --restart-on-update は Claude・OpenCode に限定。他の provider では起動前にエラーとする。型検査・単体テスト・lint は指定された親 runner の検証に委ねた。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links が存在しない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-30PQ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                       | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ---------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-30PQ` | `cli`      | `feature/prj-0001/attach-version-reload` | `exec/prj-0001-PJR-30PQ` | merged    | not applicable | `025f5d3134eccd9cac1936504d2130bee4f887ad` | 2026-12-18T23:21:59.536Z |
| `prj-0001:PJR-30PQ` | `vscode`   | `develop`                                | `exec/prj-0001-PJR-30PQ` | unchanged | not applicable | not applicable (no changes)                | 2026-12-18T23:21:59.536Z |

<!-- markdownlint-enable MD013 -->
