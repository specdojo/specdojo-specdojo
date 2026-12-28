---
specdojo:
  id: prj-0001:xer-pjr-2ae7-20261228t174117z-1d9f87d4
  type: exec-result
  task_id: PJR-2AE7
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2AE7/20261228T174117Z-1d9f87d4/plan.md
  started_at: "2026-12-28T17:41:32.265Z"
  completed_at: "2026-12-28T17:54:04.269Z"
  agent: sol-executor
---

# Edit Result

## 1. 実施内容

- 枝名の除外判定を共通化し、同名の実在パスを変更範囲に残すよう修正しました。回帰テスト、日英ガイド、翻訳元ハッシュ、個票を更新しました。全件テストと lint は親 runner が実行します。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:src/exec/run/change-scope.ts`: 変更
- `cli:tests/src/exec/run/change-scope.integration.test.ts`: 変更
- `cli:tests/src/exec/run/change-scope.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項: `exec run` の変更範囲推定で、本文の Git ブランチ・タグ名を同名の実在パスがない場合だけ除外し、拡張子のある枝名による不要な順番待ちと、同名パスの予約漏れを防ぐ。
- カタログ検証は終了コード 0。参照先文書の未検出と sample 宣言に関する警告があり、この部分の整合性は確認できていない。親 runner の検証結果と併せて確認する。
- 適用外の検証: `npm run validate:history-links`（project の package.json に `validate:history-links` script がない。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-2AE7` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                                | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-2AE7` | `cli`      | `hotfix/0.22.4`    | `feature/change-scope-ignore-branch-names` | merged    | not applicable | `a2f0eda961dfacc269158c412e7f682c4de3a446` | 2026-12-28T17:54:30.681Z |
| `prj-0001:PJR-2AE7` | `vscode`   | `develop`          | `feature/change-scope-ignore-branch-names` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T17:54:30.681Z |

<!-- markdownlint-enable MD013 -->
