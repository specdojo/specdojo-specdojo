---
specdojo:
  id: prj-0001:pjr-d8y0-bump-specdojo-0220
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
  registered_at: "2026-12-27T11:39:24Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-27T14:09:53Z"
  conclusion: specdojo を 0.22.0、docs-site を 0.13.2 に上げ、配布の写しと指示文を合わせた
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
| 1   | 版を上げ、配布の写しと指示文の差分をまとめる | orchestrator | done | feature ブランチの worktree で行う |
| 2   | 検査を流し、indie の承認を得て取り込む       | orchestrator | done | -                                  |
| 3   | 起動し直して通知を確かめる                   | indie        | done | 23:05 に依頼の通知が届いた         |

## 5. 対応結果

### 5.1. 版の更新と写しの更新（2026-12-27）

`c9c281c0d` で変え、indie の承認を得て手元の `develop` へ取り込んだ。

| 対象                    | 変えたこと                                                                                                     |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- |
| 依存                    | `specdojo` 0.22.0、`@specdojo/docs-site` 0.13.2。`@specdojo/docs-lint` は 0.10.0 のまま                        |
| 配布の写し              | 未編集の 11 件を更新し、skill `specdojo-commit-message` の 2 ファイルを足した                                  |
| 権限の設定              | 送信の範囲を見せるだけの `push-range` を確認なしで許した。`guarded-push` は今までどおり毎回確認する            |
| 指示文と運用メモ        | 範囲の確認を `push-range` に変えた。運用メモの commit の決まりは skill を指し、1 行 100 文字の制限だけを残した |
| `.claude/settings.json` | 重複していた 1 行を消した                                                                                      |

手直しのある次の 2 件は残し、理由を `.specdojo/distributed-files.json` に書いた。

- `.specdojo/claude/settings.edit.json`: 雛形との違いは、`npm --prefix` の run と test を許す 2 行だけである。
- `.devcontainer/devcontainer.json`: 独自の構成のため残す（2026-12-23 に indie が判断）。雛形の変更は worktree の置き場の決め方で、ここは既定の `../worktrees` に volume を合わせてある。

### 5.2. 検証（2026-12-27）

配布の写しの見直しは 0 件、`specdojo doctor`・`npm run lint:md`・`exec validate` は合格。文書サイトは公開の workflow と同じ `specdojo-docs-site build` で組み立てられた。

### 5.3. 残り

本体の作業ツリーの `node_modules` は 0.21.0 のままである。動いているオーケストレーターがそこから起動しているため、終了してから `npm install` を流す。起動し直した後に、登録簿の変化の通知が届くことを確かめ、結果を PJR-A7JR に書く。

### 5.4. 起動し直した後の確認（2026-12-27）

本体の作業ツリーの `node_modules` は、`specdojo` 0.22.0、`@specdojo/docs-site` 0.13.2 になっている。起動し直したオーケストレーターに、prj-0002 からの依頼 6 件の通知が 23:05 に届いた。結果は PJR-A7JR に書いた。上の「残り」は、これで無くなった。

## 6. 関連ドキュメント

- [[prj-0001:pjr-d0kx-release-0-22-0]]
- [[prj-0001:pjr-a7jr-attach-idle-background-footer]]
