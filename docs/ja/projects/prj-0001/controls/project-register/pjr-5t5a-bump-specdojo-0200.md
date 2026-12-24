---
specdojo:
  id: prj-0001:pjr-5t5a-bump-specdojo-0200
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: DEV
  registered_at: "2026-12-24T11:34:54Z"
  derived_from:
    - PJR-RZN9
---

# PJR-5T5A specdojo-specdojo の依存を 0.20.0 の版に上げる

## 1. 概要

公開した 0.20.0 の specdojo・docs-lint・docs-site と、配布の写しをこのリポジトリに取り込む

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- `package.json` と lock の `specdojo` が 0.20.0、`@specdojo/docs-lint` が 0.9.0、`@specdojo/docs-site` が 0.13.0 になっている。
- `npx specdojo update --files-only` の差分を読み、未編集の写し（オーケストレーターの本文・skill など）を取り込んでいる。このリポジトリに合わせて変えた写しは、残すか合わせるかを 1 件ずつ決めて理由を書く。
- `npx specdojo doctor`・`npm run lint:md`・`npx specdojo exec validate --project prj-0001`・文書サイトの組み立てが通る。
- `package.json` と配布の写しは保護された設定なので、差分を示して indie の承認を得てから、feature ブランチで反映する。

## 4. 作業内容

| No  | 作業                                   | 担当         | 状態 | メモ                                         |
| --- | -------------------------------------- | ------------ | ---- | -------------------------------------------- |
| 1   | 版を上げ、配布の写しの差分をまとめる   | orchestrator | open | feature ブランチの worktree で行う           |
| 2   | 検査を流し、indie の承認を得て取り込む | orchestrator | open | 取り込んだ後にオーケストレーターを起動し直す |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
