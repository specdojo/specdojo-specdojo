---
specdojo:
  id: prj-0001:xer-pjr-733j-20261225t185929z-8621fdd4
  type: exec-result
  task_id: PJR-733J
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-733J/20261225T185929Z-8621fdd4/plan.md
  started_at: "2026-12-25T18:59:39.210Z"
  completed_at: "2026-12-25T19:13:18.831Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 記録が読めず週報を作らずに停止したとき、job run が失敗として残るかは止まり方で分かれることを試行で確かめた。異常終了・result 未記入・`incomplete` の報告は `failed` で再実行でき、result を埋めた正常終了と `complete` の報告は `noop` になって同じ週を再実行できない。結合テスト 5 件を追加し、設計 2 件と個票を結果に合わせ、Job の定義の変更案を個票に書いた。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/040-user-interface-model/bds-progress-report.md`: 変更
- `cli:docs/ja/product/040-system-design/sysd-job-execution.md`: 変更
- `cli:tests/src/exec/job-unreadable-records.integration.test.ts`: 追加

## 3. 申し送り

- 保護された設定の変更案（未適用）: `docs/ja/projects/prj-0001/jobs/job-weekly-report.yaml` の `task` に `agent.executor: sonnet-executor` と `agent.reporter: gemma26-reporter` を加える。`description` には「元にする記録に読めないものがあれば週報を作らず、executor の報告の `completion_status` を `incomplete` とし、読めなかった記録のパスを `final_message` と `handoff` に書く」という指示を加える。全文は PJR-733J の個票の「Job の定義の直し方の案」にある。利用者の承認を得て、PJR-3TMC で定期起動を有効にする前に適用する。
- agent の指名は exec-defaults の medium の割り当てに合わせた仮定であり、適用する人が選び直してよい。指名の無い今の定義は、dry-run で翻訳専用の `gemma26-translator` を選んだ。
- 変更案の適用後に、壊れた記録を置いた使い捨てのリポジトリで実際の AI Agent を 1 回流し、`incomplete` と報告して job run が `failed` になることを人が確かめる。
- agent が指示に反して `complete` と報告すると、変更案の適用後も `noop` になり、同じ週を再実行できない。PJR-68Y6 の判断で `noop` の週も対象に含めて検討する。
- 統合前の review を宣言しても、`noop` は review の前に終わるため検出できない。PJR-3W9E の判断材料にする。
- 適用外の検証: `npm run validate:history-links`（プロジェクトリポジトリの package.json に validate:history-links script が無い）
- 人の確認が必要: `変更案を適用した job-weekly-report を、壊れた記録を置いた使い捨てのリポジトリで実際の AI Agent で実行する`（実際の agent が `incomplete` と報告し、job run が `failed` で残ることを確かめる。保護された設定への変更案の適用と、agent の利用枠が要る）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-733J` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch        | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-733J` | `cli`      | `feature/night-1226-docs` | `exec/prj-0001-PJR-733J` | merged    | not applicable | `ba13c945c0cd1e3913bcac304801b0f5f1f057ee` | 2026-12-25T19:14:16.240Z |
| `prj-0001:PJR-733J` | `vscode`   | `develop`                 | `exec/prj-0001-PJR-733J` | unchanged | not applicable | not applicable (no changes)                | 2026-12-25T19:14:16.240Z |

<!-- markdownlint-enable MD013 -->
