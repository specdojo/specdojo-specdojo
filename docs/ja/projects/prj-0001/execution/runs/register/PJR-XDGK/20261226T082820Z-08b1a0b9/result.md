---
specdojo:
  id: prj-0001:xer-pjr-xdgk-20261226t082820z-08b1a0b9
  type: exec-result
  task_id: PJR-XDGK
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XDGK/20261226T082820Z-08b1a0b9/plan.md
  started_at: "2026-12-26T08:28:30.959Z"
  completed_at: "2026-12-26T08:41:57.173Z"
  agent: opus-executor
  block_reason: "parent validation failed: cli:typecheck"
---

# Edit Result

## 1. 実施内容

- 同期の通信の監視のテストに、Windows・macOS・Linux のどれでも流す 5 件を足し、疑似端末のテストを macOS でも流すようにした。
- executor は Linux で対象の統合テスト 14 件がすべて成功したと報告した。Windows と macOS での合否は未確認。
- 親の検証では `npm run typecheck`（`cli`）が失敗した。`tests/src/shared/git-network.integration.test.ts` の 49 行目で TS2769 が出ており、`detached` が `spawnSync` のオプションの型に無いと指摘されている。
- 親の検証のうち `lint:ts`（エラー 0 件、警告 56 件）、`test:unit`、`test:integration`（関連テストのみ）、`validate:schema` は成功した。
- GitHub の検査の設定は保護された設定のため、案を個票の対応結果に差分で書いた。

## 2. 変更ファイル

- `cli:tests/src/shared/git-network.integration.test.ts`: 同期の通信の監視について、Windows・macOS・Linux のどれでも流すテストを 5 件追加し、疑似端末のテストを macOS でも流すようにした。49 行目には型検査のエラー（TS2769、`detached`）が残っている。

## 3. 申し送り

- `cli` の `npm run typecheck` の失敗を直す必要がある。`tests/src/shared/git-network.integration.test.ts(49,20)` で、`spawnSync` に渡した `detached` が型に無い。統合テストが通っても型検査は通っていない。出力は run ディレクトリの `parent-validation-attempt-1-cli_typecheck.log` にある。
- 保護された設定の変更の案: `cli:.github/workflows/onboarding.yml` の既存の job に、`npx vitest run --config vitest.integration.config.ts tests/src/shared/git-network.integration.test.ts` だけを流す段を足す。macOS は tmux なしの 1 組だけ、Windows は `windows-git-bash` の単体テストの後。どちらも上限 5 分。差分は個票 PJR-XDGK の「GitHub の検査の案」にある。反映には indie の承認が要る。
- 増える時間の見込み（Linux の実測約 25 秒からの推定）: macOS は 1 回に約 30 秒〜1 分、Windows は約 20〜40 秒。pull request では流れない。
- Windows と macOS での合否は未確認。検査の設定を承認の後に取り込んでから、オーケストレーターが確かめる。Windows は `workflow_dispatch` の `scope: windows-unit` で、macOS は `scope: all` で、feature ブランチから先に試せる。
- 確かめられないもの: Windows の対話の端末での入力、MSYS のシェルを挟んだ子孫の停止、Git Credential Manager が実際に画面を出さないこと。理由は個票に書いた。
- 起票の候補（コードを読んだ見立てで未確認）: Windows では親が終わっても `process.ppid` が変わらないため、呼び出し元が先に終わると、監視役と Git が時間の上限（既定 600 秒）まで残る見込み。
- 起票の候補（コードを読んだ見立てで未確認）: 端末の無い実行でも、`GIT_ASKPASS`・`core.askPass`・`SSH_ASKPASS` があると、Git が入力の画面を出しうる。
- CHANGELOG に書く事項: なし（テストだけの変更）。
- 作業用の `project/tmp/xdgk-edit.py` は、削除が許可されず残っている。commit の対象外で、消してよい。
- 適用外の検証: `npm run validate:history-links`（個票のある project リポジトリの package.json に `validate:history-links` script が無い）
- 人の確認が必要: `GitHub Actions の Windows と macOS で git-network.integration.test.ts を流す`（検査の設定の案を indie が承認して取り込んだ後、オーケストレーターが合否を確かめる）

## 4. 進め方

同期の通信の監視を Windows と macOS でも試せるように、統合テストに OS を問わず流すテストを足し、疑似端末のテストの対象を macOS に広げた。GitHub の検査の設定は保護された設定のため変更せず、案を個票に記載した。
