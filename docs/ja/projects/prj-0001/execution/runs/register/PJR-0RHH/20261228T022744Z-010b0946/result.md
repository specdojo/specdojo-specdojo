---
specdojo:
  id: prj-0001:xer-pjr-0rhh-20261228t022744z-010b0946
  type: exec-result
  task_id: PJR-0RHH
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0RHH/20261228T022744Z-010b0946/plan.md
  started_at: "2026-12-28T02:36:48.006Z"
  completed_at: "2026-12-28T03:26:57.494Z"
  agent: terra-executor
---

# Edit Result

## 1. 実施内容

- 個票の対応結果と累積差分の整合を確認した。指定テストは前回の実行で通過済み。

## 2. 変更ファイル

- `cli:docs/en/specdojo/rulebooks/cop-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/cop-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/dmd-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/imp-business-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/imp-operations-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/mtp-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/opd-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/opr-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/otp-index-rulebook.md`: 変更
- `cli:docs/en/specdojo/rulebooks/otp-rulebook.md`: 変更
- `cli:docs/en/specdojo/samples/cop-index-sample.md`: 変更
- `cli:docs/en/specdojo/samples/imp-business-sample.md`: 変更
- `cli:docs/en/specdojo/samples/imp-operations-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opr-access-control-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opr-backup-restore-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opr-batch-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opr-change-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opr-incident-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opr-monitoring-sample.md`: 変更
- `cli:docs/en/specdojo/samples/opr-support-sample.md`: 変更
- `cli:docs/en/specdojo/samples/otp-index-sample.md`: 変更
- `cli:docs/en/specdojo/templates/opr-template.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/atc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cop-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/cop-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/dmd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/etc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-business-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/imp-operations-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/itc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/mtp-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/opd-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/opr-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/otp-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/otp-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/stc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/rulebooks/utc-index-rulebook.md`: 変更
- `cli:docs/ja/specdojo/samples/cop-index-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/imp-business-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/imp-operations-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/opr-access-control-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/opr-backup-restore-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/opr-batch-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/opr-change-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/opr-incident-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/opr-monitoring-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/opr-support-sample.md`: 変更
- `cli:docs/ja/specdojo/samples/otp-index-sample.md`: 変更
- `cli:docs/ja/specdojo/templates/opr-template.md`: 変更
- `cli:tests/docs/specdojo/english-docs-japanese.test.ts`: 変更

## 3. 申し送り

- CHANGELOG の Fixed 文案: 影響調査・切替・運用の型の列名、見出し、対象名の規則と sample の矛盾を修正した。既存の影響調査と切替計画は新しい列名・見出しに合わせる必要がある。対象名の規則の変更自体は既存 ID の改名を求めない。
- recipe の要否は後続の判断に委ね、不足する template は型の確定後に追加する。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links が定義されていない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-0RHH` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                        | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ---------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-0RHH` | `cli`      | `feature/next-0230` | `feature/kata-pre-confirm-fixes-3` | merged    | not applicable | `b238415092bb9bd92fc9cef7e53457358585cb8f` | 2026-12-28T03:27:28.838Z |
| `prj-0001:PJR-0RHH` | `vscode`   | `develop`           | `feature/kata-pre-confirm-fixes-3` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T03:27:28.838Z |

<!-- markdownlint-enable MD013 -->
