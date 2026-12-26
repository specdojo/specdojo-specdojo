---
specdojo:
  id: prj-0001:xer-pjr-xdgk-20261226t082820z-08b1a0b9
  type: exec-result
  task_id: PJR-XDGK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-XDGK/20261226T082820Z-08b1a0b9/plan.md
  started_at: "2026-12-26T08:28:30.959Z"
  completed_at: "2026-12-26T08:59:51.668Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 型検査で落ちた `spawnSync` の `detached` 指定を、`spawn` で切り離して起動し出力と終了を待つ形に直した。対象ファイルのテストは Linux で 14 件すべて通った。型検査の再確認は親の検証に委ねる。Windows と macOS での合否は未確認。

## 2. 変更ファイル

- `cli:tests/src/shared/git-network.integration.test.ts`: 変更

## 3. 申し送り

- 保護された設定 `cli:.github/workflows/onboarding.yml` の変更案を、個票の対応結果「GitHub の検査の案」に差分で書いた。macOS の 1 つの組と Windows の job に、`npx vitest run --config vitest.integration.config.ts tests/src/shared/git-network.integration.test.ts` だけを流す段（上限 5 分）を足す。増える時間の見込みは macOS が約 30 秒〜1 分、Windows が約 20〜40 秒（Linux の実測からの推定）。反映には indie の承認が要る。
- Windows と macOS での合否は未確認。検査の設定を承認の後に取り込んでから、オーケストレーターが確かめる。Windows の段は `scope: windows-unit` の手動の起動でも流れる。macOS の段の手動の起動には `scope: all` が要る。
- 起票の候補（コードを読んだ見立てで、動かして確かめていない）: Windows では親が終わっても `process.ppid` が変わらないため、呼び出し元が先に終わると、監視役が気づかず Git が時間の上限（既定 600 秒）まで残る見込み。
- 起票の候補（コードを読んだ見立てで、動かして確かめていない）: 端末の無い実行でも、`GIT_ASKPASS`・`core.askPass`・`SSH_ASKPASS` があると Git が入力の画面を出しうる。
- CHANGELOG に書く事項: なし（テストだけの変更）。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの package.json に `validate:history-links` script が無い）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-XDGK` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch         | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | -------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-XDGK` | `cli`      | `feature/completion-rules` | `exec/prj-0001-PJR-XDGK` | merged    | not applicable | `898f2e0f81de357c86ba18e141a07df87930468f` | 2026-12-26T09:00:48.199Z |
| `prj-0001:PJR-XDGK` | `vscode`   | `develop`                  | `exec/prj-0001-PJR-XDGK` | unchanged | not applicable | not applicable (no changes)                | 2026-12-26T09:00:48.199Z |

<!-- markdownlint-enable MD013 -->
