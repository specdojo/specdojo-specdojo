---
specdojo:
  id: prj-0001:pjr-cfnd-sync-auto-intake-all-runs
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-17T03:49:02Z"
  due_on: null
  completed_at: "2026-12-17T16:17:15Z"
  conclusion: exec の実行の前に、sync ブランチの記帳を自動で取り込むようにした。cli の develop へ取り込み済み（e6bcbd3）。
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

| No  | 作業                                                | 担当         | 状態 | メモ                                                                       |
| --- | --------------------------------------------------- | ------------ | ---- | -------------------------------------------------------------------------- |
| 1   | 対象の実行に取り込みを足し、テストを書く            | DEV          | done | `cli:src/exec/run/sync-intake.ts` を足し、各経路から呼んだ。テストは 42 件 |
| 2   | コマンドの一覧とガイドの説明を合わせる              | DEV          | done | 完了条件に挙げた 3 文書を直した                                            |
| 3   | 差分を読み、実際の実行で確かめて develop へ取り込む | orchestrator | open | 実際の実行と取り込みは executor が行えないため残す                         |

## 5. 対応結果

### 5.1. 実装

- `cli:src/exec/run/sync-intake.ts` を足した。lifecycle のロックの中で既存の `mergeRegisterBranch` を呼ぶ。worktree 実行（`register-worktree.ts`・`register-resume.ts`）も同じ表示の関数を使うように寄せ、動きと表示は変えていない。
- `exec run` の `--task`・`--auto`・in-place の `--register`、`exec resume`、`exec cycle`、`exec plan` は、タスクや個票を読む前に取り込む。`--loop` は 2 回目以降も、回の始まりごとに取り込む。
- 失敗したら、agent の起動も claim もせずに終了コード 1 で止まる。原因、`register branch-merge` での確かめ方、同じコマンドの再実行を表示する。リモートに届かないときも、worktree 実行と同じく止まる。
- `--loop` の 2 回目以降で失敗したときは、新しいタスクを始めず、実行中のタスクの終了を待って終了コード 1 で止まる。
- `--dry-run` は予定のブランチだけを表示する。sync が無効な project では何もしない。
- 取り込みと関係しない未 commit の変更は残す。

### 5.2. 取り込みを飛ばす場合

- `exec plan` は、同じ作業ツリーで別の実行（`exec run --register --worktree` を除く）が動いている間は取り込まず、その旨を表示して今のファイルを読む。`HEAD` が動くと、in-place の agent を runner が Git の状態の変更として止めるため。
- agent が呼び出した exec のコマンド（`SPECDOJO_AGENT_ROLE` がある場合）も、同じ理由で取り込まない。

### 5.3. 足さなかったコマンドの候補

| 候補                                                             | 足さなかった理由                                                        |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `exec run --deliverable`・`--plan`                               | 対象を引数で直接受け取り、個票やタスクの状態から選ばない                |
| `exec run --job`                                                 | 対象に挙がっていない。記帳を読む job では価値があるため、候補として残す |
| `exec scheduler`・`exec refresh`・`exec status`・`exec validate` | 参照や再計算のたびに `HEAD` が動き、リモートに届かないと見られなくなる  |
| `register list` などの参照                                       | 同上。最新が要るときは `register branch-merge` を先に流せる             |

完了条件に挙がった経路で、自動にすべきでないと判断したものはない。

### 5.4. 文書

- `command-reference.md` の「register branch-merge」に、自動で取り込む範囲・時点・失敗・飛ばす場合を足した。
- `register-operation-guide.md` の「日々の取り込みと更新」とロックの表、`branch-workflow-guide.md` の取り込みの表を実装に合わせた。

### 5.5. CHANGELOG に書く事項

- 区分: 変更
- 文案: sync（互換の `register_sync`）が有効な project で、`exec run` の `--task`・`--auto`・in-place の `--register`、`exec resume`、`exec cycle`、`exec plan` が、始める前に sync ブランチを現在のブランチへ自動で取り込みます。`--loop` は回ごとに取り込みます。staged の変更・衝突・detached HEAD・オフラインなどで取り込めないときは、何も始めずに終了コード 1 で止まります。`--dry-run` は予定だけを表示します。

### 5.6. 検証と残課題

- executor は、足した結合テスト（`sync-intake.integration.test.ts`）を流し、42 件が通った。型検査・lint・ほかのテストは親の検証に任せる。
- 親の検証で、`pipeline-e2e.integration.test.ts` の `exec resume --task` のテストが 1 件落ちた。再開の始めの取り込みで、中断前の `claim` と `block` がリポジトリ側に入るためで、実装は正しい。このテストの期待を、リポジトリ側のイベントが sync ブランチの取り込みの commit だけから入り、exec ブランチの commit の変更には含まれないことの確認に直した。実装とほかのテストの期待は変えていない。
- 同じ describe では `SPECDOJO_AGENT_ROLE` を外し、agent の中から流しても親の検証と同じ結果になるようにした。直した後、このファイルの 12 件が通った。
- 実際の agent とリモートを使った確認は、作業内容の 3 で行う。
- sync が有効な project では、staged の変更やオフラインのときに `exec plan` も止まるようになる。0.19.0 の案内で触れる必要がある。

## 6. 関連ドキュメント

- [[prj-0001:pjr-2tx0-register-branch-remote-ssot|PJR-2TX0]]（保護の例外を置かず、sync だけを直接 push で共有する決定）
- [[prj-0001:pjr-cjqm-branch-protection-setup|PJR-CJQM]]（GitHub の保護の設定）
