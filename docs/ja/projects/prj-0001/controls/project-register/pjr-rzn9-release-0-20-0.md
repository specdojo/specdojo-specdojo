---
specdojo:
  id: prj-0001:pjr-rzn9-release-0-20-0
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-24T03:16:20Z"
  completed_at: "2026-12-24T11:35:41Z"
  conclusion: specdojo 0.20.0（英語版のリリース）、docs-lint 0.9.0、docs-site 0.13.0、update 0.1.2 を npm に公開した
---

# PJR-RZN9 0.20.0 をリリースする

## 1. 概要

英語でも使えるようにした 0.20.0 を公開する。英語版のブランチの確かめ、変更履歴、公開前の検査、公開後の確かめまでを扱う

## 2. 入力

- 0.19.3 は出さず、0.20.0 を英語版のリリースとする（indie、2026-12-24）
- 公開の期限は決まっていない。push・版の更新・公開は indie の承認の後に行う

## 3. 完了条件

- `CHANGELOG.md` に 0.20.0 の節があり、0.19.2 の後に close した項目の「CHANGELOG に書く事項」がすべて入っている。
- 公開の候補で `npm run check:release` と `npm run docs:build` が通り、`npm audit --omit=dev --audit-level=high` の指摘が無い。
- `npm pack` した版を空のリポジトリに入れ、英語と日本語のそれぞれで、`init`・`register add`・`exec run --register` が通る。
- 版の更新（`specdojo` と、変更のあった `packages/*`）と push・PR・公開は、indie の承認を得てから行う。
- 公開の後に npm から入れた版で導入を確かめ、`specdojo-specdojo` の依存を上げる todo を起票する。

## 4. 作業内容

| No  | 作業                                              | 担当         | 状態 | メモ                                                                                |
| --- | ------------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------------- |
| 1   | 変更履歴を集めて 0.20.0 の節を書く                | orchestrator | done | cli の feature/prj-0001/release-v0.20.0 の commit 1fedd23。見出しは未リリースのまま |
| 2   | 公開前の検査と、固めた版での導入を確かめる        | orchestrator | done | 対応結果に書いた。版を上げた後に流し直す                                            |
| 3   | 版を上げ、英語版のブランチを `develop` へ取り込む | orchestrator | done | indie が 2026-12-24 に承認。cli develop の 2d49cc8                                  |
| 4   | push・PR・公開                                    | indie        | done | PR #9。2026-12-24 に npm へ公開                                                     |
| 5   | 公開した版を確かめ、依存を上げる todo を起票する  | orchestrator | done | 公開した版を確かめ、PJR-5T5A を起票した                                             |

## 5. 対応結果

### 公開前の確かめ（2026-12-24）

対象は cli の `feature/v0.20.0-i18n` の `e393f2a` に変更履歴を足した `feature/prj-0001/release-v0.20.0`（`1fedd23`）。版の番号は 0.19.2 のままで、上げた後に検査を流し直す。

| 確かめ                                      | 結果                                                           |
| ------------------------------------------- | -------------------------------------------------------------- |
| `npm run check:release`                     | 成功。静的な検査 10 件、テスト 8,791 件が通った（5 件は skip） |
| `npm run docs:build`                        | 成功                                                           |
| `npm audit --omit=dev --audit-level=high`   | 指摘 0 件。開発用の依存に moderate が 1 件ある                 |
| 英語の設定での導入から実行・close・採点まで | 成功。結果は PJR-AW40                                          |
| 日本語（既定）の設定での導入から実行まで    | 成功                                                           |
| 変更履歴の漏れ                              | close した項目と照合し、PJR-AW40 の分を足した                  |

### 公開の前に残ること

- `specdojo` と、0.19.2 の後に変わった `packages/docs-lint`・`packages/docs-site`・`packages/update` の版を上げる（保護された設定）。
- Windows の実機での確かめは流していない（PJR-GPHK）。

### 版を上げた後の確かめ（2026-12-24）

indie の承認を得て、版（specdojo 0.20.0、docs-lint 0.9.0、docs-site 0.13.0、update 0.1.2）、`validate:history-links` の `--allow-empty`、オーケストレーターの本文と `specdojo-onboarding` の「3 問」への直し、変更履歴の「Windows の実機では未確認」を反映した（cli `b774bb8`）。cli の `develop` へ取り込んだ（`2d49cc8`）。

- 版を上げた後の `npm run check:release`・`docs:build`・`npm audit` は成功。その後に直した導入の skill は、関係するテスト 168 件で確かめた。
- `develop` から固めた版を空のリポジトリに入れ、英語と日本語で `init`・`register add`・`exec run --register`（本物の agent）が通った。
- PR の本文は `cli:tmp/release-v0.20.0-pr.md`。変更履歴の日付は 2026-12-24 とし、公開日が変われば直す。

### 公開と、公開した版の確かめ（2026-12-24）

- 最初の push（`2d49cc8`）では、GitHub の ci と Windows の検査が落ちた。テストの側の問題と、Windows で予約の列のファイルを置き換えられずに止まる不具合 1 件を直した（cli `2c89d78`）。macOS の 2 件は機械が割り当てられず取り消しになり、流し直して通った。
- PR #9 を `main` へ取り込み（`d516f20`）、indie が npm の公開を承認した。`main` の ci も成功した。
- npm の最新は specdojo 0.20.0、docs-lint 0.9.0、docs-site 0.13.0、update 0.1.2。4 つとも provenance が付いている。
- npm から入れた 0.20.0 で、英語と日本語の `init`・`register add`・`exec run --register`（本物の agent）が通った。0.19.2 からの `@specdojo/update` による更新も通った。
- 文書サイトの英語版・日本語版のトップ、英語の Quick Start とコマンドリファレンスが開ける。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
