---
specdojo:
  id: prj-0001:xer-pjr-fcg1-20261226t065719z-0fb45ace
  type: exec-result
  task_id: PJR-FCG1
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-FCG1/20261226T065719Z-0fb45ace/plan.md
  started_at: "2026-12-26T06:57:30.228Z"
  completed_at: "2026-12-26T07:10:21.130Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 採点の指示に載せる前回の指摘を、応答の検査が受け付ける観点のものに限った。適用外で除いた指摘は `previous_findings.not_applicable` に観点ごとの件数を残し、標準エラーに警告する。テスト 5 件を追加し、日英のコマンドリファレンス、schema、個票を更新した。実際の採点はオーケストレーターが行う。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/specdojo/schemas/v1/grade-result.schema.yaml`: 変更
- `cli:src/grade/apply.ts`: 変更
- `cli:src/grade/command-plan.ts`: 変更
- `cli:src/grade/plan.ts`: 変更
- `cli:src/grade/previous-findings.ts`: 変更
- `cli:src/shared/grade-result.ts`: 変更
- `cli:tests/src/grade/grade-locale.test.ts`: 変更
- `cli:tests/src/grade/previous-findings.test.ts`: 変更

## 3. 申し送り

- 統合の後に、オーケストレーターが直した版で `command-reference-grade` を `--without-previous-findings` を付けずに採点する。結果が確定することと、`previous_findings.not_applicable` に `vp-ux-user-flow` が 2 件残ることを確かめる（保存済みの結果に該当の指摘が 2 件あることは確認済み）。実データでの `grade plan` の生成は、sandbox で承認が要る操作として止まったため流していない。
- 判断: CLI が機械的に検査する観点（`vp-arc-document-structure`）の前回の指摘も、agent が答えると同じ検査で落ちるため指示に載せないことにした。残っていれば検査が改めて指摘するため、除いた件数には数えない。
- CHANGELOG に書く事項: 区分は Fixed。文案「再採点の指示に、今の文書に適用しない観点の前回の指摘が混ざり、採点が `unknown or non-applicable viewpoint` で確定しないことがあったのを直した。除いた指摘は標準エラーに警告し、観点ごとの件数を grade result の `previous_findings.not_applicable` に残す。」
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に validate:history-links script がない）
- 人の確認が必要: `specdojo grade run（command-reference-grade の採点）`（採点 agent の起動と利用枠の消費を伴うため未実施。完了条件のとおりオーケストレーターが統合後に実行し、結果の確定を確かめる）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-FCG1` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-FCG1` | `cli`      | `feature/completion-rules` | `exec/prj-0001-PJR-FCG1` | merged    | not applicable | `6ca5e76562249aa987485e266a9ddb8f0d7eb6f9` | 2026-12-26T07:11:26.390Z |
| `prj-0001:PJR-FCG1` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-FCG1` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T07:11:26.390Z |

<!-- markdownlint-enable MD013 -->
