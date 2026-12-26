---
specdojo:
  id: prj-0001:xer-pjr-aczd-20261226t135354z-2f1fa65d
  type: exec-result
  task_id: PJR-ACZD
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ACZD/20261226T135354Z-2f1fa65d/plan.md
  started_at: "2026-12-26T13:54:10.714Z"
  completed_at: "2026-12-26T14:09:33.699Z"
  agent: fable-executor
  block_reason: "parent validation failed: cli:test-unit"
---

# Edit Result

## 1. 実施内容

- 端末の無い実行で askpass（`GIT_ASKPASS`・`core.askPass`・`SSH_ASKPASS`）が呼ばれることを偽の askpass で再現し、`cli:src/shared/git-network.ts` で止めました。直す前のコードでは、端末なしの 3 件のテストが失敗していました。
- Windows で監視役が残る見込みへの対応として、監視役が親のプロセスの有無も確かめるようにしました。Windows と macOS での動きは未確認です。
- テスト 8 件を追加し、日英の文書と個票を更新しました。
- executor が Linux で流した `git-network.integration.test.ts` は 22 件すべて通り、関連する 4 ファイル 43 件もすべて通りました。
- 親の検証では、cli の `npm run test:integration`（関連するテストのみ）、`npm run typecheck`、`npm run lint:ts`（エラー 0 件、警告 57 件）などが通りました。一方、cli の `npm run test:unit`（関連するテストのみ）は失敗しています。

## 2. 変更ファイル

- `cli:docs/en/specdojo/references/command-reference-orchestrator.md`: askpass と監視役の修正に合わせて、英語版のオーケストレーター向けコマンドリファレンスを更新し、`source_hash` の値を置き換えました。
- `cli:docs/en/specdojo/references/specdojo-config-reference.md`: askpass と監視役の修正に合わせて、英語版の設定リファレンスを更新し、`source_hash` の値を置き換えました。
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml`: 修正に合わせて、Git コマンドの外部インターフェース仕様の正本を更新しました。スキーマ検証は通っています。
- `cli:docs/ja/specdojo/references/command-reference-orchestrator.md`: askpass と監視役の修正に合わせて、日本語版のオーケストレーター向けコマンドリファレンスを更新しました。
- `cli:docs/ja/specdojo/references/specdojo-config-reference.md`: askpass と監視役の修正に合わせて、日本語版の設定リファレンスを更新しました。
- `cli:src/shared/git-network.ts`: 端末の無い実行と attach の fetch で、`GIT_ASKPASS`・`core.askPass`・`SSH_ASKPASS` による認証の入力の画面が出ないようにしました。監視役は親のプロセスの有無も確かめるようにしました。
- `cli:tests/src/shared/git-network.integration.test.ts`: askpass を呼ばないことと監視役の動きを確かめるテストを 8 件追加しました。

## 3. 申し送り

- 親の検証の cli `npm run test:unit` が失敗しています。渡された evidence には失敗したテストと原因が示されていないため、`docs/ja/projects/prj-0001/execution/runs/register/PJR-ACZD/20261226T135354Z-2f1fa65d/parent-validation-attempt-1-cli_test-unit.log` を確認してください。
- Windows と macOS での合否は未確認。追加したテストは `cli:tests/src/shared/git-network.integration.test.ts` の「on every platform」の組にあり、PJR-XDGK の対応結果の案（`cli:.github/workflows/onboarding.yml` にこのファイルを流す段を足す）を取り込めば、そのまま Windows と macOS で流れる。この項目から新しい保護された設定の変更の案は無い。
- Windows で特に確かめたい点: (1) Git for Windows が空の `GIT_ASKPASS` を「設定あり」と読み、`core.askPass` と `SSH_ASKPASS` を読まないこと。読まれないときは `GIT_CONFIG_COUNT` で `core.askPass` を空にする方法を足す。(2) `#!/bin/sh` の偽の askpass と、シェルの credential helper が Windows の Git から起動すること。(3) テスト「stops Git when the caller ends first」が通ること（Linux では直す前から通るため、Windows の経路の確かめはここだけ）。
- Node の公式の文書は `process.ppid` について、親が終わった後の値を書いていない。Windows で変わらないことは libuv の `uv_os_getppid`（`InheritedFromUniqueProcessId` を返す）で確かめた。親の PID がすぐ使い回されると気づかず、時間の上限まで残る限界がある。
- 動きの変化: 端末の無い実行と attach の fetch では、画面を出さずに認証情報を返す askpass（VS Code の端末が設定するものなど）も使わなくなる。その環境では credential helper の設定が要る。完了条件に従い一律に止めた。
- CHANGELOG に書く事項（個票の対応結果「CHANGELOG に書く事項」に同じ内容）: 修正 2 件。(1) 端末の無い実行と attach の fetch で、`GIT_ASKPASS`・`core.askPass`・`SSH_ASKPASS` があると認証の入力の画面が出て止まることがあったのを直した。画面を出さない askpass に認証を任せていた環境では credential helper を設定する（PJR-ACZD）。(2) Windows で、specdojo が先に終わると同期の通信の Git が時間の上限まで残ることがあったのを直した（PJR-ACZD）。(2) は Windows の検査で確かめてから載せる。
- SSH の通信で ssh 自身が askpass を出す場合は再現していない。今の版も `BatchMode=yes` と `SSH_ASKPASS_REQUIRE=never` を渡しており、実際の ssh での確かめは行っていない。`SSH_ASKPASS` を環境から外す直しは、`BatchMode` を足せない SSH のコマンドと古い ssh への備えである。
- `cli:docs/ja/product/020-external-interface-specs/generated/ifx-cmd-git-cli.md` は生成された写しのため直していない。正本の `ifx-cmd-git-cli.yaml` を直した。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script が無い。個票には Markdown リンクを書かず wikilink だけを使った）
- 人の確認が必要: `GitHub の Windows と macOS の検査で 'tests/src/shared/git-network.integration.test.ts' を流す`（Linux の sandbox からは流せない。PJR-XDGK の検査の案を承認の後に取り込み、オーケストレーターが Windows と macOS の合否を確かめる）

## 4. 進め方

先に偽の askpass を使ったテストで、直す前のコードでも askpass が呼ばれることを再現してから `cli:src/shared/git-network.ts` を直しました。監視役の Windows での経路は、libuv の `uv_os_getppid` の実装を根拠に、親のプロセスの有無を確かめる方法にしました。
