---
specdojo:
  id: prj-0001:xer-pjr-zgdc-20261221t213517z-b146d224
  type: exec-result
  task_id: PJR-ZGDC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ZGDC/20261221T213517Z-b146d224/plan.md
  started_at: "2026-12-21T21:35:34.523Z"
  completed_at: "2026-12-21T21:40:06.398Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- dmd-recipe の変換・除外の確認を分離し、業務上の除外条件を保持する手順に修正した。重複確認を集約し、軽い指摘の後続文書の見直し案内も追加した。個票を更新し、整形・lint・カタログ検証は通過した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/dmd-recipe.md`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（Fixed）: データ移行設計の recipe で、業務上の除外条件を削除させる深掘り手順を修正し、件数・成功条件と検証の重複確認を集約した。変更時に検証計画と当日手順を見直す案内も追加した。
- 関係する単体テストと文書検査は設定済みの親検証に委ねた。全件テストと `docs:build` は個票の完了条件どおり親側で確認する。
- 適用外の検証: `npm run validate:history-links`（project の package.json に validate:history-links script が定義されていない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-ZGDC` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                            | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-ZGDC` | `cli`      | `feature/prj-0001/dmd-recipe-exclusion-check` | `exec/prj-0001-PJR-ZGDC` | merged    | not applicable | `0907f171b831cf3d6bb6bbc85586fcfbee079adf` | 2026-12-21T21:40:47.844Z |
| `prj-0001:PJR-ZGDC` | `vscode`   | `develop`                                     | `exec/prj-0001-PJR-ZGDC` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T21:40:47.844Z |

<!-- markdownlint-enable MD013 -->
