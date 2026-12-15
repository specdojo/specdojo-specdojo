---
specdojo:
  id: prj-0001:xer-pjr-zacp-20261215t131546z-bb55d07a
  type: exec-result
  task_id: PJR-ZACP
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ZACP/20261215T131546Z-bb55d07a/plan.md
  started_at: "2026-12-15T13:17:12.091Z"
  completed_at: "2026-12-15T13:22:41.447Z"
  agent: sonnet-executor
  block_reason: "parent validation failed: cli:lint-ts"
---

# Edit Result

## 1. 実施内容

- `cli:tests/src/coordinator/grant.test.ts` において `platformSpawn` を platform に依らず包み直さない形へ固定するように修正しました。
- これにより、Windows の `cmd.exe` 環境下で引数が包み直された際に、偽の実行役が版情報を正しく読み取れなくなる問題を解消しました。
- Linux 環境での単体テスト実行により、15 件のテストがすべてパスすることを確認しました。
- 個票 `docs/ja/projects/prj-0001/controls/project-register/pjr-zacp-win-grant-test.md` を更新しました。

## 2. 変更ファイル

- `cli:tests/src/coordinator/grant.test.ts`: `platformSpawn` を platform に依らず包み直さない形へ固定するための `vi.mock` を追加し、偽の実行役が `--version` や `--help` を適切に読めるように修正しました。

## 3. 申し送り

- Windows での通過は CI の Onboarding / `windows-git-bash` で確かめる必要があります。
- CHANGELOG に書く事項はなし。
- Windows での通過は CI の Onboarding / windows-git-bash で確かめる。

## 4. 進め方

Windows 環境での `cmd.exe` による引数の包み直しが原因で、テスト内の偽の実行役が `--version` 等の引数を正しく解釈できなくなる問題を解決するため、`platformSpawn` の挙動を固定する `vi.mock` を `cli:tests/src/coordinator/grant.test.ts` に導入しました。Linux 環境でのテスト通過を確認済みです。
