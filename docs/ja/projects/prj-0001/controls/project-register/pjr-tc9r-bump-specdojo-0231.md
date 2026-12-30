---
specdojo:
  id: prj-0001:pjr-tc9r-bump-specdojo-0231
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: PM
  registered_at: "2026-12-30T10:53:57Z"
  due_on: null
  completed_at: "2026-12-30T11:32:33Z"
  conclusion: このリポジトリの specdojo を 0.23.1、docs-lint を 0.10.2 に上げた
  derived_from:
    - PJR-J6ZZ
---

# PJR-TC9R このリポジトリの specdojo を 0.23.1 に上げる

## 1. 概要

公開した 0.23.1 を入れ、実行のログを Git の管理から外す設定を足す

## 2. 入力

- 0.23.1 は 2026-12-30 に公開した。残っているログの管理外しは PJR-KFGX で行い、この項目の取り込みの後に進める

## 3. 完了条件

- 依存の `specdojo` が 0.23.1、`@specdojo/docs-lint` が 0.10.2 になり、`npx specdojo --version` が 0.23.1 を返す
- 配布の写しの差分を確かめ、更新したもの・残したものと理由を対応結果に書いている
- Git の管理から外す実行のログと計測の行が、除外の設定に入っている
- 共通の設定は `main` から切ったブランチで直し、承認を得てから `main` と `develop` に取り込んでいる
- 取り込みの後に、起票の試し（`--dry-run`）と `catalog validate` が通る

## 4. 作業内容

| No  | 作業                                                 | 担当 | 状態 | メモ |
| --- | ---------------------------------------------------- | ---- | ---- | ---- |
| 1   | 版上げ・配布の写し・除外の設定の差分をブランチで作る | PM   | done | -    |
| 2   | 差分を確かめて承認する                               | PO   | done | -    |
| 3   | 取り込み、動きを確かめる                             | PM   | done | -    |

## 5. 対応結果

2026-12-30 に、indie の承認を得て `feature/prj-0001/bump-specdojo-0231`（`8b85f170a`）を `main` と `develop` に取り込んだ。

- 依存: `specdojo` を 0.23.1、`@specdojo/docs-lint` を 0.10.2 に上げた。
- 除外の設定: 実行のログと計測の 4 行と、`.env.example` を除外しない 1 行を足した。
- 配布の写し: `develop` の中身で比べ、更新の要るものは無かった。`main` だけで比べると、project の設定が無いため lefthook の確認 2 つを外す案が出る。この案は入れていない。
- 確かめたこと: `npx specdojo --version` は 0.23.1。`catalog validate` と起票の `--dry-run` は終了コード 0。移行のお知らせは残っていない。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
