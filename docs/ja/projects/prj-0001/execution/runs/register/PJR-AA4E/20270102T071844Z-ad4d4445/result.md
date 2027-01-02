---
specdojo:
  id: prj-0001:xer-pjr-aa4e-20270102t071844z-ad4d4445
  type: exec-result
  task_id: PJR-AA4E
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AA4E/20270102T071844Z-ad4d4445/plan.md
  started_at: "2027-01-02T07:22:08.383Z"
  completed_at: "2027-01-02T07:35:33.532Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- `message read` が、返事の根拠の要点（項目は題・状態・結論、文書は題とパス）を、読む時点の根拠のリポジトリの Git から取って本文の前に出すようにした。読めないとき・送った後に状態が変わったときの表示、無害化と長さの上限、テスト 4 件を足し、下書きの置き場 `tmp/` をリファレンスの日英に書いた。本文と統括の skill に入れる文は、案を個票に書いた。テストと型の検査は executor では実行しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: 変更
- `cli:src/coordinator/approval.ts`: 変更
- `cli:src/orchestrator/message-basis.ts`: 変更
- `cli:src/orchestrator/message-view.ts`: 変更
- `cli:src/orchestrator/message.ts`: 変更
- `cli:src/orchestrator/messages/en.ts`: 変更
- `cli:src/orchestrator/messages/ja.ts`: 変更
- `cli:tests/src/orchestrator/message.integration.test.ts`: 変更

## 3. 申し送り

- specdojo-orchestrator が反映する案: 個票 PJR-AA4E の「置き場の案」にある、`.agents/specdojo-orchestrator.agent.md` の「統括との伝言」の「読む」の置き換えと「下書きの置き場」の追加（反映の後に `npm run orchestrator:sync`）、`templates/coordinator/skills/coordinator-orchestrator/SKILL.md` のコマンドの例と箇条の追加。
- 足した統合テスト 4 件（`cli:tests/src/orchestrator/message.integration.test.ts`）は executor では実行していない。親の検証の `cli:test-integration` と `cli:typecheck` で確かめる。
- 表示の範囲: 文書の題は Markdown の H1 だけから取り、YAML などでは題を取れないと示す。文書が送った後に書き換わったかは示さない。
- `specdojo init` が利用者の `.gitignore` に `tmp/` を足すかは、この項目では変えていない。`tmp/` を Git の対象外にしていない project では、下書きを誤って commit しないよう注意が要る。
- 作業用の `tmp/apply.py` が project の worktree に残っている（削除のコマンドが許可されなかった）。`tmp/` は commit の対象外で、消してよい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-AA4E` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch              | exec branch                     | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------------- | ------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-AA4E` | `cli`      | `feature/orchestrator-messages` | `feature/message-basis-summary` | merged    | not applicable | `878666659d5f2005594d2bafaa406296eb93997d` | 2027-01-02T07:36:09.230Z |
| `prj-0001:PJR-AA4E` | `vscode`   | `develop`                       | `feature/message-basis-summary` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T07:36:09.230Z |

<!-- markdownlint-enable MD013 -->
