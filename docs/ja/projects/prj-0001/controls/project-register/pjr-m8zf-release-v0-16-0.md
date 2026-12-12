---
specdojo:
  id: prj-0001:pjr-m8zf-release-v0-16-0
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-12T00:44:50Z"
  due_on: "2026-12-12"
  completed_at: "2026-12-12T04:34:58Z"
  conclusion: specdojo 0.16.0 と @specdojo/docs-site 0.11.0 を公開した。WSL の導入確認は indie の判断で省いた
---

# PJR-M8ZF v0.16.0（specdojo 0.16.0・@specdojo/docs-site 0.11.0）を公開する

## 1. 概要

routine の同期ブランチと実行の取り合い、projects のサイトのサイドバーの軽量化、register update の表・節のオプション、オーケストレーターの任せる範囲などを含む版を公開する。docs-lint は変わっていないため 0.7.1 のまま

## 2. 入力

- 利用者の判断（2026-12-11）: 次の版は specdojo 0.16.0・@specdojo/docs-site 0.11.0。リリースの後は kata の整備に力を入れる。
- 範囲: v0.15.1 のタグ（2026-12-10 06:02 JST）の後に close した 30 件。この期間の項目は CHANGELOG の [Unreleased] に直接書く旧方で、「CHANGELOG に書く事項」の節はない。M53W の update の判定の行だけが抜けていたため、0.16.0 の節に足した。

## 3. 完了条件

- `cli:CHANGELOG.md` の `## [0.16.0] - 2026-12-12` に、v0.15.1 の後に close した項目のうち利用者に影響する変更がすべて入り、`## [Unreleased]` が空になっている。
- `specdojo` の版が 0.16.0、`@specdojo/docs-site` が 0.11.0 になり、docs-lint は 0.7.1 のまま。
- `npm ci`（`packages/*` も）の後に `npm run check:release` と `npm audit --omit=dev --audit-level=high` が通る。
- `npm pack` した tarball を空のリポジトリに入れ、`init`・`register add`・`exec run --register` と、この版で変えた機能（`register update --work-row` など）が動く。WSL の導入確認は利用者が行い、結果を対応結果に残す。
- 利用者が `tools/release/publish.mjs` で PR・タグ・npm の公開を進め、npm の `latest` が 0.16.0 になり、provenance と GitHub Pages の deploy の完了を確かめる。
- npm から入れた 0.16.0 で導入を確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当                  | 状態    | メモ                                                                                                                                                                                                                                                                                                                                                         |
| --- | -------------------------------------------- | --------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | CHANGELOG の節と版の更新（feature ブランチ） | specdojo-orchestrator | done    | cli の feature/prj-0001/release-v0.16.0 に 6218901 で commit した（M53W の行を足した）                                                                                                                                                                                                                                                                       |
| 2   | `npm ci`・`check:release`・audit             | specdojo-orchestrator | done    | cli の release ブランチで npm ci（packages/* も）の後、check:release（テスト 6,643 件）と npm audit --omit=dev --audit-level=high（0 件）が通った                                                                                                                                                                                                            |
| 3   | `npm pack` の導入確認（手元）                | specdojo-orchestrator | done    | npm pack の 0.16.0 を空のリポジトリへ入れ、init --yes --provider claude --no-tmux・register add・register update --work-add / --work-row・doctor が通った。exec run --register --dry-run は計画まで進み、agent の名簿が無いため実行の手前で止まる（前回と同じ）                                                                                              |
| 4   | WSL の導入確認                               | indie                 | skipped | indie の判断で 0.16.0 では省いた（2026-12-12）。手元の npm pack の導入確認（作業 3）だけで公開へ進む                                                                                                                                                                                                                                                         |
| 5   | develop への取り込みと push、PR の本文       | specdojo-orchestrator | done    | cli の develop へ c6486e5 で取り込み、guarded-push で e30c39f..c6486e5（2 件）を送った。project の develop も 206c4d0c..aa0faf1d（7 件）を送った。PR #2 の windows-git-bash が section-entry-pages のテストの区切り（\ と /）で落ちたため、テストを直して 60326b9 で取り込み、c6486e5..60326b9（2 件）を送った。PR の本文は cli の tmp/release-v0.16.0-pr.md |
| 6   | `publish.mjs` の実行と npm の公開の承認      | indie                 | done    | indie が publish.mjs を流し、PR #2 の merge・タグ v0.16.0 / docs-site-v0.11.0・npm の stage の承認まで終えた                                                                                                                                                                                                                                                 |
| 7   | 公開後の確かめ                               | specdojo-orchestrator | done    | npm の latest（0.16.0 / 0.11.0）・provenance・npm 公開と Pages の deploy の成功を確かめ、npm から入れた 0.16.0 で init・register add・doctor が通った                                                                                                                                                                                                        |

## 5. 対応結果

specdojo 0.16.0 と `@specdojo/docs-site` 0.11.0 を公開した（2026-12-12）。

- CHANGELOG: `cli:CHANGELOG.md` の `## [0.16.0] - 2026-12-12` に、v0.15.1 の後に close した項目の事項をまとめ、`## [Unreleased]` を空にした。docs-lint は 0.7.1 のまま。
- 検査: `npm ci`（`packages/*` も）の後に `npm run check:release`（テスト 6,643 件）と `npm audit --omit=dev --audit-level=high`（0 件）が通った。
- 導入確認（手元）: `npm pack` の tarball で `init`・`register add`・`register update --work-add` / `--work-row`・`doctor` が通り、`exec run --register --dry-run` は計画まで進んだ（agent の名簿が無いため実行の手前で止まる。前回と同じ）。
- WSL の導入確認: indie の判断で 0.16.0 では省いた。
- 公開: indie が `publish.mjs` で PR #2 を作り、merge commit `6f2f9f8` に `v0.16.0`・`docs-site-v0.11.0` のタグを付けて公開を承認した。PR #2 の必須チェック windows-git-bash が `section-entry-pages` のテストの区切り（`\` と `/`）で落ちたため、テストの期待値を `path.join` で作るよう直し（cli `4859e5e`、develop へ `60326b9`）、送り直して通した。実装は変えていない。
- 公開後: npm の `latest` は specdojo 0.16.0・`@specdojo/docs-site` 0.11.0、両方に SLSA provenance があり、npm 公開 2 件と GitHub Pages の deploy の workflow が成功した。
- npm から入れた 0.16.0: 空のリポジトリで `specdojo --version`（0.16.0）・`init --yes --provider claude --no-tmux`・`register add`・`doctor` が通った。

残課題: 名簿の無い新しいリポジトリで `exec run --register` が実行の手前で止まる扱いは前回から変えていない。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
