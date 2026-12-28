---
specdojo:
  id: prj-0001:xer-pjr-3cqy-20261228t024254z-ae736a62
  type: exec-result
  task_id: PJR-3CQY
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3CQY/20261228T024254Z-ae736a62/plan.md
  started_at: "2026-12-28T02:45:05.376Z"
  completed_at: "2026-12-28T03:20:56.786Z"
  agent: sol-executor
  block_reason: "parent validation failed: cli:lint-ts, cli:typecheck"
---

# Edit Result

## 1. 実施内容

- GitHub 検査の待機、失敗箇所の抽出、ログの秘匿処理を実装し、`guarded-push --wait-checks` と、再送せず待機を再開する `wait-checks` を追加しました。
- 親 runner の型検査と TypeScript lint は失敗しました。型検査では `src/git/github-checks.ts` と `tests/src/git/github-checks.test.ts` にエラーが報告されています。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: オーケストレーター向けコマンドリファレンスに検査待機コマンドの説明を追加しました。
- `cli:docs/en/specdojo/references/command-reference.md`: 英語コマンドリファレンスに `guarded-push --wait-checks` と `wait-checks` の説明を追加しました。
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-github-cli.yaml`: GitHub CLI 連携仕様に検査待機と失敗情報取得のコマンド契約を追加しました。
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: オーケストレーター向けコマンドリファレンスに検査待機コマンドの説明を追加しました。
- `cli:docs/ja/specdojo/references/command-reference.md`: 日本語コマンドリファレンスに `guarded-push --wait-checks` と `wait-checks` の説明を追加しました。
- `cli:src/commands/cli-program.ts`: CLI に検査待機コマンドを登録しました。
- `cli:src/commands/guarded-push.ts`: guarded-push に送信後の GitHub 検査待機オプションを追加しました。
- `cli:src/git/guarded-push.ts`: 送信した SHA と push URL に監視先を固定し、ロック解放後に検査を待つ処理を追加しました。
- `cli:src/shared/command-stability.ts`: 新しいコマンドの安定性情報を追加しました。
- `cli:tests/src/commands/agent-role-guard.test.ts`: 新しいコマンドに対する agent role guard の検査を追加しました。
- `cli:tests/src/git/guarded-push.integration.test.ts`: guarded-push の検査待機を含む統合ケースを追加しました。
- `cli:tests/src/git/guarded-push.test.ts`: guarded-push の検査待機とロック解放に関するテストを追加しました。
- `cli:tests/src/shared/command-shape.snapshot.json`: CLI コマンド形状のスナップショットを更新しました。
- `cli:src/git/github-checks.ts`: GitHub 検査の状態を待ち、失敗したジョブや段、ログの要点を取得する処理を追加しました。
- `cli:tests/src/git/github-checks.test.ts`: 成功、失敗、検査なし、未開始、時間切れ、未認証、gh 不在を含む GitHub 検査処理のテストを追加しました。

## 3. 申し送り

- 実 GitHub の確認は共有認証と送信の承認が必要です。認証済みの人またはオーケストレーターが、使い捨て GitHub リポジトリで成功・Windows の段の失敗・同じ SHA の待機再開を確認してください。ローカルの7ケースは模擬 gh 子プロセスで確認済みです。個票の作業4を理由付きで open にしています。
- CHANGELOG に書く事項: Added（0.23.0）。`guarded-push --wait-checks` と `wait-checks` を追加。送った commit の GitHub 検査が終わるまで待ち、失敗したジョブ・段と秘密値を伏せたログの要点を表示できるようにした。CHANGELOG 自体は変更していません。
- CHANGELOG に書く事項: Added（0.23.0）。guarded-push --wait-checks と wait-checks を追加。送った commit の GitHub の検査が終わるまで待ち、失敗したジョブ・段と秘密値を伏せたログの要点を表示できるようにした。CHANGELOG 自体は変更していません。
- 適用外の検証: `npm run validate:history-links`（個票を変更した project の package.json に該当 script がありません。）
- 人の確認が必要: `specdojo guarded-push --project smoke --wait-checks`（使い捨て GitHub リポジトリ用の smoke プロジェクトを設定し、認証済みの人が送信範囲を承認して実地確認する必要があります。）

## 4. 進め方

CLI の検査待機処理、コマンド接続、コマンド仕様、テストを更新しました。使い捨て Git リポジトリと模擬 gh 子プロセスで7ケースを確認し、整形、スキーマ、文書検査も実行しました。
