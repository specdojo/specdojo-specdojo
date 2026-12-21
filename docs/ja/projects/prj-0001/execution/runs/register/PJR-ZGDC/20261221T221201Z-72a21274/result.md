---
specdojo:
  id: prj-0001:xer-pjr-zgdc-20261221t221201z-72a21274
  type: exec-result
  task_id: PJR-ZGDC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ZGDC/20261221T221201Z-72a21274/plan.md
  started_at: "2026-12-21T22:13:29.027Z"
  completed_at: "2026-12-21T22:19:40.526Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- cli:dmd-recipe.md の再採点指摘3件を修正。業務上の除外条件の保護と確認の集約を維持し、個票に対応結果を記録した。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/recipes/dmd-recipe.md`: 変更

## 3. 申し送り

- CHANGELOG に書く事項（Fixed）: データ移行設計の recipe で、業務上の除外条件や移行先仕様・業務要件に必要な変換を削除させる深掘り手順を修正し、件数・成功条件と検証の重複確認を集約した。変更時の後続文書の見直しと、未確定時間を推測で埋めない案内も追加した。
- 単体テスト・文書検査は親 runner に委ねる。全件テストと `docs:build` は個票の完了条件に従い親側で確認する。result は後続ステージで記入する。
- 適用外の検証: `npm run validate:history-links`（個票を変更した project の package.json に当該 script がない。）
- 適用外の検証: `npm run validate:schema:file`（変更した成果物は Markdown のみで、YAML の変更はない。）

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
| `prj-0001:PJR-ZGDC` | `cli`      | `feature/prj-0001/dmd-recipe-exclusion-check` | `exec/prj-0001-PJR-ZGDC` | merged    | not applicable | `f2d03f0412525c19a40e3bd28d83ae9304c695d4` | 2026-12-21T22:20:24.697Z |
| `prj-0001:PJR-ZGDC` | `vscode`   | `develop`                                     | `exec/prj-0001-PJR-ZGDC` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T22:20:24.697Z |

<!-- markdownlint-enable MD013 -->
