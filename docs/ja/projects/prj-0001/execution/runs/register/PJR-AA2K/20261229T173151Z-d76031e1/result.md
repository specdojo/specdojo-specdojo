---
specdojo:
  id: prj-0001:xer-pjr-aa2k-20261229t173151z-d76031e1
  type: exec-result
  task_id: PJR-AA2K
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AA2K/20261229T173151Z-d76031e1/plan.md
  started_at: "2026-12-29T17:32:08.430Z"
  completed_at: "2026-12-29T17:50:57.806Z"
  agent: sol-executor
  block_reason: "parent validation failed: cli:test-integration"
---

# Edit Result

## 1. 実施内容

- 設定由来の代替実行役が、記録済み実行役と同じ場合は案内を出して代替なしで進めるよう修正した。CLIで同じ実行役を明示した場合は拒否を維持し、再開時の代替指定を`--resume-note`追記より前に検査する。
- 親 runner の型検査、単体テスト、文書・スキーマ検査は成功した。関連する結合テストは失敗した。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 設定由来の代替実行役が使用中の実行役と一致する場合の挙動を説明した。
- `cli:docs/en/specdojo/references/command-reference-exec.md`: exec コマンドの代替実行役設定と同一実行役の場合の扱いを説明した。
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 設定由来の代替実行役が使用中の実行役と一致する場合の挙動を説明した。
- `cli:docs/ja/specdojo/references/command-reference-exec.md`: exec コマンドの代替実行役設定と同一実行役の場合の扱いを説明した。
- `cli:src/exec/run/register-core.ts`: 登録実行の代替実行役の解決と実行オプション処理を更新した。
- `cli:src/exec/run/register-mode.ts`: 登録モードでの代替実行役処理を更新した。
- `cli:src/exec/run/register-resume.ts`: 再開時の代替指定検査を再開指示の追記より前に行うよう更新した。
- `cli:src/exec/run/shared.ts`: 設定由来の代替実行役が記録済み実行役と一致する場合、案内を出して代替を無効にする処理を追加した。
- `cli:tests/src/exec/register-pipeline-e2e.integration.test.ts`: 登録パイプラインでの代替実行役と再開動作の回帰テストを更新した。
- `cli:tests/src/exec/register-resume-from-integration.integration.test.ts`: 統合からの再開における代替指定の回帰テストを更新した。
- `cli:tests/src/exec/run/pinned-rate-limit.test.ts`: 設定由来と明示指定の代替実行役について、一致時の処理を検証するテストを更新した。

## 3. 申し送り

- CHANGELOG に書く事項: 区分 `Fixed`。文案: exec の設定済み fallback が使用する agent と同じ場合は、案内を出して fallback なしで進める。CLI で同じ agent を明示した場合は引き続き拒否し、再開時の fallback 指定エラーでは `--resume-note` を plan に追記しない。CHANGELOG 自体は未変更。
- カタログ検査は終了コード 0。変更対象外の参照文書が見つからず `based_on` を検証できない警告が出た。個票の対応結果にも記録した。
- 適用外の検証: `npm run validate:history-links`（個票を変更した project の package.json に対応する script がない。）

## 4. 進め方

実装、テスト、日英のガイドとコマンドリファレンスを更新した。整形、カタログ検査、文書 lint、差分検査を実施し、親 runner の検証結果も確認した。関連結合テストは失敗しているため、記録された検証結果を参照して原因確認が必要。
