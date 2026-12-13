---
specdojo:
  id: prj-0001:pjr-fc4n-move-check-flaky-maintenance-lock
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-13T01:35:19Z"
  completed_at: "2026-12-13T04:02:56Z"
  conclusion: listFilesRecursive が一覧の途中で消えた項目を飛ばし、move-check の snapshot は .git を辿らない
---

# PJR-FC4N project move --check の結合テストが .git の maintenance.lock の消滅で時々落ちる

## 1. 課題内容

tests/src/project/move-check.integration.test.ts の snapshot は listFilesRecursive で .git の下まで stat してから .git を外すため、git の自動の maintenance が作って消す maintenance.lock で ENOENT になる。v0.17.0 のリリースの CI（develop の push）で落ちた

## 2. 入力

- 2026-12-13 の観測: GitHub Actions の ci（run 49050561732）で 'ENOENT: stat .git/objects/maintenance.lock'（src/shared/fs.ts の listFilesRecursive、テストの 109 行目の snapshot）。手元の check:release では通っていた。0.17.0 の変更とは関係しない
- 直し方の候補: snapshot で .git の下を辿らない（listFilesRecursive に除外を渡すか、.git を先に外す）、またはテストのリポジトリで maintenance.auto と gc.auto を切る。0.17.1 に含める

## 3. 影響範囲

| 観点         | 影響                                                                                               |
| ------------ | -------------------------------------------------------------------------------------------------- |
| スコープ     | `cli:src/shared/fs.ts` の `listFilesRecursive` と move-check の結合テスト                          |
| スケジュール | 0.17.1 に含める                                                                                    |
| コスト       | 小さい                                                                                             |
| 品質         | CI が flaky で落ちて公開が止まるのを防ぐ。一覧の途中で消えるファイルがあるリポジトリでの例外も防ぐ |
| 関係者       | DEV                                                                                                |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                              |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | `cli:src/shared/fs.ts` の `listFilesRecursive` は `readdirSync` で得た名前を順に `statSync` する。その間に git の自動の maintenance が `.git/objects/maintenance.lock` を消すと `ENOENT` で例外になり、テストの snapshot が落ちる |
| 対応策   | 次の「対応策」の一覧のとおり                                                                                                                                                                                                      |
| 依存事項 | なし                                                                                                                                                                                                                              |
| 完了条件 | 次の「完了条件」の一覧のとおり                                                                                                                                                                                                    |

対応策:

- `listFilesRecursive` が、`readdirSync` と `statSync` の間に消えた項目（`ENOENT`）を飛ばして続ける。それ以外のエラーは今までどおり投げる。
- `cli:tests/src/project/move-check.integration.test.ts` の snapshot は、`.git` の下を辿らずに一覧を作る（辿ってから外すのをやめる）。

完了条件:

- `listFilesRecursive` が、一覧の途中で消えた項目（`statSync` が `ENOENT`）を飛ばし、残りの項目を返す。`ENOENT` 以外のエラー（`EACCES` など）は今までどおり投げる。
- unit テストで、`statSync` の前に項目が消える場合（`node:fs` の差し替えなどで再現する）に例外にならず、残りの項目を返すことを確かめる。
- move-check の結合テストの snapshot が `.git` の下を辿らない。snapshot が比べる中身（`.git` の外のファイル・HEAD・refs・status・worktree）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、利用者に影響があるか（区分と行の文案、または「書かない」とその理由）を書く。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。

## 5. 対応結果

解決内容:

- `cli:src/shared/fs.ts` の `listFilesRecursive` が、`statSync` で `ENOENT` になった項目を飛ばす。それ以外のエラーは投げる。あわせて `exclude` オプションを足した。
- `cli:tests/src/project/move-check.integration.test.ts` の snapshot は `exclude` で `.git` を辿らない。比べる中身は変えていない。
- `cli:tests/src/shared/fs.test.ts` を新設した。壊れたシンボリックリンクで消えた項目を再現し、例外にならず残りを返すことと、`exclude` で辿らないことを確かめる。

確認結果: 新設の unit テストは通過した。`typecheck`・`lint-ts`・`test-unit`・`test-integration` は親の検証で確かめる。

再発防止策: 一覧の途中で消える項目があっても例外にならない。

CHANGELOG に書く事項:

- 区分: Fixed。
- 文案: 「`project move --check` の結合テストが、git の自動の maintenance で消えるロックファイルにより時々落ちる問題を直した（`listFilesRecursive` が一覧の途中で消えた項目を飛ばす）。」
- 利用者への影響: 内部のファイル一覧の安定化のみで、コマンドの挙動は変わらない。書くかどうかは公開時に判断する。`CHANGELOG.md` は変えていない。

## 6. 関連ドキュメント

- なし
