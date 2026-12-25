---
specdojo:
  id: prj-0001:pjr-nghm-release-0-21-0
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-25T12:02:32Z"
  completed_at: "2026-12-25T15:10:31Z"
  conclusion: specdojo 0.21.0・docs-site 0.13.1・docs-lint 0.10.0 を公開した。文書サイトより npm が数分先になったが、今はガイドも開ける
  commit_type: chore
  commit_scope: release
---

# PJR-NGHM 0.21.0 をリリースする

## 1. 概要

0.20.0 の後の機能の追加と不具合の直しをまとめて公開する。変更履歴、公開前の検査、公開後の確かめまでを扱う

## 2. 入力

- stable への機能の追加（register close の --allow-owner-mismatch、設定の evidence.exclude）があるため、パッチではなくマイナーで出す（indie が 2026-12-25 に承認）
- indie が 2026-12-25 に承認したのは、版の番号と変更履歴を feature ブランチに用意するところまで。push・タグ・npm とサイトの公開は、それぞれ改めて承認を得る
- 公開の期限は決まっていない

## 3. 完了条件

- `CHANGELOG.md` に 0.21.0 の節があり、0.20.0 の後に close した項目の「CHANGELOG に書く事項」がすべて入っている。
- 公開の候補で `npm run check:release` と `npm run docs:build` が通り、`npm audit --omit=dev --audit-level=high` の指摘が無い。隣のリポジトリも自分の設定も無い複製で、`ci.yml` と同じ段が通る。
- `npm pack` した版を空のリポジトリに入れ、日本語と英語のそれぞれで、`init`・`register add`・`exec run --register` が通る。0.20.0 からの更新も通る。
- 版の更新（`specdojo` と、変更のあった `packages/*`）は feature ブランチで用意する。`develop` への取り込み・push・PR・公開は、indie の承認を得てから行う。
- 文書サイトを npm より先に公開する。`doctor` が案内する環境の準備ガイドの URL が、npm の公開の時に開ける。
- 公開の後に npm から入れた版で導入を確かめ、`specdojo-specdojo` の依存を上げる todo を起票する。

## 4. 作業内容

| No  | 作業                                             | 担当         | 状態 | メモ                                                   |
| --- | ------------------------------------------------ | ------------ | ---- | ------------------------------------------------------ |
| 1   | 変更履歴を照合し、版を上げて 0.21.0 の節を書く   | orchestrator | done | -                                                      |
| 2   | 公開前の検査と、固めた版での導入を確かめる       | orchestrator | done | -                                                      |
| 3   | `develop` へ取り込む                             | orchestrator | done | cli develop の f265280。indie の承認で origin へ送った |
| 4   | push・PR・公開                                   | indie        | done | -                                                      |
| 5   | 公開した版を確かめ、依存を上げる todo を起票する | orchestrator | done | -                                                      |

## 5. 対応結果

### 5.1. 公開前の確かめ（2026-12-25）

対象は cli の `feature/prj-0001/release-v0.21.0`（`c5674af`）。版は specdojo 0.21.0、docs-lint 0.10.0、docs-site 0.13.1。update は変更が無く 0.1.2 のまま。

| 確かめ                                    | 結果                                                                                        |
| ----------------------------------------- | ------------------------------------------------------------------------------------------- |
| 変更履歴の漏れ                            | 0.20.0 の後に close した項目と照合し、漏れ無し                                              |
| `npm run check:release`                   | 成功。テスト 9,144 件が通った（5 件は skip）                                                |
| `npm run docs:build`                      | 成功                                                                                        |
| `npm audit --omit=dev --audit-level=high` | 指摘 0 件                                                                                   |
| GitHub と同じ条件の複製での検査           | build・typecheck・lint:ts・test:unit・test:integration・test:docs・validate:schema とも成功 |
| 固めた版の導入から実行まで                | 日本語と英語で、`init`・`register add`・本物の agent の `exec run --register` が成功        |
| 0.20.0 からの更新                         | 配布物 3 件の差分を示し、`--apply-unmodified` で更新できた。更新後の `doctor` も成功        |

### 5.2. 公開の前に残ること

- WSL と Windows・macOS の実機では確かめていない。環境の準備ガイドの、その 3 つの章の手順も実機では未確認。
- 変更履歴の日付は仮に 2026-12-25 とした。公開日が変われば直す。
- 文書サイトの公開が終わり、環境の準備ガイドの URL が開けることを確かめてから、npm の承認へ進む。

### 5.3. 公開の後の確かめ（2026-12-26）

- indie が PR #10 を `main` に取り込み、タグと npm の公開を済ませた。npm の `latest` は specdojo 0.21.0、docs-site 0.13.1、docs-lint 0.10.0。
- 公開の前に、Windows の検査で見つかった不具合を直した（[[prj-0001:pjr-wr0y-trace-touched-windows-short-path]]）。公開した版は cli の `aa8d77f` で、macOS・Windows・Ubuntu の検査がすべて通っている。macOS の検査は機械の空きが無く取り消されたため、1 回やり直した。
- npm から入れた版で、日本語と英語の `init`・`register add`・`doctor` が成功した。`exec run` は固めた版で確かめ、npm の版では流していない。
- このリポジトリの作業ツリーで 0.20.0 から上げ、`update --files-only --apply-unmodified` で配布の写しを更新できた。依存を上げる作業は [[prj-0001:pjr-x06c-bump-specdojo-0210]] で行う。
- **守れなかった順番**: 文書サイトより先に npm が公開された（npm は 0 時 4 分、サイトは 0 時 9 分までに完了）。その間の数分は、`doctor` が案内する環境の準備ガイドが 404 だった。今は日英とも開ける。
- WSL・Windows・macOS の実機での確かめは、公開の後も残っている。

## 6. 関連ドキュメント

- 前のリリース: [[prj-0001:pjr-rzn9-release-0-20-0]]
- 版の決まり: [[prj-0001:pjr-xrd5-experimental-patch-policy]]、[[prj-0001:pjr-zkhb-release-rule-ifx-ledger-decisions]]
