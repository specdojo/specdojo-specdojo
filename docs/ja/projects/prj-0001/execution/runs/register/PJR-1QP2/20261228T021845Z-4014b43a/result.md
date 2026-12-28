---
specdojo:
  id: prj-0001:xer-pjr-1qp2-20261228t021845z-4014b43a
  type: exec-result
  task_id: PJR-1QP2
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1QP2/20261228T021845Z-4014b43a/plan.md
  started_at: "2026-12-28T02:19:26.319Z"
  completed_at: "2026-12-28T02:40:08.180Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 文書自身の状態だけの変更を除外する比較を追加し、対象選択・結果検査・レビュー前の再利用・一覧集計・文書サイト表示に適用した。既存の採点記録とハッシュ形式を維持し、確定操作と手動変更の回帰テスト、日英リファレンス、翻訳元ハッシュ、個票の対応結果を更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-grade.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-grade.md`: 変更
- `cli:packages/docs-site/.vitepress/grade-records.ts`: 変更
- `cli:src/dashboard/dashboard.ts`: 変更
- `cli:src/exec/plans-kata-findings.ts`: 変更
- `cli:src/grade/apply.ts`: 変更
- `cli:src/grade/changed-sources.ts`: 変更
- `cli:src/grade/plan.ts`: 変更
- `cli:src/grade/result.ts`: 変更
- `cli:src/grade/target-discovery.ts`: 変更
- `cli:src/grade/targets.ts`: 変更
- `cli:src/kata/confirm.ts`: 変更
- `cli:src/review/grade.ts`: 変更
- `cli:src/shared/grade-result.ts`: 変更
- `cli:tests/packages/docs-site/grade-records.test.ts`: 変更
- `cli:tests/src/dashboard/dashboard-locale.test.ts`: 変更
- `cli:tests/src/grade/changed-sources.test.ts`: 変更
- `cli:tests/src/grade/result.test.ts`: 変更
- `cli:tests/src/kata/confirm.integration.test.ts`: 変更

## 3. 申し送り

- 0.23.0 の CHANGELOG 記載案（Fixed）: 文書自身の `status` だけが変わった場合に、`grade --changed-only` やレビュー前の鮮度判定が採点し直さないよう修正。既存の採点記録を移行せずに再利用し、一覧・集計と文書サイトの表示でも状態だけの変更を内容の変更に数えない。本文やほかのメタ情報の変更は引き続き検出する。個票の「CHANGELOG に書く事項」にも記載済み。
- カタログ検査は終了コード 0。`based_on` の参照先が見つからない警告と、rulebook が宣言していない sample の警告が出た。個票にも記録済み。全件テストと lint は指定された親 runner の検証に委ね、採点そのものは起動していない。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links が定義されていない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-1QP2` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch  | exec branch                               | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------- | ----------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-1QP2` | `cli`      | `feature/next-0230` | `feature/grade-ignore-status-only-change` | merged    | not applicable | `fcebfc6043a196d42bad70291c456306420a5d28` | 2026-12-28T02:40:40.929Z |
| `prj-0001:PJR-1QP2` | `vscode`   | `develop`           | `feature/grade-ignore-status-only-change` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T02:40:40.929Z |

<!-- markdownlint-enable MD013 -->
