---
specdojo:
  id: prj-0001:pjr-8dsg-release-v0-17-1
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: specdojo-orchestrator
  registered_at: "2026-12-13T06:25:32Z"
  due_on: "2026-12-13"
  completed_at: "2026-12-13T07:12:29Z"
  conclusion: 0.17.1 を npm へ公開し（latest・provenance・Pages を確認）、npm から入れた版で導入を確かめた
---

# PJR-8DSG specdojo 0.17.1 をリリースする

## 1. 概要

0.17.0 に上げた利用者の commit を止める notice apply の表の整形の不具合（TDCD）と、人の確定の run のフォルダーの名前（XSZY）を直した 0.17.1 を公開する

## 2. 入力

- 利用者の判断（2026-12-13、indie）: TDCD・XSZY・FC4N を 0.17.1 として早めに出し、PJR-ERGC は 0.18.0 に回す（A 案）

## 3. 完了条件

- `cli:CHANGELOG.md` の `## [0.17.1] - <公開日>` に、v0.17.0 の版の更新（2026-12-13 00:42Z）の後に close した項目のうち利用者に影響する変更（PJR-XSZY・PJR-TDCD）が入り、`## [Unreleased]` が空になっている。PJR-FC4N（テストだけの修正）と、文書の手直しの項目（PEJQ・VEHX・X1RW・Y5AC・CPZH）は利用者に影響しないため入れない。
- `specdojo` の版が 0.17.1 になり、`@specdojo/docs-site`（0.11.0）と docs-lint（0.7.1）は変更が無いため版を変えない。
- `npm ci`（`packages/*` も）の後に `npm run check:release` と `npm audit --omit=dev --audit-level=high` が通る。
- `npm pack` した tarball を空のリポジトリに入れ、`init`・`register add` と、この版で変えた機能（表を含む節を書いた個票が `prettier --check` を通る、`notice apply --dry-run`、`exec shorten-run-dirs --dry-run`）が動く。WSL の導入確認は利用者が行うか省くかを決め、結果を個票に記録する。
- 利用者が `tools/release/publish.mjs` で PR・タグ・npm の公開を進め、npm の `latest` が 0.17.1 になり、provenance と GitHub Pages の deploy の完了を確かめる。
- npm から入れた 0.17.1 で導入を確かめる。

## 4. 作業内容

| No  | 作業                                       | 担当                  | 状態    | メモ                                                                                                                                                      |
| --- | ------------------------------------------ | --------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 範囲の項目の close の確かめと起票          | specdojo-orchestrator | done    | v0.17.0 の版の更新の後に close した項目を register event から集めた（XSZY・FC4N・TDCD と文書の手直し 5 件）                                               |
| 2   | CHANGELOG の 0.17.1 の節と版の更新         | DEV                   | done    | cli feature/prj-0001/release-v0.17.1 5b317cb。TDCD・XSZY の 2 件（不具合修正）。FC4N と文書の手直しは利用者に影響しないため入れない                       |
| 3   | npm ci と check:release・npm audit         | specdojo-orchestrator | done    | check:release の静的検査 11 段とテスト 6,694 件が通り、npm audit は 0 件（2026-12-13）                                                                    |
| 4   | npm pack の導入確認（手元）                | specdojo-orchestrator | done    | 0.17.1 の tarball で init・register add（表を含む節が prettier --check を通る）・notice apply --dry-run・exec shorten-run-dirs --dry-run・doctor が通った |
| 5   | develop への取り込みと PR 本文             | specdojo-orchestrator | done    | cli develop 7cce78f。PR 本文は cli の tmp/release-v0.17.1-pr.md                                                                                           |
| 6   | WSL の導入確認                             | indie                 | skipped | indie の判断で 0.17.1 でも省いた（2026-12-13）。手元の npm pack の導入確認（作業 4）だけで公開へ進む                                                      |
| 7   | push・PR・タグ・npm の公開と公開後の確かめ | indie                 | done    | PR・タグ v0.17.1・npm 公開（latest 0.17.1、provenance あり）・Pages deploy を確かめた                                                                     |

## 5. 対応結果

- cli の CHANGELOG・版（0.17.1）を更新し、check:release（静的検査 11 段・テスト 6,694 件）・npm audit（0 件）・npm pack の導入確認を通して develop（7cce78f）へ取り込んだ。
- indie が `tools/release/publish.mjs` で PR・タグ `v0.17.1`・npm の公開を進め、stage approve の後、npm の `latest` が 0.17.1 になり、provenance（SLSA v1）が付いていることを確かめた（gitHead 567a800）。公開の workflow と GitHub Pages の deploy も成功した。
- npm から入れた 0.17.1（`npx -y specdojo@0.17.1`）で、`--version`・`config init`・日本語の表を含む節を書いた `register add`（個票が `prettier --check` を通る）・`doctor` が通ることを空のフォルダーで確かめた。
- WSL の導入確認は indie の判断で省いた（作業 6）。
- 残課題: 同じ ID の project を区別する PJR-ERGC は 0.18.0 で扱う。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
