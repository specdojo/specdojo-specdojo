---
specdojo:
  id: prj-0001:pjr-5tc5-release-0221
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T23:28:51Z"
  due_on: "2026-12-28"
  commit_type: chore
  commit_scope: release
---

# PJR-5TC5 specdojo 0.22.1 を公開する

## 1. 概要

0.22.0 の不具合を直したパッチ 0.22.1 を公開し、導入と更新を確かめる。

## 2. 入力

- 範囲: `hotfix/0.22.1`（`main` の 0.22.0 から切り、不具合の直しだけを入れた）。対象は `CHANGELOG.md` の 0.22.1 の節の項目
- 手順: skill `prj-0001-release`
- indie の承認（2026-12-28）: 版・変更履歴・BWSK の skill の直しを `hotfix/0.22.1` に取り込み、GitHub へ送信する。Dev Container の 1 行の差分の案内も含める
- PR の作成・merge、タグ、npm の承認は indie が `tools/release/publish.mjs` で行う

## 3. 完了条件

- `hotfix/0.22.1` の先頭の commit で、GitHub の `ci` と `Onboarding`（Windows と macOS を含む）が成功している。
- 更新の修正要否を確かめ、結果を対応結果に書いてある。
- npm の `latest` が 0.22.1 になり、provenance が付いている。
- npm から入れた 0.22.1 で、導入と 0.22.0 からの更新が動くことを確かめてある。
- `main` を cli の `develop` へ取り込んである。
- このリポジトリの `specdojo` の依存を 0.22.1 へ上げる todo を起票してある。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
