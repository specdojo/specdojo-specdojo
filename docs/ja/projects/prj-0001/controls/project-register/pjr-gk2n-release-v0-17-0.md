---
specdojo:
  id: prj-0001:pjr-gk2n-release-v0-17-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-13T00:41:40Z"
  completed_at: "2026-12-13T03:45:02Z"
  conclusion: 0.17.0 を npm へ公開し（latest・provenance・Pages を確認）、npm から入れた版で導入を確かめた
---

# PJR-GK2N v0.17.0（specdojo 0.17.0）を公開する

## 1. 概要

routine の記録の最小化（EKTN）、project 間の受信箱（H9JD）、手元の状態の報告の扱い（1SK1）、grade の worktree の記録のパスの修正（SNAT）、rulebook の書き方の統一（5W18）を含む 0.17.0 を公開する

## 2. 入力

- indie の判断（2026-12-13）: SNAT・H9JD・kata（feature/kata）を 0.17.0 に含める。push の手前まで（手順 1〜8 の取り込みと PR 本文の用意）はオーケストレーターが進め、push・公開は戻ってから承認する
- WSL の導入確認は利用者が戻ってから行う。オーケストレーターは devcontainer の空のリポジトリで確かめる

## 3. 完了条件

- `cli:CHANGELOG.md` の `## [0.17.0] - <公開日>` に、v0.16.0 の後に close した項目のうち利用者に影響する変更（PJR-EKTN・PJR-H9JD・PJR-1SK1・PJR-SNAT と、rulebook の書き方をそろえた PJR-5W18 の各回・PJR-4TTG）がすべて入り、`## [Unreleased]` が空になっている。
- `specdojo` の版が 0.17.0 になり、`@specdojo/docs-site`（0.11.0）と docs-lint（0.7.1）は変更が無いため版を変えない。
- `npm ci`（`packages/*` も）の後に `npm run check:release` と `npm audit --omit=dev --audit-level=high` が通る。
- `npm pack` した tarball を空のリポジトリに入れ、`init`・`register add`・`exec run --register` と、この版で変えた機能（`config init` の `.gitignore` の報告の除外、`register build` の `pjr-inbox.md`、`orchestrator inbox-triage --dry-run`、`routine publish`）が動く。WSL の導入確認は利用者が行い、結果を個票に記録する。
- 利用者が `tools/release/publish.mjs` で PR・タグ・npm の公開を進め、npm の `latest` が 0.17.0 になり、provenance と GitHub Pages の deploy の完了を確かめる。
- npm から入れた 0.17.0 で導入を確かめる。

## 4. 作業内容

| No  | 作業                                       | 担当                  | 状態    | メモ                                                                                                                                                                                                                                                           |
| --- | ------------------------------------------ | --------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 範囲の項目の close の確かめと起票          | specdojo-orchestrator | done    | v0.16.0 の後に close した項目を register event から集め、EKTN・H9JD・1SK1・SNAT・5W18・4TTG が close 済みであることを確かめた                                                                                                                                  |
| 2   | CHANGELOG の 0.17.0 の節と版の更新         | DEV                   | done    | cli feature/prj-0001/release-v0.17.0 a3cf39f。EKTN・H9JD・1SK1・SNAT・5W18/4TTG の文案を集めた。docs-site・docs-lint は変更なし                                                                                                                                |
| 3   | npm ci と check:release・npm audit         | specdojo-orchestrator | done    | check:release の静的検査 10 段とテスト 6,677 件が通り、npm audit は 0 件（2026-12-13）                                                                                                                                                                         |
| 4   | npm pack の導入確認（手元）                | specdojo-orchestrator | done    | 0.17.0 の tarball で init・register add・register build（pjr-inbox.md）・.gitignore の報告の除外・orchestrator inbox-triage --dry-run・routine publish --help・doctor が通った。exec run --register --dry-run は名簿が無いため実行の手前で止まる（前回と同じ） |
| 5   | develop への取り込みと PR 本文             | specdojo-orchestrator | done    | cli develop d04ebdc。PR 本文は cli の tmp/release-v0.17.0-pr.md                                                                                                                                                                                                |
| 6   | WSL の導入確認                             | indie                 | skipped | indie の判断で 0.17.0 でも省いた（2026-12-13）。手元の npm pack の導入確認（作業 4）だけで公開へ進む                                                                                                                                                           |
| 7   | push・PR・タグ・npm の公開と公開後の確かめ | indie                 | done    | PR #3 merge・タグ v0.17.0・npm 公開（latest 0.17.0、provenance あり）・Pages deploy を確かめた。CI の flaky は job の再実行で通した（PJR-FC4N）                                                                                                                |

## 5. 対応結果

- cli の CHANGELOG・版（0.17.0）を更新し、check:release・npm audit・npm pack の導入確認を通して develop（d04ebdc）へ取り込んだ。
- indie が `tools/release/publish.mjs` で PR #3 の merge・タグ `v0.17.0`・npm の公開を進めた。PR の checks は、develop への push の run（49050561732）の test が flaky な `tests/src/project/move-check.integration.test.ts`（`.git/objects/maintenance.lock` の ENOENT）で落ちて 2 回止まり、失敗した job の再実行で通った。この flaky は PJR-FC4N で直す。
- 公開の workflow（49055760314）と GitHub Pages の deploy が成功し、indie の stage approve の後、npm の `latest` が 0.17.0 になり、provenance（SLSA v1）が付いていることを確かめた（gitHead c22c047）。
- npm から入れた 0.17.0（`npx -y specdojo@0.17.0`）で、`--version`・`config init`（`.gitignore` の報告の除外を含む）・`register add`・`register build`（`pjr-inbox.md` の生成）・`doctor` が通ることを空のフォルダーで確かめた。
- WSL の導入確認は indie の判断で省いた（作業 6）。
- 残課題: 人の確定の run のフォルダーの名前（PJR-XSZY）と flaky なテスト（PJR-FC4N）を 0.17.1 で直す。受信箱の振り分けの実地の確かめは PJR-A5AP。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
