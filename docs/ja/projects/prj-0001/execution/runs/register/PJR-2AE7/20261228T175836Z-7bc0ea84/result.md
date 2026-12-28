---
specdojo:
  id: prj-0001:xer-pjr-2ae7-20261228t175836z-7bc0ea84
  type: exec-result
  task_id: PJR-2AE7
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2AE7/20261228T175836Z-7bc0ea84/plan.md
  started_at: "2026-12-28T17:59:01.384Z"
  completed_at: "2026-12-28T18:18:42.888Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 宣言したリポジトリ（`repos[]`）にだけある枝・タグの名前も、同名のパスがプロジェクトにもそのリポジトリにも無いときは変更範囲に数えないようにした。2 つの使い捨てリポジトリを使う統合テストを追加し、日英ガイド・翻訳元ハッシュ・個票を更新した。追加したテストは executor では実行しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 変更
- `cli:src/exec/run/change-scope.ts`: 変更
- `cli:tests/src/exec/run/change-scope.integration.test.ts`: 変更

## 3. 申し送り

- CHANGELOG に書く事項: `exec run` の変更範囲推定で、本文の語がプロジェクトまたは宣言したリポジトリ（`repos[]`）の Git ブランチ・タグ名と一致し、同名の実在パスがない場合だけ除外する。枝名による不要な順番待ちと、同名パスの予約漏れを防ぐ。
- 元の文を実際のプロジェクトで `inferChangeScope` に渡す再現確認は、コマンドが権限で拒否されたため executor では実行していない。同じ状況は、追加した統合テスト（`cli:tests/src/exec/run/change-scope.integration.test.ts`）が親の検証で確かめる。
- 再現確認用に作った `cli:tmp/check-2ae7.ts` は、削除コマンドが権限で拒否されたため worktree に残っている。`tmp/` 配下のため commit の対象外で、不要なら削除してよい。
- `cli:feature/next-0230` のようにリポジトリ名を付けた語は、場所の明示とみなして今までどおり変更範囲に数える。
- 適用外の検証: `npm run validate:history-links`（プロジェクトのリポジトリの package.json に validate:history-links script が無い）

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
| `prj-0001:PJR-2AE7` | `cli`      | `hotfix/0.22.4`    | `feature/change-scope-ignore-branch-names` | merged    | not applicable | `53360aed68a733a29e7aa6690f1a9d64a8afd0fa` | 2026-12-28T18:19:12.530Z |
| `prj-0001:PJR-2AE7` | `vscode`   | `develop`          | `feature/change-scope-ignore-branch-names` | unchanged | not applicable | not applicable (no changes)                | 2026-12-28T18:19:12.530Z |

<!-- markdownlint-enable MD013 -->
