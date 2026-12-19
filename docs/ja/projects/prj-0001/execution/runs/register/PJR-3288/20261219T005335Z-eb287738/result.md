---
specdojo:
  id: prj-0001:xer-pjr-3288-20261219t005335z-eb287738
  type: exec-result
  task_id: PJR-3288
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3288/20261219T005335Z-eb287738/plan.md
  started_at: "2026-12-19T00:55:17.646Z"
  completed_at: "2026-12-19T01:01:28.474Z"
  agent: neon-executor
---

# Edit Result

## 1. 実施内容

- PJR-CTQ6 の決定に従い、cli の `README.md`・`README.ja.md`・`CONTRIBUTING.md`・`.github/PULL_REQUEST_TEMPLATE.md` を更新し、個票の作業内容・対応結果・関連ドキュメントを記録した。`specdojo-vscode` に同じ文が無いことと `tools/release/publish.mjs` への影響がないことを確認し、Prettier・`cli` の `npm run -s lint:md`・`catalog validate` を通した。

## 2. 変更ファイル

- `cli:.github/PULL_REQUEST_TEMPLATE.md`: 変更
- `cli:CONTRIBUTING.md`: 変更
- `cli:README.ja.md`: 変更
- `cli:README.md`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（文案）: `README.md`・`README.ja.md`・`CONTRIBUTING.md`・`.github/PULL_REQUEST_TEMPLATE.md` に、外部からの貢献は Issue のみを受け付け、Pull Request は現時点では受け付けていない方針とその理由を明記しました。
- `specdojo-vscode` 確認結果: `README.md` に「Issue と Pull Request を歓迎します」に相当する文は無く、`README.ja.md`・`CONTRIBUTING.md` は未配置であることを確認済み（`SECURITY.md` の非公開報告の注意書きのみ）。
- 適用外の検証: `npm run validate:history-links`（`project` リポジトリの `package.json` に `validate:history-links` script が存在しないため）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-3288` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                     | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-3288` | `cli`      | `feature/prj-0001/contribution-policy` | `exec/prj-0001-PJR-3288` | merged    | not applicable | `96f1817cbc026cf96df3725f03db4b4e841a5ffd` | 2026-12-19T01:02:01.241Z |
| `prj-0001:PJR-3288` | `vscode`   | `develop`                              | `exec/prj-0001-PJR-3288` | unchanged | not applicable | not applicable (no changes)                | 2026-12-19T01:02:01.241Z |

<!-- markdownlint-enable MD013 -->
