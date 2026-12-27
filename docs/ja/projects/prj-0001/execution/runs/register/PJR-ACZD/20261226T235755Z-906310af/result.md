---
specdojo:
  id: prj-0001:xer-pjr-aczd-20261226t235755z-906310af
  type: exec-result
  task_id: PJR-ACZD
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ACZD/20261226T235755Z-906310af/plan.md
  started_at: "2026-12-27T00:05:00.612Z"
  completed_at: "2026-12-27T00:21:44.517Z"
  agent: fable-executor
  block_reason: "parent validation failed: cli:typecheck"
---

# Edit Result

## 1. 実施内容

- 2 回目の直しとして、Windows で監視役を `detached` で起動するようにした。監視役が先に止まって Git の子が残る問題への対応で、Windows では未確認。
- macOS で失敗した前面・背面のテストは、入力をファイルの有無で合わせる渡し方に変えた。実装は変えていない。
- 対象の結合テストは Linux で 22 件が通った。Windows と macOS では流していない。
- 親 runner の `npm run typecheck`（`cli`）は失敗した（exit 2）。`src/shared/git-network.ts` の 246 行目で TS2769 となり、`SpawnSyncOptionsWithStringEncoding` の型に `detached` が無いと指摘されている。
- 親 runner の `lint:ts`（エラー 0 件、警告 57 件）、`test:unit` と `test:integration`（どちらも関連テストのみ）、`validate:schema`、`lint:md:changed`、`lint:fm:changed` は通った。

## 2. 変更ファイル

- `cli:src/shared/git-network.ts`: Windows で監視役を `detached` で起動し、呼び出し元が先に終わったときに Git の子だけが残る問題に対応した。この変更に関係する 246 行目の `detached` の指定で、型検査が失敗している。
- `cli:tests/src/shared/git-network.integration.test.ts`: macOS で失敗した前面・背面のテストで、入力を `ready` と `done` のファイルの有無で合わせて渡すように変え、整形した。

## 3. 申し送り

- `cli` の型検査の失敗を直す必要がある。`src/shared/git-network.ts` の 246 行目で、`spawnSync` のオプション型に `detached` が無い。executor は `@types/node` の `CommonSpawnOptions` に `detached` があることを確かめたと報告しているが、型検査はこの指定を受け付けていない。直した後に `npm run typecheck` を再実行する。
- GitHub の Windows の検査で `stops Git when the caller ends first (PJR-ACZD)`、macOS の検査で `reads the terminal only in the foreground` が通ることを確かめる（オーケストレーター）。手元は Linux だけで、どちらも未確認。
- Windows の実機で、端末の無い実行の同期のときに窓が出ないことを確かめる（人）。`detached` の監視役は端末を持たず、git は `windowsHide` で起動するため libuv が `wShowWindow = SW_HIDE` を渡して隠れる見込みだが、試していない。
- Windows の原因の根拠: libuv の `src/win/process.c`（`v1.x`）は、`UV_PROCESS_DETACHED` でない子を `JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE` と `JOB_OBJECT_LIMIT_SILENT_BREAKAWAY_OK` を持つ job に入れる。親が終わると子は止まり、孫には及ばない。呼び出し元が終わると監視役と git が止まり、git の子だけが残る。
- `spawnSync` の `detached` は Node の公式の文書の一覧に無い。Node の `src/spawn_sync.cc`（`v24.x`）が読んで `UV_PROCESS_DETACHED` を立てること、`@types/node` の `CommonSpawnOptions` にあることは確かめた。
- macOS の競合の原因は実機で確かめていない。入力が疑似端末の用意より先に届く場合と、入力が閉じて `script` が `VEOF` を送る場合の両方を、`ready` と `done` のファイルで避けた。実装は変えていない。
- `cli:tmp/detached-check.cjs` は確かめ用に作ったが、sandbox で実行も削除もできなかった。commit の対象外で、消してよい。
- 保護された設定の変更の案は無い。CHANGELOG に書く事項は 1 回目の「CHANGELOG に書く事項」のまま（Windows の文案は、Windows の検査で確かめてから載せる）。
- 個票の対応結果の「2 回目の直し」に、原因・直し・未確認の事項を書いた。
- 適用外の検証: `npm run validate:history-links`（project リポジトリの `package.json` に `validate:history-links` の script が無い。）

## 4. 進め方

Windows の監視役の残りは、libuv の job の扱いが原因と判断し、監視役を `detached` で起動して対応した。macOS のテストの失敗は、入力の到着と疑似端末の用意の競合などを想定し（実機では未確認）、テストの入力の渡し方をファイルの有無で合わせる形にした。
