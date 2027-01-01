---
specdojo:
  id: prj-0001:pjr-qmj9-devcontainer-d2-cli-missing
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2027-01-01T01:57:46Z"
---

# PJR-QMJ9 Dev Container の雛形に D2 CLI が入らず、作ったままの環境で文書サイトが起動しない

## 1. 課題内容

`init --devcontainer` と `devcontainer scaffold` の雛形は文書サイトのポートを公開するが、D2 CLI を入れない。同梱の型に D2 の図があるため、利用リポジトリに D2 の図が無くても、`specdojo-docs-site` の `dev` と `build` が `D2 CLI not found` で止まる。

## 2. 入力

- 利用側（coderdojo-lessons-specdojo、specdojo 0.23.4・docs-site 0.13.3、Linux arm64 の Dev Container）で、D2 CLI が無い状態で `docs-site` の `build` と `dev` を流すと、どちらも `D2 CLI not found: install d2 v0.9.0 and add it to PATH.` で止まった（2027-01-01）。利用リポジトリの文書に `d2` のコードブロックは無い。D2 CLI 0.9.0 を PATH に置くと、どちらも通った。
- 0.23.4 の `devcontainer scaffold --provider claude` を `minimal`・`recommended`・`full` で生成し、どの `.devcontainer/` にも D2 の導入が無いことを確かめた。
- D2 CLI が要ることは、文書編集ガイドと docs-site の README には書いてある。一方、リモート開発ガイドの文書サイトの説明は、Vite を差し替えた後に `specdojo-docs-site dev` を起動すれば閲覧できるとし、D2 CLI に触れていない。`doctor` も、D2 CLI が無いことを示さなかった。
- 本家のリポジトリの `.devcontainer/install-d2.sh` は、版と SHA-256 を固定して D2 CLI を入れている。利用側も、同じ形の処理を `post-create.sh` に足して対応した。
- 直し方の候補は、雛形の `post-create.sh` で D2 CLI を入れる、`doctor` で不足を示す、リモート開発ガイドに書く、D2 CLI が無いときは図だけを省いて警告にする、の 4 つ。どれを採るかは本家で決める。
- 仕分け（2027-01-01、specdojo-orchestrator）: 優先度の案は high（今は medium）。理由: 作ったままの環境で文書サイトが起動せず、新しい利用者が最初につまずくため、次のパッチ 0.23.5 で直す

## 3. 影響範囲

| 観点         | 影響                                                                                    |
| ------------ | --------------------------------------------------------------------------------------- |
| スコープ     | Dev Container の雛形、`specdojo-docs-site` の `dev`、`doctor`、案内の文書               |
| スケジュール | 次のパッチ 0.23.5 に入れる                                                              |
| コスト       | 雛形から作るコンテナの最初の作成で、D2 CLI を取得する時間が増える                       |
| 品質         | 新しく使い始めた利用者の最初の起動が止まらなくなる。公開用の `build` は今の厳しさを保つ |
| 関係者       | 文書サイトを使う利用者                                                                  |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
