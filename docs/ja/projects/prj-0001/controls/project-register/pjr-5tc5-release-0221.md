---
specdojo:
  id: prj-0001:pjr-5tc5-release-0221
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
  registered_at: "2026-12-27T23:28:51Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-28T03:02:29Z"
  conclusion: 0.22.1 を npm へ公開し、導入と 0.22.0 からの更新が動くことを確かめた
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
| 1   | GitHub の検査と公開の結果を確かめる    | DEV  | done | -    |
| 2   | npm から入れて、導入と更新を確かめる   | DEV  | done | -    |
| 3   | main を develop へ戻し、結果をまとめる | DEV  | done | -    |

## 5. 対応結果

0.22.1 を 2026-12-28 10:50 に npm へ公開した。公開の操作は indie が行い、オーケストレーターが次を確かめた。

- GitHub の検査: `hotfix/0.22.1` の先頭（0ef93d4b）で、`ci` と `Onboarding` が成功した。Mac の 1 件は、機械の割り当てが取れずに取り消され、流し直して成功した。1 回目の送信で落ちた Windows のテスト 3 件は、期待値のパスの書き方だけの問題で、テストを直した。
- 更新の修正要否: 更新の道具（`@specdojo/update`）は直していない。公開したのは `specdojo` だけである。
- npm: `latest` は 0.22.1 で、provenance が付いている。
- 導入: 使い捨てのフォルダに npm から入れ、初期設定と `doctor` が通った。
- 更新: 0.22.0 で初期設定したフォルダで `specdojo update` を流し、0.22.1 に上がった。移行の作業は無かった。
- `main` は、手元の cli の `develop` へ取り込んだ（308cf4a0）。取り込んだ状態で全件のテスト 10,547 件が通った。送信はしていない。
- このリポジトリの依存を上げる todo は PJR-32SG である。

残ること: GitHub の `hotfix/0.22.1` のブランチの削除は indie が行う。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
