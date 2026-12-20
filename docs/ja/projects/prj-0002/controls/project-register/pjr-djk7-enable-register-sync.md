---
specdojo:
  id: prj-0002:pjr-djk7-enable-register-sync
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: specdojo-orchestrator
  registered_at: "2026-12-20T07:07:06Z"
  completed_at: "2026-12-20T07:14:30Z"
  conclusion: prj-0002 の登録簿の同期を有効にし、専用ブランチ 3 本を作り、記帳と develop への取り込みが専用ブランチ経由になることを確かめた
  derived_from:
    - PJR-WJAA
---

# PJR-DJK7 登録簿の同期（専用ブランチ）を有効にする

## 1. 概要

PJR-WJAA の決定（A）に従い、prj-0002 の設定で sync を有効にし、専用ブランチを作って、記帳と develop への取り込みが専用ブランチ経由になることを確かめる。

## 2. 入力

- indie が PJR-WJAA で A（同期を有効にする）と回答した（2026-12-20）。
- 手順の正本: 登録簿運用ガイドの「同期を導入する」。設定を含む develop の commit を origin へ入れてから register branch-push で専用ブランチを用意する。

## 3. 完了条件

- prj-0002 の `.specdojo/specdojo.config.json` の `projects.prj-0002` に `"sync": { "enabled": true }` だけが足され、ほかのキーは変わっていない。変更は `feature/prj-0002/register-sync` で commit し、develop へ `--no-ff` で取り込み、`guarded-push` で origin の develop へ送ってある。
- `register branch-push --project prj-0002` で、origin に `project/prj-0002/sync/register`・`project/prj-0002/sync/exec-events`・`project/prj-0002/sync/routine-reports` ができている（`git ls-remote` で確かめる）。
- この todo の記帳（`register update --commit`）が専用ブランチへ commit・push され、develop へは `register branch-merge --project prj-0002` で取り込まれる。develop で直接記帳していない。
- `npx specdojo doctor`・`register changes --project prj-0002`・`exec validate --project prj-0002 --records-only` が誤りなく通る。
- 運用メモ（`where playbook --project prj-0002`）の「ブランチと置き場」に、記帳は専用ブランチへ送られること、develop の作業の前に `register branch-merge` を流すこと、develop の設定や workflow を変えたら `register branch-refresh` を流すことを書いている。

## 4. 作業内容

| No  | 作業                                                   | 担当                  | 状態 | メモ                                                              |
| --- | ------------------------------------------------------ | --------------------- | ---- | ----------------------------------------------------------------- |
| 1   | 設定に sync を足し、develop へ取り込んで push する     | specdojo-orchestrator | done | 437b86548・c210aa6d5、develop を push                             |
| 2   | register branch-push で専用ブランチを作る              | specdojo-orchestrator | done | sync/register・exec-events・routine-reports を c210aa6d5 から作成 |
| 3   | 記帳と取り込みが専用ブランチ経由になったことを確かめる | specdojo-orchestrator | done | e1728d8b1                                                         |
| 4   | 運用メモに同期の運用を書く                             | specdojo-orchestrator | done | 2baf0d4d0                                                         |

## 5. 対応結果

- 実施内容: `projects.prj-0002` に `"sync": { "enabled": true }` だけを足し（437b86548）、develop へ取り込んで（c210aa6d5）origin へ送った。`register branch-push --project prj-0002` で `sync/register`・`sync/exec-events`・`sync/routine-reports` を c210aa6d5 から作り、origin へ送った。運用メモの「ブランチと置き場」を同期を使う運用に書き換えた（2baf0d4d0、develop へ 7af311113）。
- 確かめたこと:
  - `git ls-remote` で origin に 3 本の専用ブランチがある。
  - この todo の作業 1・2 の記帳（000490ae1・fd7a8d394）は専用 worktree に書かれて `origin/project/prj-0002/sync/register` へ送られ、develop は変わらなかった。`register branch-merge --project prj-0002` で develop へ取り込まれた（e1728d8b1）。
  - doctor に設定の誤りは無い（残る `[!!]` は意図して残した配布ファイルの違いだけ、prj-0001:PJR-DEDE）。`register changes --project prj-0002` と `exec validate --project prj-0002 --records-only` が通った。
- 補足: PJR-WJAA の入力には「使わないと決めた記録も無い」とあったが、運用メモに 2026-12-09 の indie の判断（使わない）が残っていた。WJAA の決定でこれを改め、運用メモにその旨を書いた。
- 残り: prj-0001 からの次の起票が専用ブランチへ届くことは、次の起票のときに確かめる。

## 6. 関連ドキュメント

- 決定: prj-0002:PJR-WJAA
- [[specdojo:register-operation-guide|登録簿運用ガイド]]
