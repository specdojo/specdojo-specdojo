---
specdojo:
  id: prj-0001:xer-pjr-0yv8-20261228t210844z-ffe5ee38
  type: exec-result
  task_id: PJR-0YV8
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-0YV8/20261228T210844Z-ffe5ee38/plan.md
  started_at: "2026-12-28T21:08:58.162Z"
  completed_at: "2026-12-28T21:26:57.339Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: npm run validate:history-links"
---

# Edit Result

## 1. 実施内容

- 修正 0.22.4 再確認で見つかった4点: Windows の Git ホーム判定、競合統合時の未知欄削除、run 形式に合った再開案内、記録を commit してからの再開手順。日英の説明とテストも更新した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: Windows で `HOME` が無い場合の Git ホーム決定順を追記・修正した。
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: run 形式に応じた再開方法と、記録を commit してから再開する手順を説明した。
- `cli:docs/en/specdojo/references/command-reference-register.md`: 登録簿 run の再開コマンドと commit の順序に関する説明を更新した。
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: Windows で `HOME` が無い場合の Git ホーム決定順を追記・修正した。
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: run 形式に応じた再開方法と、記録を commit してから再開する手順を説明した。
- `cli:docs/ja/specdojo/references/command-reference-register.md`: 登録簿 run の再開コマンドと commit の順序に関する説明を更新した。
- `cli:src/exec/agent-git-state.ts`: Git 設定ファイルの監視対象を新しいホーム決定処理に合わせた。
- `cli:src/exec/messages/en.ts`: 英語の run 再開案内を run 形式と記録の commit 状態に合わせて更新した。
- `cli:src/exec/messages/ja.ts`: 日本語の run 再開案内を run 形式と記録の commit 状態に合わせて更新した。
- `cli:src/exec/run/refused-git.ts`: Git 操作を拒否した場合の再開案内を、in-place と worktree の run 形式に合わせた。
- `cli:src/exec/run/register-core.ts`: 登録簿 run の再開案内で、run 形式に合ったコマンドを選ぶようにした。
- `cli:src/exec/run/register-state.ts`: 登録簿 run の停止後、記録の commit が必要な場合の再開案内を更新した。
- `cli:src/register/event-merge.ts`: 競合した統合で、統合先が最後に削除した未知欄を削除し、作業側で後から変更された欄を保持するようにした。
- `cli:tests/src/exec/agent-env-and-shared-config.integration.test.ts`: Windows の Git ホーム決定と設定ファイル監視に関するテストを追加・更新した。
- `cli:tests/src/exec/register-config-block-record.integration.test.ts`: 設定変更で止まった登録簿 run の再開と記録 commit の案内を検証した。
- `cli:tests/src/register/events-unknown-fields.test.ts`: 未知欄の削除および作業側での変更保持を競合統合のテストに追加した。
- `cli:src/shared/git-home.ts`: Git for Windows と同じ優先順でホームディレクトリを決める処理を追加した。
- `cli:tests/src/shared/git-home.test.ts`: Windows の環境変数に基づく Git ホーム決定のテストを追加した。

## 3. 申し送り

- CHANGELOG に書く事項（修正）: `HOME` の無い Windows で、`HOMEDRIVE` と `HOMEPATH` の指すフォルダの `.gitconfig` の変化を見落としていたのを直した。
- CHANGELOG に書く事項（修正）: 統合先で消した知らない欄が、個票の競合した統合で古い値のまま残っていたのを直した。
- CHANGELOG に書く事項（修正）: 設定の変化で止まった in-place の登録簿の run に、worktree の run の続け方を出していたのを直した。
- CHANGELOG に書く事項（変更）: 記録を commit していないときの案内に、記録を commit してから再開する順を書いた。
- A は Linux で実行環境の種類を差し替えて確かめた。Windows の実機では未確認。
- `cli/tmp/` に使い捨ての再現とログが残っている（`rm` が許可されなかったため。commit 対象外）。

## 4. 進め方

A〜D の指摘に沿って実装、日英のガイドとコマンドリファレンス、テストを更新した。使い捨ての再現テストでは、未知欄の削除と保持、設定変更後の再開を確認した。親 runner の型検査、lint、関連テスト、スキーマ検証は合格。A は差し替えた Linux 実行環境で確認し、Windows 実機では未確認。
