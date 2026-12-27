---
specdojo:
  id: prj-0001:pjr-d8y0-bump-specdojo-0220
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-27T11:39:24Z"
  due_on: "2026-12-28"
  derived_from:
    - PJR-D0KX
---

# PJR-D8Y0 このリポジトリの specdojo を 0.22.0 に上げる

## 1. 概要

公開した 0.22.0 をこのリポジトリでも使い、新しい skill と `push-range` を使えるようにする。今の依存は `specdojo` 0.21.0、`@specdojo/docs-site` 0.13.1 である。PJR-D0KX から引き継ぐ。

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- `package.json` と lock の `specdojo` が 0.22.0、`@specdojo/docs-site` が 0.13.2 になっている。
- `npx specdojo update --files-only` の差分を読み、新しく配るファイルと未編集の写しを取り込んでいる。このリポジトリに合わせて変えた写しは、残すか合わせるかを 1 件ずつ決めて理由を書く。
- `CLAUDE.md`・`AGENTS.md`・`.claude/settings.json`・オーケストレーター運用メモの、送信の範囲の確認と commit の決まりが、`push-range` と skill `specdojo-commit-message` に合っている。重なる決まりは 1 か所にまとめる。
- `npx specdojo doctor`・`npm run lint:md`・`npx specdojo exec validate --project prj-0001`・文書サイトの組み立てが通る。
- 保護された設定と配布の写しは、差分を示して indie の承認を得てから、feature ブランチの変更を develop へ取り込む。
- 取り込んだ後にオーケストレーターを起動し直し、登録簿の変化の通知が届くことを確かめる。結果を PJR-A7JR に書く。

## 4. 作業内容

| No  | 作業                                         | 担当         | 状態 | メモ                               |
| --- | -------------------------------------------- | ------------ | ---- | ---------------------------------- |
| 1   | 版を上げ、配布の写しと指示文の差分をまとめる | orchestrator | open | feature ブランチの worktree で行う |
| 2   | 検査を流し、indie の承認を得て取り込む       | orchestrator | open | -                                  |
| 3   | 起動し直して通知を確かめる                   | indie        | open | -                                  |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
