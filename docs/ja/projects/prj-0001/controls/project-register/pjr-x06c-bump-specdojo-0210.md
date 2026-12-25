---
specdojo:
  id: prj-0001:pjr-x06c-bump-specdojo-0210
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-25T15:06:13Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-25T15:14:53Z"
  conclusion: このリポジトリの依存を specdojo 0.21.0 に上げ、配布の写し 3 件を取り込んだ
  derived_from:
    - PJR-NGHM
---

# PJR-X06C このリポジトリの依存を specdojo 0.21.0 に上げる

## 1. 概要

公開した 0.21.0 の specdojo・docs-lint・docs-site と、配布の写しをこのリポジトリに取り込む

## 2. 入力

<!-- 対話で得た前提・制約・委任範囲を記録する。完了・回答の判定条件とは分ける。 -->

-

## 3. 完了条件

- `package.json` と lock の `specdojo` が 0.21.0、`@specdojo/docs-lint` が 0.10.0、`@specdojo/docs-site` が 0.13.1 になっている。
- `npx specdojo update --files-only` の差分を読み、未編集の写しを取り込んでいる。このリポジトリに合わせて変えた写しは、残すか合わせるかを 1 件ずつ決めて理由を書く。
- `npx specdojo doctor`・`npm run lint:md`・`npx specdojo exec validate --project prj-0001`・文書サイトの組み立てが通る。
- `package.json` と配布の写しは保護された設定なので、差分を示して indie の承認を得てから、feature ブランチの変更を develop へ取り込む。

## 4. 作業内容

| No  | 作業                                   | 担当         | 状態 | メモ                               |
| --- | -------------------------------------- | ------------ | ---- | ---------------------------------- |
| 1   | 版を上げ、配布の写しの差分をまとめる   | orchestrator | done | feature ブランチの worktree で行う |
| 2   | 検査を流し、indie の承認を得て取り込む | orchestrator | done | -                                  |

## 5. 対応結果

- 版を specdojo 0.21.0、docs-lint 0.10.0、docs-site 0.13.1 に上げ、未編集の配布の写し 3 件（`claude-executor.md`・`opencode-executor.md`・`settings.review.json`）を取り込んだ。どれも、実行結果の置き場の指定を `docs/*/` に広げる変更だけである。
- `.devcontainer/devcontainer.json` は、独自の構成を残すという 2026-12-23 の indie の決定に従い、変えていない。
- indie の承認（2026-12-26）を得て、`16ed5392c` を `project/prj-0001/develop` へ取り込んだ（`a25aa2ea5`）。push はしていない。
- `doctor`・`lint:md`・`exec validate`・文書サイトの組み立て（既定の範囲）が通った。公開用の範囲（projects）の組み立ては流していない。

## 6. 関連ドキュメント

- リリース: [[prj-0001:pjr-nghm-release-0-21-0]]
- 前回の更新: [[prj-0001:pjr-5t5a-bump-specdojo-0200]]
