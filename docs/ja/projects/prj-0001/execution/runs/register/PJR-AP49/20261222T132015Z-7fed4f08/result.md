---
specdojo:
  id: prj-0001:xer-pjr-ap49-20261222t132015z-7fed4f08
  type: exec-result
  task_id: PJR-AP49
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AP49/20261222T132015Z-7fed4f08/plan.md
  started_at: "2026-12-22T13:20:23.286Z"
  completed_at: "2026-12-22T13:34:03.499Z"
  agent: sol-executor
  block_reason: "executor reported incomplete: コマンド表示の110文字制限を除去し、ps -ww と長いパスの出力検査を追加した。静的検査は成功。指定の統合テストは sandbox のプロセス環境で4件ともタイムアウトし、成功確認が残っている。"
---

# Edit Result

## 1. 実施内容

- executor の報告では、実行中の子を持つ旧 server と、5 種の agent CLI とその子孫を保護し、孤児の言語サーバーは停止対象に戻した。実プロセステスト、説明文書、個票も更新した。
- 親 runner の `npm run test:integration` は失敗した。実行対象は関連する `tests/src/devcontainer/kill-stale-vscode.integration.test.ts` の 1 ファイルで、4 件すべてが失敗した。この変更は統合テストで確認できていない。
- 親 runner のその他の適用された検査（lint、型検査、単体テスト、文書テスト、スキーマ検証）は成功した。`lint:ts` は警告 52 件、エラー 0 件だった。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/remote-host-development-guide.md`: 今回の停止対象と保護の変更に合わせて、説明を更新した。変更文書の markdownlint は成功した。
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 今回の停止対象と保護の変更に合わせて、説明を更新した。変更文書の markdownlint は成功した。
- `cli:templates/devcontainer/kill-stale-vscode.sh`: 実行中の子を持つ旧 server と、5 種の agent CLI とその子孫を保護し、孤児の言語サーバーは停止対象に戻した。`--include-terminals` を指定すると保護を解除する。Bash の構文検査と `shellcheck` は成功した。
- `cli:tests/src/devcontainer/kill-stale-vscode.integration.test.ts`: 停止処理の実プロセステストを更新した。親 runner の実行では 4 件すべてが失敗した。

## 3. 申し送り

- 統合テストの失敗を解消し、`npm run test:integration` を再実行する必要がある。出力の抜粋では、168 行目で `--list` の出力に `server-main.js` が含まれることを確かめる検証が失敗している。全文は `docs/ja/projects/prj-0001/execution/runs/register/PJR-AP49/20261222T132015Z-7fed4f08/parent-validation-attempt-1-cli_test-integration.log` を参照する。
- `lint:fm:changed` の出力に含まれる個票の抜粋には、親の検証がすべて通り、cli の develop に取り込んだという記述がある。今回の run の統合テストは失敗しているため、この記述がどの時点の結果かを確認し、必要なら個票を直す。
- CHANGELOG の Fixed 文案を個票に記載済み。実行中のターミナルの server、ptyHost、agent CLI と子孫の保護、孤児の言語サーバーの整理、`--include-terminals` による保護解除をリリース時に反映する。
- カタログ検証は成功。対象外の製品文書の参照先未検出・sample 未宣言の警告が残る。
- 適用外の検証: `npm run validate:history-links`（個票を変更した project リポジトリの package.json に当該 script がない。）

## 4. 進め方

保護する対象を、実行中の子を持つ旧 server と agent CLI およびその子孫とし、孤児の言語サーバーは停止対象にした。あわせて実プロセステスト、説明文書、個票を更新した。
