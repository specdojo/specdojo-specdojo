---
specdojo:
  id: prj-0001:pjr-hpf7-register-commit-failure-leaves-dirty-worktree
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-21T13:15:08Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T15:03:21Z"
  conclusion: register の commit が失敗・中断したとき、そのコマンドの変更だけを始める前へ戻し、ほかの記帳と run を止めないようにした。
  derived_from:
    - PJR-2SHA
---

# PJR-HPF7 register の commit が hook で失敗すると、書きかけが残ってほかの記帳と run を止める

## 1. 課題内容

commit の失敗の後に sync の専用 worktree へ変更が残り、別の項目の記帳と exec run の始めの記帳が失敗し続ける

## 2. 入力

- 観測（2026-12-21）: PJR-2SHA の update が markdownlint の MD034 で失敗し、個票と event の変更が残った。その後の PJR-ANGJ の update と PJR-C4KY の run の始めの記帳が「Register worktree has uncommitted changes」で止まった。オーケストレーターが手で直して commit し、`register branch-push` で送って戻した
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 影響範囲

| 観点         | 影響                                                                        |
| ------------ | --------------------------------------------------------------------------- |
| スコープ     | `register ... --commit` と、run が個票の対応結果を専用ブランチへ送る commit |
| スケジュール | 書きかけが残る間、ほかの項目の記帳と run の始めの記帳が止まる               |
| コスト       | オーケストレーターが手で直して commit・push する手間                        |
| 品質         | 書きかけの記帳を、別の作業のつもりで commit するおそれ                      |
| 関係者       | 同じ project で記帳・run を行う全員                                         |

## 4. 対応方針

| 項目     | 内容                                                             |
| -------- | ---------------------------------------------------------------- |
| 原因     | 入力のとおり                                                     |
| 対応策   | 完了条件の範囲で executor が案を比べて決め、理由を対応結果に書く |
| 依存事項 | なし                                                             |
| 完了条件 | 下の一覧                                                         |

完了条件:

- `register add` / `update` / `close` などの `--commit` で、commit が hook（markdownlint など）で失敗したとき、sync の専用 worktree に書きかけの変更を残さない。そのコマンドが変えたファイルだけを、始める前の状態に戻す。ほかの変更や、先に commit 済みで未送信の記帳には触らない。
- 失敗の表示に、hook の指摘（ファイル・行・規則）と、戻したことを出す。直してもう一度流せば通る。
- 戻せなかったときと、すでに書きかけがあるときは、これまでどおり止め、どのファイルかと直し方を示す。
- commit の後の push の失敗の扱いは変えない。sync を有効にしていない project でも、同じ失敗でそのコマンドの変更だけが残らない。もとから利用者が編集していたファイルの内容は失わない。
- テストで、hook の失敗の後に作業ツリーが元のとおりで次の記帳が通ること、利用者の先の編集が残ること、`exec run` の始めの記帳が止まらないことを確かめる。
- 登録簿運用ガイドとコマンドリファレンスの関係する説明を直す。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 5. 対応結果

### 5.1. 決めたことと理由

書く前に対象ファイルの内容を覚えておき、commit が失敗・中断したら、そのファイルと stage だけを覚えた内容へ戻す。比べた案は次のとおり。

- 専用 worktree を丸ごと HEAD へ戻す: ほかの変更も消えるため採らない。
- 対象を HEAD から取り出し直す: Git 管理外の対象を消すおそれがあるため、覚えた内容を書き戻す方にした。

hook の整形を取り込む amend で失敗したときは、そのコマンドの途中の commit も取り消す。残すと、未送信の commit として次の記帳を止めるためである。後から別の commit が積まれていれば何も戻さず、確かめるファイルと直し方を示して止まる。

### 5.2. 変えた動き

- 失敗の表示に、hook の指摘（ファイル・行・規則など、最大 20 行）と戻したファイルを出す。
- 戻せたときは、専用 worktree に復旧待ちの印を付けない。先に commit 済みで未送信の記帳もそのまま残る。
- すでに書きかけがあるときは、これまでどおり止め、ファイルと直し方を示す。
- push の失敗の扱いは変えていない。
- run が executor の対応結果を専用ブランチへ送る commit でも、同じ失敗で同じ停止が起きるため、同じ処理で戻す。元の編集は task の worktree に残る。

実装は `cli:src/shared/commit-rollback.ts`（新規）、`cli:src/register/register.ts`、`cli:src/shared/register-branch.ts`、`cli:src/exec/run/register-sync.ts`。登録簿運用ガイドとコマンドリファレンス（register）の説明も直した。

### 5.3. 確かめたこと

- 専用 worktree で MD034 を模した hook が `update` と `add` を拒否した後、作業ツリーと HEAD が元のとおりで、別の項目の `register start`（`exec run` の始めの記帳と同じコマンド）と、内容を直した同じ `update` が通る。
- 同期が無効な project で、利用者の staged・未 stage の編集が残り、コマンドの変更だけが消える。中断と amend の拒否でも同じ。
- 関係するテスト（`tests/src/register/` と `tests/src/shared/commit-rollback.test.ts`）を流した。typecheck・lint・全件のテストは親の検証で確かめる。

### 5.4. CHANGELOG に書く事項

- 修正: `register ... --commit` の commit が hook などで失敗・中断したとき、そのコマンドの変更だけを始める前へ戻し、ほかの記帳と `exec run` を止めないようにした。失敗の表示に hook の指摘（ファイル・行・規則）を出す。
- 動作の変更: これまで失敗の後に作業ツリーへ残っていた記帳の本文は残らない。原因を直して同じコマンドを再実行する。

## 6. 関連ドキュメント

- [[specdojo:register-operation-guide|登録簿運用ガイド]]
- [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]
