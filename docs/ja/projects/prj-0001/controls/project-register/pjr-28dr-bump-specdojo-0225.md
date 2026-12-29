---
specdojo:
  id: prj-0001:pjr-28dr-bump-specdojo-0225
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: PM
  registered_at: "2026-12-29T07:05:25Z"
  due_on: "2026-12-30"
---

# PJR-28DR このリポジトリの specdojo を 0.23.0 に上げる

## 1. 概要

specdojo-specdojo の依存の下限を 0.22.2 から 0.23.0 に上げ、配布の写しとの差を確かめる。保護された設定を含むため、オーケストレーターが行い、indie の承認を得て取り込む。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- `package.json` と lockfile の `specdojo` が 0.23.0 で、`npx specdojo --version` が 0.23.0 を返す
- 配布の写しを新しくし、手直しした写しの扱いを 1 つずつ決めてある
- 移行のお知らせを起票し、`catalog validate` にエラーが無い
- 保護された設定の差分は、indie の承認を得て取り込んである

## 4. 作業内容

| No  | 作業                                                    | 担当 | 状態 | メモ                 |
| --- | ------------------------------------------------------- | ---- | ---- | -------------------- |
| 1   | 版上げ・配布の写し・設定の差分を feature ブランチで作る | PM   | open | -                    |
| 2   | 差分を確かめて承認する                                  | PO   | open | 保護された設定を含む |
| 3   | 取り込み、動きを確かめる                                | PM   | open | -                    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
