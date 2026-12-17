---
specdojo:
  id: prj-0001:pjr-cfnd-sync-auto-intake-all-runs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-17T03:49:02Z"
  due_on: null
  block_reason: "executor rate limit reached; rate limit fallback: opus-executor -> sonnet-executor at 2026-12-17T12:40:21.427Z"
  derived_from:
    - PJR-2TX0
  commit_type: feat
  commit_scope: exec
---

# PJR-CFND sync の自動の取り込みを、register の worktree 実行以外にも広げる

## 1. 概要

schedule の実行・in-place の実行・exec plan などでも、始める前に sync ブランチを手元の develop へ自動で取り込む

## 2. 入力

- 利用者の決定（indie、2026-12-17）: sync は手元で自動で取り込む。0.19.0 に含める
- 今は exec run --register --worktree だけが worktree を作る前と成功後に取り込む（src/exec/run/register-worktree.ts・register-finalize.ts の mergeRegisterBranch）。schedule の実行には取り込みがない

## 3. 完了条件

- sync（互換の `register_sync` を含む）が有効な project で、`exec run` の `--task`・`--auto`（`--loop`・`--parallel` を含む）・in-place の `--register`、`exec resume`、`exec cycle`、`exec plan` が、タスクや個票を読む前に sync ブランチを手元の現在のブランチへ取り込む。既存の `mergeRegisterBranch` を使い、同じ処理を 2 つ持たない。
- 取り込みは run の始まりに、lifecycle のロックの中で行う。`--loop` は回の始まりごとに行う。並行する worktree の統合と取り合わない。
- `--dry-run` では取り込まず、取り込む予定だけを表示する。sync が無効な project では何もしない。
- 取り込みが衝突や未 commit の変更で失敗したら、agent を起動せず、claim も残さずに終了コード 1 で止まり、直し方が分かる文言を出す。リモートに届かない（offline）ときの扱いは、今の `exec run --register --worktree` に合わせる。
- 今の `exec run --register --worktree` の動きは変えない。in-place の実行で、手元の未 commit の変更を失わない。
- ほかに自動で取り込むべき読み取りのコマンドがあっても足さず、候補と理由を対応結果に書く。対象に挙げた経路のうち自動にすべきでないと判断したものも、理由を書いて残す。
- 経路ごとに、取り込む・無効なら何もしない・失敗したら始めない、のテストがある。
- `docs/ja/specdojo/references/command-reference.md`・`docs/ja/specdojo/guides/register-operation-guide.md`・`docs/ja/specdojo/guides/branch-workflow-guide.md` の、自動で取り込む範囲の説明を実装に合わせている。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に区分と文案を書く。依存・`package.json`・保護された設定は変えない。
- 型検査・テスト・lint は親の検証で通す。executor は、流していないコマンドを検証の欄に書かない。

## 4. 作業内容

| No  | 作業                                                | 担当         | 状態 | メモ                    |
| --- | --------------------------------------------------- | ------------ | ---- | ----------------------- |
| 1   | 対象の実行に取り込みを足し、テストを書く            | DEV          | open | PJR-EK56 の取り込みの後 |
| 2   | コマンドの一覧とガイドの説明を合わせる              | DEV          | open | -                       |
| 3   | 差分を読み、実際の実行で確かめて develop へ取り込む | orchestrator | open | -                       |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- [[prj-0001:pjr-2tx0-register-branch-remote-ssot|PJR-2TX0]]（保護の例外を置かず、sync だけを直接 push で共有する決定）
- [[prj-0001:pjr-cjqm-branch-protection-setup|PJR-CJQM]]（GitHub の保護の設定）
